# Backend: граница фронта и бэка

## Зачем свой бэкенд

Бизнес-логика, которая не зависит от конкретного экрана и одинакова для всех клиентов, живёт на сервере:

- работа с внешним API (TVmaze) и маппинг его DTO в наши типы;
- кеширование ответов внешнего API;
- фильтрация по жанру, подсчёт жанров, пагинация;
- избранное: что в нём лежит, сколько его, как добавить и убрать.

На фронте остаётся то, что относится к конкретному UI:

- состояние экрана: строка поиска, debounce, выбранный жанр, номер страницы;
- подписи, форматирование, выбор состояния экрана;
- тосты, оптимистичное отображение, откат при ошибке.

Критерий тот же, что для тасок: если правило одинаково для веба, мобильного приложения и бота, оно на сервере.

## Монорепозиторий

```
/                     пакет фронта (tv-shows-explorer)
  src/
  server/             пакет @tv/server
    package.json      exports: { "./contract": "./src/contract/index.ts" }
    src/
  pnpm-workspace.yaml packages: ['server']
```

- Lockfile, хранилище пакетов, линтер (`vite.config.ts`) и форматтер общие. Зависимости у каждого пакета свои: сервер не видит `react`, фронт не видит `hono`.
- `tsc -b` проверяет оба пакета: `server/tsconfig.json` подключён в `references` корневого `tsconfig.json`.
- Vite собирает в бандл только то, что достижимо из `index.html`. Серверный код в бандл не попадает.

## Публичный API пакета `@tv/server`

Фронт видит сервер только через `exports` его `package.json`:

```ts
import type { ShowsPage } from '@tv/server/contract'; // ✅
import type { Show } from '../../server/src/contract/show'; // ❌ мимо exports
import { getShowsPage } from '@tv/server/src/tasks/getShowsPage'; // ❌ нет в exports
```

- Из `@tv/server` фронт импортирует только `contract` и только `import type`. Ни строчки серверного кода в браузерный бандл.
- Типы контракта (`Show`, `GenreCount`, `ShowListItem`, `ShowsPage`, ответы избранного) объявляет сервер: он владеет API. Контракт — общий интерфейс фронта и бэка, фронт использует его типы как типы предметной области. Свой тип и маппер на фронте заводятся в таске, только когда форма ответа разошлась с нуждами фронта (`dependencies.md`).
- Общий runtime-код фронта и бэка (например, zod-схемы) — повод завести отдельный пакет `contract/`. Пока такого кода нет.

## Раскладка сервера

```
server/src/
  main.ts           запуск: serve(app) на порту из PORT (3000)
  app.ts            Hono-приложение: middleware identifyVisitor, роуты под /api, onError
  routes/           только роуты: открыл папку — видишь API сервера
    shows.ts
    favorites.ts
    auth.ts         вход, выход, текущий пользователь
    featureFlags.ts снимок флагов, смена значения, поток SSE
    analytics/      роут со своими частями — папка, как компонент
      analytics.ts  приём событий, авторы, история, отклонённые
      index.ts
      schemas/      zod-схемы событий
      utils/        validateAnalyticsEvents
  middleware/       только middleware
    identifyVisitor.ts cookie device → c.var.deviceId, cookie session → c.var.user
    requireUser.ts  без пользователя — 401
    validate.ts     zValidator с общим ответом 400
  tasks/            бизнес-логика: функции-глаголы без hono и zod
  stores/           Entity: const cache = {}, const favorite = {}
  types/            доменные типы (Show) и общие типы сервера (requestContext: что лежит в c.var)
  utils/            утилиты: sessionCookie, deviceCookie, formatValidationError (utils.md)
  lib/              интеграции со сторонним (lib.md)
    http/           httpGet для внешних API
    tvmaze/         core: URL, DTO, запросы; adapters: DTO → Show
    pubsub/         subscribe / publish по теме
  contract/         публичные типы API: реэкспорт доменных типов и формы ответов
```

В каждой папке файлы одного вида: в `routes/` только роуты, в `middleware/` только middleware. Роут, которому нужны свои части, становится папкой `routes/<name>/` с `<name>.ts`, `index.ts` и приватными папками по видам: `schemas/` (zod-схемы входа, когда их много для файла роута) и `utils/` (утилиты роута). Папки `logic/`, как на фронте, здесь нет: она отделяет логику от отображения, а отображения на сервере нет. Общее для нескольких роутов — в `middleware/`, `utils/` или `types/`. Это проверяет линтер `server-kinds`.

Дерево тасок плоское: компонентов на сервере нет, поэтому `tasks/` одна, даже если таску вызывает один роут (`identifyDevice`, `logIn`). Серверная таска — сценарий предметной области, а не помощник роута: тот же сценарий может запустить другой транспорт (мобильное API, фоновая задача, очередь). Поэтому таска не живёт внутри роута, а `tasks/` читается как список того, что умеет сервер. Правила тасок те же, что на фронте (`tasks.md`): глагол, одна функция на файл, большая таска — папка с реэкспортом, лимит 120 строк.

### Роут — тонкий

Роут похож на презентер: он соединяет транспорт (HTTP) с бизнес-логикой и сам логики не содержит.

```ts
shows.get('/', validate('query', searchQuery), async (c) => {
  const { q, genre, page } = c.req.valid('query');
  return c.json(await getShowsPage({ query: q, genre, page, userId: c.var.user?.email ?? null }));
});
```

- Роут импортирует таски, middleware, утилиты, контракт, `hono`, `zod`. Сторы и `lib/` — только через таски.
- zod-схемы входа лежат в файле роута или в его `schemas/`: это граница HTTP. Таски zod не используют, поэтому проверка входа, даже сложная (`validateAnalyticsEvents`), — утилита роута, а не таска. Таска получает уже типизированные параметры. Валидация подключается middleware `validate(target, schema)`: он отвечает `400` с текстом из `formatValidationError`.
- Роут вызывает одну таску. Если запросу нужно несколько шагов (сохранить годные события, сохранить отклонённые, посчитать итог), это сценарий: таска, которая вызывает другие таски (`ingestAnalyticsEvents`). Иначе порядок шагов придётся повторять в каждом транспорте.
- zod остаётся на границе, даже когда валидация сложнее одной схемы: `validateAnalyticsEvents` проверяет каждое событие пачки отдельно и отдаёт таске годные и негодные. Автора, время и запись решает таска.
- Ошибки API — `{ error: string }` со статусом: невалидный вход — `400` (middleware `validate`), неизвестный ресурс — `404`, сбой TVmaze — `502` (`app.onError`).

### Entity на сервере

Хранилища — обычные объекты в памяти процесса, по ДЗ без базы данных:

- `cache` — ответы TVmaze: ключ — нормализованный URL запроса, значение — `{ data, storedAt }`, срок жизни 5 минут. Хранятся уже смапленные `Show`, поэтому смена жанра и страницы по тому же запросу не ходит в TVmaze.
- `favorite` — избранное по пользователю: `favorite[email][showId] = { show, addedAt }`.
- `session` — сессии: `session[sessionId] = email`. `sessionId` лежит в httpOnly cookie `session`.
- `featureFlags` — текущие значения флагов (`docs/specs/feature-flags.md`). Реестр флагов и значения по умолчанию — `types/featureFlags.ts`.

### Feature flags и SSE

- Таски: `getFeatureFlags`, `setFeatureFlag(name, value)` — проверяет имя и значение по реестру, сохраняет и публикует событие в `lib/pubsub`, `subscribeToFeatureFlags(listener)` — возвращает отписку.
- Роут `GET /api/flags/stream` — только транспорт: `streamSSE` из `hono/streaming`, подписка через таску, отписка в `onAbort`, heartbeat. Что и когда отправлять, решают таски.

### Авторизация

- Cookie — деталь HTTP: с ней работают роуты и middleware через утилиты `utils/sessionCookie.ts` и `utils/deviceCookie.ts` (get/set одного значения, как `currentTab.ts` в `utils.md`). Таски получают и возвращают `sessionId`, `deviceId` и `email`, cookie не видят. Идентификаторы создают таски (`logIn`, `createDeviceId`), утилиты cookie только читают и пишут.
- Таска `logIn` нормализует email (правило «один email — один пользователь») и создаёт сессию, `logOut` её удаляет, `findSessionUser` ищет пользователя по `sessionId`.
- Middleware `identifyVisitor` кладёт в контекст всех роутов `c.var.deviceId` (выдаёт cookie `device`, если её нет) и `c.var.user`, `requireUser` закрывает роуты избранного (`401`). После `requireUser` тип `c.var.user` — `User`, без `null`.
- Спецификация: `docs/specs/auth.md`.

Таски обращаются к сторам напрямую. Переход на SQLite или Postgres затронет только таски, которые работают со сторами.

Ограничения памяти процесса: данные пропадают при рестарте и деплое, работает только с одним инстансом сервера.

### Флаг избранного

Кеш общий для всех клиентов, поэтому пользовательское состояние в нём не хранится. Таска `getShowsPage` берёт `Show` из кеша и добавляет флаг `isFavorite` для текущего пользователя уже после (у анонима все `false`): в ответе `ShowListItem = Show & { isFavorite: boolean }`.

## Как фронт ходит в API

- Клиентская таска вызывает `httpGet` / `httpPut` / `httpDelete` из `@/lib/http` с относительным путём `/api/...` и типизирует ответ типом из `@tv/server/contract`.
- В dev Vite проксирует `/api` на `localhost:3000`, в проде nginx фронта проксирует `/api/` на контейнер `api`. Один origin — CORS не нужен, cookie работают без настроек.
- Hono RPC (`hc<AppType>`) не используем: явный контракт и один http-клиент.

## Запуск

- Node запускает `.ts` напрямую (type stripping), сборки сервера нет.
- Внутри сервера импорты через subpath imports Node с расширением: `import { searchShows } from '#tasks/searchShows.ts'`. Алиасы `tsconfig` Node не понимает. Форма `#/…` не подходит: её не поддерживают Node 24 и TypeScript, встроенный в IDE.
- `pnpm dev` поднимает фронт и `node --watch server/src/main.ts`.
- Прод: образ `ghcr.io/dimetris-s/tv-shows-explorer-api`, сервис `api` в `docker/compose.yml` без наружных портов.
