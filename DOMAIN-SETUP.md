# Подключение домена к сайту SPEKTR (Netlify + hoster.by)

## Шаг 1: Узнать адрес сайта на Netlify
1. Зайти в [Netlify Dashboard](https://app.netlify.com)
2. Открыть проект сайта
3. Запомнить URL вида `your-site-name.netlify.app`

## Шаг 2: Настроить DNS на hoster.by
1. Войти в [панель управления hoster.by](https://cp.hoster.by)
2. Перейти в раздел **Домены** → выбрать ваш домен (например `spektrclean.by`)
3. Перейти в **DNS-зону** / **Управление DNS**
4. **Удалить** все старые A-записи и CNAME-записи (если есть)
5. Добавить следующие записи:

| Тип   | Имя       | Значение                        | TTL  |
|-------|-----------|----------------------------------|------|
| A     | @         | 75.2.60.5                        | 3600 |
| CNAME | www       | `your-site-name.netlify.app`     | 3600 |

> Замените `your-site-name.netlify.app` на реальный адрес вашего сайта из Шага 1.

## Шаг 3: Добавить домен в Netlify
1. В Netlify Dashboard → **Domain settings** (или **Site settings → Domain management**)
2. Нажать **Add custom domain**
3. Ввести `spektrclean.by` → подтвердить
4. Также добавить `www.spektrclean.by`
5. Netlify предложит проверить DNS — подождите 5–30 минут

## Шаг 4: Включить HTTPS
1. В Netlify → **Domain settings → HTTPS**
2. Нажать **Verify DNS configuration**
3. После проверки нажать **Provision certificate**
4. Netlify автоматически выпустит SSL-сертификат Let's Encrypt
5. Включить **Force HTTPS** для редиректа с http на https

## Шаг 5: Проверка
- Подождать 10–60 минут для распространения DNS
- Открыть `https://spektrclean.by` — должен отобразиться сайт
- Проверить `https://www.spektrclean.by` — должен редиректить на основной домен
- Проверить замок 🔒 в адресной строке (SSL работает)

## Возможные проблемы
- **DNS ещё не обновился** — подождите до 24 часов (обычно 15–60 мин)
- **SSL не выпускается** — убедитесь что DNS-записи правильные, подождите и нажмите Verify снова
- **Сайт не открывается** — проверьте что старые записи удалены в DNS-зоне hoster.by

## Если домен другой (не spektrclean.by)
Обновите `metadataBase` в файле `src/app/layout.tsx`:
```ts
metadataBase: new URL('https://ваш-домен.by'),
```
И `baseUrl` в `src/app/sitemap.ts`:
```ts
const baseUrl = 'https://ваш-домен.by'
```
