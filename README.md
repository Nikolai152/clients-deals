# Клиенты и сделки

Тестовое приложение на Next.js, TypeScript, PostgreSQL и Prisma.

Реализованы авторизация, CRUD клиентов и сделок, поиск и фильтрация,
пагинация, сортировка и настройка видимости колонок.
При удалении клиента удаляются связанные сделки.

## Тестовое задание

[Оригинальное тестовое задание (PDF)](docs/WebApp_Test_00.pdf)

## Технологический стек

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- PostgreSQL
- Prisma 7
- NextAuth.js
- Docker Compose
- ESLint, Prettier

## Реализованная функциональность

- Авторизация пользователей.
- Создание, просмотр, редактирование и удаление клиентов и сделок.
- Поиск клиентов по названию и коду.
- Фильтрация сделок по дате, номеру и клиенту.
- Серверная пагинация и сортировка.
- Настройка видимости колонок таблиц.
- Календарь для выбора дат.
- Сохранение значений форм при ошибках сохранения.
- Удаление связанных сделок при удалении клиента.

## Структура проекта

- `app/` — страницы и маршруты Next.js.
- `components/` — переиспользуемые компоненты.
- `features/` — функциональные модули приложения.
- `lib/` — вспомогательные модули.
- `prisma/` — схема базы данных, миграции и seed.
- `public/` — статические ресурсы.
- `docs/` — документация и исходное тестовое задание.

## Запуск

Требуются Node.js 22 и Docker Compose. Команды выполняются из корня проекта.
PostgreSQL запускается в Docker, приложение — локально через Node.js.

```sh
npm ci
```

Создайте `.env` на основе `.env.example`. Укажите параметры PostgreSQL
и соответствующий `DATABASE_URL`. Для локального запуска
`NEXTAUTH_URL=http://localhost:3000`.

Сгенерируйте значение для `NEXTAUTH_SECRET`:

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Запустите базу, примените миграции и загрузите тестовые данные:

```sh
docker compose up -d --wait
npx prisma generate
npx prisma migrate deploy
npx prisma db seed
npm run dev
```

Приложение: http://localhost:3000.

Тестовый вход: `nikolas@mail.ru` / `Client!HiNikolay55`.

Повторный запуск seed устанавливает указанный тестовый пароль.

## Проверки

```sh
npm run format:check
npm run lint
npx tsc --noEmit --incremental false
npm audit
npm run build
```

Для запуска собранного приложения: `npm run start`.
