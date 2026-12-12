---
paths:
  - 'server/**'
---

# Сервер (`@tv/server`)

Мотивация и подробности: `docs/architecture/backend.md`.

```
server/src/
  main.ts       запуск
  app.ts        Hono-приложение, middleware session, onError
  routes/       HTTP-граница: zod-схемы входа → таска → JSON/статус
  tasks/        бизнес-логика без hono и zod
  stores/       Entity: объекты в памяти (cache, favorite)
  types/        доменные типы (Show): ядро, ни от чего не зависит
  lib/          интеграции: http (httpGet), tvmaze (core: URL, DTO, запросы; adapters: → Show), pubsub
  contract/     публичные типы API, единственное, что видит фронт
```

- На сервере лежит логика, общая для всех клиентов: TVmaze, кеш, фильтрация, жанры, пагинация, избранное.
- Роут тонкий: разобрать вход zod-схемой, вызвать таску, вернуть JSON. Сторы и `lib/` роут не импортирует.
- Таски — по правилам `.claude/rules/tasks.md`, создаются `pnpm gen:task server/src/tasks/<verbName>`. Никаких `hono` и `zod` в тасках.
- TVmaze — модуль `#lib/tvmaze/index.ts`: наружу только `getShow` и `findShows`, возвращающие `Show`. DTO за пределы модуля не уходят. Структура и правила модулей — `docs/architecture/lib.md`.
- Кеш хранит общие для всех данные. Пользовательское (`isFavorite`) добавляется после чтения из кеша.
- Ошибки — `{ error: string }`: `400` невалидный вход, `404` нет ресурса, `502` сбой TVmaze.
- Авторизация: cookie `session` читает и пишет только роут (`sessionCookie.ts`), таски работают с `sessionId` и `email`. Роуты, которым нужен пользователь, подключают `requireUser` и берут `c.var.user`.
- Импорты внутри сервера — `#…` с расширением `.ts` (`#tasks/searchShows.ts`). Алиас `@/` здесь не работает.
- Новый тип ответа API — в `contract/` и в его `index.ts`. Доменный тип (то, что лежит в сторах и обрабатывают таски) — в `types/`, контракт его реэкспортирует.
- Зависимости направлены внутрь (`server-layers`): роуты → таски → сторы → `types/`. `stores/` и `types/` не импортируют `contract/`.
- Вспомогательные функции — по `.claude/rules/utils.md`: в файле таски без экспорта или соседними файлами в папке таски. Файлов-свалок `utils.ts`/`helpers.ts` нет.
- Лимит 120 строк, только именованные экспорты, без комментариев.
