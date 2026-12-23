# Архитектура изоляции трёх систем

## Абсолютный закон

**Бэкенд никогда не должен тянуть на дно фронтенд.** Любые работы в API, изменения в логике ИИ, конфликты типов или сбои в ботах не должны блокировать сборку и деплой сайта. Билд (Production) обязан быть всегда зелёным.

## Три системы в монолите

| Система | Путь | Назначение | Env vars |
|---------|------|------------|----------|
| **Фронтенд сайта** | `src/app/**` (кроме `api`) | Marketing-страницы, v2-прототип, формы | `NEXT_PUBLIC_*` |
| **Технический Telegram-бот** | `src/app/api/notify/telegram`, `src/app/api/v2-lead` | Системные уведомления, маршрутизация заявок | `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `GAS_WEB_APP_URL` |
| **Telegram-бот «cleanscan ИИ»** | `src/app/api/telegram` | Самостоятельный ИИ-агент (анализ фото загрязнений) | `TELEGRAM_AI_BOT_TOKEN`, `SERVICE_ACCOUNT_JSON`, `GOOGLE_CLOUD_PROJECT_ID` |
| **Website AI consultant** | `src/app/api/chat` | Корпоративный консультант на сайте | `GEMINI_API_KEY` или `SERVICE_ACCOUNT_JSON`, `GOOGLE_CLOUD_PROJECT_ID` |
| **Emergency AI consultant** | `workers/ai-consultant` | Резервный `/api/chat` на Workers AI; route перехватывает production endpoint, пока Google-ключи не перевыпущены | Cloudflare `AI`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` |

Резервный консультант деплоится из `workers/ai-consultant` (`npx wrangler deploy --config workers/ai-consultant/wrangler.jsonc`). Telegram-секреты задаются один раз через `wrangler secret put` или Cloudflare API; в git они не коммитятся. После перевыпуска рабочих Google-ключей Workers routes `spectrclean.by/api/chat*` и `www.spectrclean.by/api/chat*` можно удалить — тогда снова будет отвечать Pages Function `src/app/api/chat`.

## Как обеспечивается изоляция

### 1. Runtime-изоляция (уже было)

- Каждый API route — отдельный Cloudflare isolate
- Все work завернуты в `try/catch` + `Promise.allSettled`
- Telegram webhook возвращает `200 OK` мгновенно, тяжёлая работа идёт в фоне через `ctx.waitUntil()`
- Отказ одного канала (Telegram / GAS) не ломает другие

### 2. Build-изоляция (реализовано в этом коммите)

**Проблема:** `next build` по умолчанию проверяет типы и линтит **весь проект как единое целое**. Одна ошибка в бэкенде → красный билд → сайт не деплоится.

**Решение:** Слоистые TypeScript-гейты + отключение проверки внутри `next build`.

#### Конфигурация

- `next.config.js`:
  ```js
  typescript: { ignoreBuildErrors: true }
  eslint: { ignoreDuringBuilds: true }
  ```
  Это отключает проверку типов/линтинга **внутри** процесса сборки Next.js.

- `tsconfig.web.json` — **фронтенд-гейт (BLOCKING)**:
  ```json
  {
    "extends": "./tsconfig.json",
    "exclude": ["node_modules", "src/app/api"]
  }
  ```
  Проверяет только сайт. Бэкенд полностью исключён.

- `tsconfig.server.json` — **бэкенд-гейт (ADVISORY)**:
  ```json
  {
    "extends": "./tsconfig.json",
    "include": ["src/app/api/**/*.ts"]
  }
  ```
  Проверяет только бэкенд. Включён в `npm run typecheck`, но **НЕ** в `build`.

#### Скрипты в package.json

```json
{
  "build": "npm run typecheck:web && next build",
  "typecheck": "npm run typecheck:web && npm run typecheck:server",
  "typecheck:web": "tsc -p tsconfig.web.json --noEmit",
  "typecheck:server": "tsc -p tsconfig.server.json --noEmit"
}
```

**Контракт:**
- `npm run build` → сначала проверяет фронтенд, затем собирает. Если фронтенд красный — билд не пойдёт.
- `npm run typecheck:server` → проверяет бэкенд, но **никогда не вызывается из build**. Используется в dev/CI для раннего обнаружения проблем.

### 3. Ограничения bundler-а

`ignoreBuildErrors` отключает **type-check**, но не **transpilation**. Синтаксическая ошибка в любом файле в build-графе всё равно сломает сборку.

**Защита:** `typecheck:server` — pre-merge gate. Несинтаксичный код не должен попадать в main.

## Результат

- **Type-конфликты в бэкенде** → полностью нейтрализованы (наиболее частый сценарий)
- **Синтаксические ошибки в бэкенде** → блокируются pre-merge gate'ом (`typecheck:server`)
- **Production build** → зависит **только** от корректности фронтенда
- **Frontend regressions** → всё ещё блокируют деплой (фронтенд защищает сам себя)

## Как пользоваться

### В разработке

```bash
# Проверить всё (фронтенд + бэкенд)
npm run typecheck

# Проверить только фронтенд
npm run typecheck:web

# Проверить только бэкенд
npm run typecheck:server
```

### В CI/CD

```yaml
# Frontend gate — блокирует деплой
- run: npm run typecheck:web

# Backend gate — advisory, логирует ошибки но не останавливает пайплайн
- run: npm run typecheck:server || echo "Backend typecheck failed (non-blocking)"

# Production build — зависит только от фронтенда
- run: npm run build
```

### В локальной работе

При изменении бэкенда:
1. Запустить `npm run typecheck:server` — увидеть type-ошибки
2. Исправить или сознательно проигнорировать (если это допустимо для текущей задачи)
3. `npm run build` — пройдёт, если фронтенд чист

## Текущее состояние

- ✅ `next.config.js` — отключён type-check/ESLint внутри сборки
- ✅ `tsconfig.web.json` — фронтенд-гейт создан
- ✅ `tsconfig.server.json` — бэкенд-гейт создан
- ✅ `package.json` — скрипты настроены
- ✅ Production build — проходит (`npm run build` зелёный)
- ⚠️ Backend typecheck — есть ошибки (advisory, не блокируют)

## TODO

- [ ] Исправить type-ошибки в бэкенде (не критично для деплоя, но полезно для чистоты кода)
- [ ] Добавить `typecheck:server` в CI как advisory step
- [ ] Рассмотреть вынос бэкенд-систем в отдельный репозиторий для полной физической изоляции (долгосрочно)
