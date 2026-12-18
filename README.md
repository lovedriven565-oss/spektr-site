# Спектр Клининг — Vision 2026

Сайт клининговой компании «Спектр Клининг» (Минск). Платформа Vision 2026: дизайн-система Surgical Calm, единый бренд с двумя сценариями — для бизнеса и для дома.

## Технологии

- Next.js 14 (App Router, static export)
- TypeScript
- Tailwind CSS (базовый layer, основные стили в CSS)
- Framer Motion
- Lucide React

## Структура сайта

- `/` — Главная (ForkHero: выбор между бизнесом и домом)
- `/business` — Контрактный клининг для бизнеса
- `/home` — Премиальная уборка для частных клиентов
- `/services` — 9 услуг с детальными страницами
- `/blog` — Экспертный блог о клининге

## Контент

Все тексты, цены и SEO-копия — единый источник правды в `src/content/`:
- `site.ts` — общие данные компании, отзывы, портфолио, процесс
- `serviceLandings.ts` — 9 услуг с ценами, FAQ, метаданными
- `blog.ts` — статьи блога

## Запуск

```bash
npm install
npm run dev      # Next.js dev server, localhost:3000
npm run build    # production сборка
npm run dev:cf   # сборка и локальный preview в Cloudflare Workers runtime
```

## Архитектура

- `src/app/` — маршруты Next.js App Router
- `src/platform-v2/components/` — React-компоненты
- `src/platform-v2/styles/world.css` — дизайн-система (scoped под `.v2-root`)
- `src/platform-v2/data/home.ts` — адаптер над контентом

## Заявки

Форма на сайте → Telegram-ссылка клиенту + дубль в Telegram Bot API + email через GAS.
Env: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `GAS_WEB_APP_URL`.
