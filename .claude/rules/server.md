---
paths:
  - 'server/**'
---

# Сервер (`@tv/server`)

Мотивация и подробности: `docs/architecture/backend.md`.

```
server/src/
  main.ts       запуск
  app.ts        Hono-приложение, middleware identifyVisitor, onError
  routes/       только роуты: zod-схемы входа → таска → JSON/статус; роут со своими частями — папка с schemas/ и utils/
  middleware/   только middleware: identifyVisitor, requireUser, validate
  tasks/        бизнес-логика без hono и zod
  stores/       Entity: объекты в памяти (cache, favorite)
  types/        доменные типы (Show) и общие типы сервера (requestContext): ядро, ни от чего не зависит
  utils/        утилиты: sessionCookie, deviceCookie, formatValidationError
  lib/          интеграции: http (httpGet), tvmaze (core: URL, DTO, запросы; adapters: → Show), pubsub
  contract/     публичные типы API, единственное, что видит фронт
```

- На сервере лежит логика, общая для всех клиентов: TVmaze, кеш, фильтрация, жанры, пагинация, избранное.
- Роут тонкий: разобрать вход zod-схемой, вызвать одну таску, вернуть JSON. Несколько шагов — это таска-сценарий, которая вызывает другие таски. Сторы и `lib/` роут и middleware не импортируют.
- В каждой папке файлы одного вида (`server-kinds`): в `routes/` только роуты (`new Hono()`), в `middleware/` только middleware. Приватные части одного роута — по видам: `routes/<name>/schemas/` (zod), `routes/<name>/utils/` (утилиты); общее — `middleware/`, `utils/`, `types/`. Серверные таски всегда в плоской `tasks/`, даже с одним потребителем: таска — сценарий предметной области, а не помощник роута. Валидация входа — `validate(target, schema)`.
- Таски — по правилам `.claude/rules/tasks.md`, создаются `pnpm gen:task server/src/tasks/<verbName>`. Никаких `hono` и `zod` в тасках.
- TVmaze — модуль `#lib/tvmaze/index.ts`: наружу только `getShow` и `findShows`, возвращающие `Show`. DTO за пределы модуля не уходят. Структура и правила модулей — `docs/architecture/lib.md`.
- Кеш хранит общие для всех данные. Пользовательское (`isFavorite`) добавляется после чтения из кеша.
- Ошибки — `{ error: string }`: `400` невалидный вход, `404` нет ресурса, `502` сбой TVmaze.
- Авторизация: cookie `session` и `device` читают и пишут роуты и middleware через утилиты `utils/sessionCookie.ts`, `utils/deviceCookie.ts`; таски работают с `sessionId`, `deviceId` и `email`, cookie не видят и сами создают идентификаторы. Роуты, которым нужен пользователь, подключают `requireUser` и берут `c.var.user`.
- Импорты внутри сервера — `#…` с расширением `.ts` (`#tasks/searchShows.ts`). Алиас `@/` здесь не работает.
- Новый тип ответа API — в `contract/` и в его `index.ts`. Доменный тип (то, что лежит в сторах и обрабатывают таски) — в `types/`, контракт его реэкспортирует.
- Зависимости направлены внутрь (`server-layers`): роуты и middleware → таски → сторы → `types/`. `stores/` и `types/` не импортируют `contract/`.
- Вспомогательные функции — по `.claude/rules/utils.md`: шаги таски — в её файле без экспорта или соседними файлами в папке таски; утилиты роута — в его `utils/`; общие для HTTP-слоя — `server/src/utils/`. Файлов-свалок `utils.ts`/`helpers.ts` нет.
- Лимит 120 строк, только именованные экспорты, без комментариев.
