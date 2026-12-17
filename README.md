# Prime Guest

AI-фронт-офис для входящих обращений. Агент отвечает на вопросы, квалифицирует
лида, собирает контакт, предлагает слот, создаёт видеозвонок и оставляет
менеджеру лид с саммари и историей диалога в мини-CRM.

## Что умеет

- Встречает посетителя в чате и отвечает по профилю бизнеса.
- Квалифицирует обращение: задача, роль, бюджет, срочность.
- Собирает контакт и предлагает свободный слот.
- Создаёт видеозвонок и передаёт менеджеру саммари диалога.
- Показывает лиды, воронку, автономность агента и стоимость диалогов.

Полный путь: **обращение → квалификация → запись → саммари в админке**.

## Стек

| Слой      | Технологии                                         |
| --------- | -------------------------------------------------- |
| Интерфейс | React 19, TypeScript, Linaria, React Router 8      |
| Данные    | GraphQL, Pothos, Apollo Client                     |
| База      | SQLite по умолчанию, PostgreSQL                    |
| Агент     | серверные инструменты: лид, слоты, звонок, handoff |
| Запуск    | Node.js 22, Docker Compose                         |

## Демо

Нужен Docker. Из каталога `website-template/`:

```bash
cd docker
docker compose -f compose.demo.yaml up --build
```

Откройте http://127.0.0.1:3000.

- Логин: `demo`
- Пароль: `primeguest-demo`

При первом запуске контейнер применяет миграции, создаёт демо-профиль, трёх
лидов и администратора. Повторный запуск не дублирует данные.

Чат с агентом требует серверный ключ модели. Без него админка, лиды и аналитика
работают, но ответы агента недоступны:

```bash
CHAT_API_KEY=... CHAT_MODEL=google/gemini-3.1-flash-lite-preview \
  docker compose -f compose.demo.yaml up --build
```

Полезные переменные:

- `DEMO_PORT` — внешний порт, по умолчанию `3000`;
- `DEMO_ADMIN_USERNAME`, `DEMO_ADMIN_PASSWORD` — доступ администратора;
- `CHAT_API_BASE_URL`, `CHAT_API_KEY`, `CHAT_MODEL` — провайдер и модель чата;
- `JWT_SECRET` — секрет подписи токенов.

Остановить демо:

```bash
docker compose -f compose.demo.yaml down
```

Сбросить демо-данные:

```bash
docker compose -f compose.demo.yaml down -v
```

## Локальная разработка

Требуется Node.js 22.22.3 (версия закреплена в `.nvmrc` и Docker-образе).

```bash
npm ci
npm run dev
# → http://127.0.0.1:3000
```

Демо-данные для локальной SQLite:

```bash
npm run seed:prime-guest
```

Первый администратор:

```bash
ADMIN_PASSWORD='your-password' npm run user:create-admin -- \
  --username admin --email admin@example.com
```

## Команды

```bash
npm run dev                 # разработка с HMR
npm run build && npm start  # производственная сборка и запуск
npm run types               # react-router typegen + tsc --noEmit
npm test                    # vitest
npm run lint                # eslint
npm run format:check        # prettier
npm run ux:check            # DOM-проверка UX-инвариантов
npm run e2e                 # playwright: chromium + mobile-chromium
npm run db:migrate          # применить миграции
npm run db:make             # создать миграцию
npm run seed:prime-guest    # идемпотентные демо-данные
npm run user:create-admin   # создать первого администратора
```

`npm run ux:check` требует запущенного dev-сервера; `npm run e2e` поднимает
сервер сам.

## Маршруты

- `/` — лендинг и чат с агентом.
- `/signin`, `/signup` — вход и регистрация.
- `/admin-panel` — сводка админки.
- `/admin-panel/leads`, `/admin-panel/leads/:leadId` — лиды и карточка лида.
- `/admin-panel/analytics` — воронка, автономность, время ответа, токены.
- `/admin-panel/chat/dialogues`, `/admin-panel/chat/messages` — диалоги агента.
- `/panel/profile`, `/users` — профиль и управление пользователями.

## Структура

```text
app/Custom/ui/        # атомы и молекулы интерфейса
app/Custom/pages/     # страницы Prime Guest
app/routes/           # маршруты React Router
server/schema/types/  # GraphQL-схема Pothos
server/chat/          # промпт и инструменты агента
server/database/      # Knex, миграции, SQLite/PostgreSQL
scripts/              # dev-сервер, seed, администратор
docker/               # демо, разработка и производственный стек
```

Ключевые точки:

- инструменты агента — `server/chat/tools/`;
- профиль и слоты — `server/chat/primeGuest/`;
- операции GraphQL — `app/gql/src/PrimeGuest.graphql`;
- демо-сборка — `docker/compose.demo.yaml`;
- seed — `scripts/seed-prime-guest.ts`.

## Документация

- Продукт и границы MVP — `../docs/PROJECT.md`.
- План и критерии приёмки — `../docs/ROADMAP.md`.
- Решения — `../docs/DECISIONS.md`.
- Карта кода — `../docs/FILEMAP.md`.
- Сценарий демо — `../docs/DEMO_SCRIPT.md`.
- Ручные и e2e-сценарии — `../docs/HUMAN_TESTS.md`, `../docs/SCENARIOS.md`.
- Презентация — `docs/prime-guest/PRESENTATION.md`.
- Прод и деплой — `docs/DEPLOYMENT.md` (сервер, nginx, GitHub Actions, TLS).

## База данных

По умолчанию SQLite: `server/database/data/database.sqlite`. Переключение на
PostgreSQL и переменные окружения — `DATABASE_CLIENT`, `DATABASE_FILENAME`,
`DATABASE_URL`. Миграции применяются новыми файлами в
`server/database/migrations/`; уже применённые файлы не редактируются.

## Лицензия

MIT
