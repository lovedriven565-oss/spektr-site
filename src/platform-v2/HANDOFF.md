# Platform V2 — Vision 2026 — Handoff (передача между сессиями)

> Прочитай этот файл ПЕРВЫМ, прежде чем что-либо менять. Здесь зафиксировано
> состояние работы, договорённости и **границы (что трогать НЕЛЬЗЯ)**.

## Что это
Прототип новой главной страницы «Спектр Клининг» — концепция **Surgical Calm /
Vision 2026**. Живёт **изолированно** на маршруте `/v2` и не влияет на боевой сайт.

- Превью: `http://localhost:3000/v2` (`npm run dev`)
- Страница помечена `robots: { index: false, follow: false }` — не индексируется.

## Где лежит код (ВСЁ внутри этих папок)
- `src/app/v2/` — маршрут: `page.tsx` (сборка), `layout.tsx` (шрифт Manrope, хедер, mobile-бар)
- `src/platform-v2/components/` — все компоненты v2
- `src/platform-v2/styles/world.css` — вся дизайн-система v2 (scoped под `.v2-root`)
- `src/platform-v2/data/home.ts` — адаптер: тонкая обёртка над контентом

## Архитектурные правила (ВАЖНО)
1. **Весь CSS scoped под `.v2-root`.** Не выноси стили глобально.
2. **Контент НЕ дублируется — всегда импортировать из старых файлов.**
   - `src/platform-v2/data/home.ts` — ТОЛЬКО адаптер (thin wrapper).
   - Отзывы, кейсы, процесс, цены — брать из `src/content/site.ts`.
   - Услуги (слаги, заголовки, цены) — брать из `src/content/serviceLandings.ts`.
   - Форматирование заявок в Telegram — использовать `generateTelegramMessage`
     из `src/lib/quote-formatters.ts`.
   - **ПРАВИЛО:** если нужно добавить/изменить контент (новый отзыв, цена) — правь
     в `src/content/*`, а не в `src/platform-v2/data/home.ts`.
3. **Заявки идут без бэкенда.** Форма префилит сообщение в Telegram через
   `generateTelegramMessage` из `src/lib/quote-formatters.ts` (как на основном сайте).
4. CSS-сброс использует `:where(...)` (нулевая специфичность) — не меняй на `:is(...)`,
   иначе сломается центрирование (это уже был баг, исправлен).

## Что СДЕЛАНО (готово, проверено, компилируется 200)
Порядок секций на `/v2` (`page.tsx`):
1. `ForkHero` — герой-развилка Бизнес/Дом (анимации framer-motion, центрирован)
2. `ProofBar` — логотипы клиентов
3. `Principles` — 3 принципа с иконками
4. `Process` — «Как мы работаем», 4 шага + карточка стандартов
5. `SeoServiceHub` (`#services`) — 9 услуг с иконками, hover-свечение
6. `BeforeAfter` — 4 кейса до/после, **drag/touch-ползунок** (clipPath, 'use client')
7. `Testimonials` — 6 отзывов со звёздами
8. `Faq` — аккордеон 8 вопросов + FAQPage JSON-LD
9. `LeadCTA` (`#cta`) — форма имя+телефон+сегмент → **3 канала доставки**; loading/success-state
   - Канал 1: Прямая Telegram-ссылка клиенту (`generateTelegramMessage`) — открывается в новой вкладке
   - Канал 2: Telegram Bot API (`/api/v2-lead`) — дубль заявки в группу менеджеров
   - Канал 3: Google Apps Script (`/api/v2-lead`) — email на `info@spectrclean.by`
   - Env vars (в `.env`): `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `GAS_WEB_APP_URL`
   - Fallback: если env не заданы — работает только прямая Telegram-ссылка
   - Ранее использовался Brevo — заменён из-за блокировки в РБ
10. `V2Footer` — обновлён: ИП Гущенков Иван Александрович · УНП 193209523 · с 2019 г.
+ `V2Header` (sticky glass) — добавлена ссылка «Блог» в навигацию
+ `MobileCTABar` (sticky bottom на мобиле) — в layout.

Шрифт: **Manrope** (next/font, кириллица), переменная `--v2-font`.

### Блог /v2/blog (ГОТОВО)
- `BlogFilter.tsx` — клиентский фильтр по категориям (tabs)
- `src/app/v2/blog/page.tsx` — листинг статей: hero с метриками, фильтр, сетка карточек
- `src/app/v2/blog/[slug]/page.tsx` — страница статьи:
  - SEO: `generateMetadata` + Article JSON-LD + BreadcrumbList JSON-LD
  - Hero: breadcrumb, категория, H1, описание, мета (автор, дата, время чтения)
  - Layout: статья + боковая панель
  - Sidebar: карточка автора с ИП Гущенков + УНП 193209523 + «с 2019 года», навигация по категории, CTA
  - Related articles — похожие статьи (3 шт.) внизу страницы
- Данные берутся из `src/content/blog.ts` (без дублирования)

## ЧЕГО НЕ КАСАТЬСЯ (границы для ИИ)
- НЕ трогать боевые страницы и компоненты вне `src/app/v2/` и `src/platform-v2/`
  (напр. `src/components/`, `src/app/(кроме v2)`, `src/app/api/chat`).
- НЕ редактировать `src/content/*` и `src/lib/*` без явной просьбы — их использует
  весь основной сайт.
- НЕ менять `netlify.toml`, `next.config.js`, `package.json`, `.env`, `secrets/`.
- НЕ удалять/переименовывать существующие маршруты.
- НЕ запускать деплой, git push, установку пакетов без явного разрешения пользователя.
- Dev-сервер обычно уже запущен на :3000 — не плодить новые процессы.

## Страницы услуг /v2/services/[slug] (ГОТОВО)

Динамический маршрут для каждой из 9 услуг. Структура страницы:
1. `ServiceHero` — hero с breadcrumb, H1, offer, top-3 benefits, sticky info card (цена + trust)
2. `ServiceBody` — три секции (Reveal-анимация на каждой):
   - Benefits grid — 3-кол сетка всех преимуществ с иконками
   - Includes — checklist «Что входит» в 2-кол grid
   - Pricing — таблица цен + теги «На цену влияет»
   - Cases — 2 кейса с метаданными и highlight результата
3. `ServiceFaqSection` ('use client') — аккордеон FAQ + FAQPage JSON-LD
4. `LeadCTA` — переиспользуется из главной
5. `V2Footer`

Компоненты:
- `src/platform-v2/components/ServiceHero.tsx` (server)
- `src/platform-v2/components/ServiceBody.tsx` (server, содержит Reveal)
- `src/platform-v2/components/ServiceFaqSection.tsx` (client)
- Страница: `src/app/v2/services/[slug]/page.tsx`

`SeoServiceHub` теперь ведёт на `/v2/services/[slug]`.

Превью: `http://localhost:3000/v2/services/generalnaya-uborka` (и др. слаги).

## На чём остановились / следующие шаги (по выбору пользователя)
- [ ] **world.css** — требуется дописать оставшиеся ~1800 строк CSS. Сейчас в файле только root-переменные + header (~46 строк). Остальное было удалено из-за проблем с кодировкой при записи через PowerShell. Нужно аккуратно дописать стили для всех компонентов (ForkHero, ProofBar, Principles, Process, SeoServiceHub, BeforeAfter, Testimonials, Faq, LeadCTA, V2Footer, MobileCTABar, ServiceHero, ServiceBody, ServiceFaqSection, BlogFilter, Blog pages).
- [ ] **Blog CSS** — стили для блога (v2-blog-*, v2-art-*, v2-blog-card, v2-blog-filter и т.д.) ещё не добавлены в world.css. Компоненты и страницы созданы, но без стилей.
- [ ] Промоут `/v2` → сделать главной `/` (после ревью).
- [ ] Собрать отдельные миры `/business` и `/home` с темами (data-world уже есть).
- [ ] Калькуляторы (B2B-контракт, «комната за 60 сек»).
- [ ] Коммит + пуш ветки `feature/vision-2026` для Cloudflare/Netlify Preview.
- [ ] LeadCTA на странице услуги — предзаполнять название услуги в тексте Telegram-сообщения.

## Как проверять
- `npm run dev` → открыть `http://localhost:3000/v2`.
- Проверка: центрирование героя, hover на «до/после», аккордеон FAQ,
  форма (откроет Telegram), на узком экране — нижний sticky-бар.
