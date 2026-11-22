# Клиенты и сделки

Тестовое приложение на Next.js, TypeScript, PostgreSQL и Prisma.

Реализованы авторизация, CRUD клиентов и сделок, поиск и фильтрация,
пагинация, сортировка и настройка видимости колонок.
При удалении клиента удаляются связанные сделки.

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
