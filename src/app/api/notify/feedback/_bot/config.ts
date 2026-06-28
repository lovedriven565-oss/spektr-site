/// <reference types="@cloudflare/workers-types" />

// ============================================================================
// FEEDBACK BOT CONFIG — env, tunables, messages, keyboards.
// Reuses TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID (same bot, same work group).
// All KV keys are prefixed with "fb:" so they never collide with CleanScan keys.
// ============================================================================

export const FEEDBACK_BOT_TOKEN     = process.env.TELEGRAM_BOT_TOKEN;
export const FEEDBACK_CHAT_ID       = process.env.TELEGRAM_CHAT_ID;
export const FEEDBACK_WEBHOOK_SECRET = process.env.FEEDBACK_WEBHOOK_SECRET;

export const TG_API_URL = `https://api.telegram.org/bot${FEEDBACK_BOT_TOKEN}`;

// KV key prefixes
export const KV_MSG_PREFIX   = 'fb:msg:';
export const KV_RATE_PREFIX  = 'fb:rate:';

// Tunables
export const RATE_LIMIT_MAX        = 8;
export const RATE_LIMIT_WINDOW_SEC = 60;
export const MSG_MAPPING_TTL_SEC   = 60 * 60 * 24 * 7;
export const TG_TIMEOUT_MS         = 15_000;

// ── Messages ──────────────────────────────────────────────────────────────────

export const START_MESSAGE =
  '🏠 <b>Спектр Клининг — бот обратной связи</b>\n\n' +
  'Мы убираем квартиры, офисы и производства в Минске с 2019 года.\n' +
  '350+ клиентов, 150 000+ м² убрано.\n\n' +
  '� <b>Просто напишите ваш вопрос в чат ниже</b> — менеджер ответит.\n' +
  '📷 Можно отправить фото объекта для оценки.\n\n' +
  '�👇 Или выберите действие кнопками:';

export const REPLY_HINT =
  '\n\n💬 Чтобы ответить — просто напишите сообщение в этот чат.';

export const CONFIRM_MESSAGE =
  '✅ <b>Сообщение передано менеджеру.</b>\n\n' +
  'Ответим в течение 15 минут в рабочее время (9:00–21:00).\n' +
  'В нерабочее время — ответим утром.';

export const RATE_LIMIT_MESSAGE =
  '⏳ Вы отправляете сообщения слишком часто. Пожалуйста, подождите минуту.';

export const SERVICES_MESSAGE =
  '🧹 <b>Наши услуги:</b>\n\n' +
  '• Генеральная уборка квартир и домов\n' +
  '• Уборка после ремонта / строительства\n' +
  '• Регулярная уборка офисов по договору\n' +
  '• Уборка пищевых производств\n' +
  '• Уборка серверных и технических помещений\n' +
  '• Химчистка мягкой мебели и ковров\n' +
  '• Озонирование (удаление запахов)\n\n' +
  '🌐 Подробности: <a href="https://spectrclean.by/services">spectrclean.by/services</a>\n\n' +
  '💬 Напишите свой вопрос — подберём услугу под вашу задачу.';

export const PRICES_MESSAGE =
  '💰 <b>Ориентировочные цены:</b>\n\n' +
  '• Генеральная уборка квартиры — <b>от 2 BYN/м²</b>\n' +
  '• Уборка после ремонта — <b>от 3 BYN/м²</b>\n' +
  '• Регулярная уборка офиса — <b>от 15 BYN/час</b>\n' +
  '• Химчистка дивана — <b>от 80 BYN</b>\n' +
  '• Озонирование — <b>от 120 BYN</b>\n\n' +
  'Точная стоимость зависит от площади, состояния и типа объекта.\n\n' +
  '🌐 Полный прайс: <a href="https://spectrclean.by/prices">spectrclean.by/prices</a>\n' +
  '📝 Рассчитать стоимость: <a href="https://spectrclean.by/quote">spectrclean.by/quote</a>';

export const QUOTE_MESSAGE =
  '📝 <b>Рассчитать стоимость уборки</b>\n\n' +
  'Заполните форму на сайте — посчитаем за 15 минут и забронируем дату.\n\n' +
  '🌐 <a href="https://spectrclean.by/quote">Открыть форму расчёта →</a>\n\n' +
  'Или напишите сюда: площадь, тип объекта, что нужно убрать — ответим прямо в чате.';

export const CONTACTS_MESSAGE =
  '📞 <b>Контакты Спектр Клининг:</b>\n\n' +
  'Телефон: <a href="tel:+375291869888">+375 29 186-98-88</a>\n' +
  'Email: info@spectrclean.by\n' +
  'Сайт: <a href="https://spectrclean.by">spectrclean.by</a>\n' +
  'Режим работы: <b>9:00–21:00</b> ежедневно\n\n' +
  '📍 Минск и Минский район';

export const HELP_MESSAGE =
  '🤖 <b>Что умеет бот:</b>\n\n' +
  '• Напишите любой вопрос — ответит менеджер\n' +
  '• Отправьте фото объекта — оценим объём работ\n' +
  '• /services — список услуг\n' +
  '• /prices — ориентировочные цены\n' +
  '• /quote — рассчитать стоимость\n' +
  '• /contacts — контакты и режим работы\n' +
  '• /start — главное меню';

// ── Inline keyboard buttons ───────────────────────────────────────────────────

export const BTN_SERVICES = 'cmd:services';
export const BTN_PRICES   = 'cmd:prices';
export const BTN_QUOTE    = 'cmd:quote';
export const BTN_CONTACTS = 'cmd:contacts';

export function buildStartInlineKeyboard() {
  return {
    inline_keyboard: [
      [
        { text: '🧹 Услуги', callback_data: BTN_SERVICES },
        { text: '💰 Цены', callback_data: BTN_PRICES },
      ],
      [
        { text: '📝 Рассчитать стоимость', callback_data: BTN_QUOTE },
      ],
      [
        { text: '📞 Контакты', callback_data: BTN_CONTACTS },
      ],
    ],
  };
}

// ── Persistent reply keyboard ─────────────────────────────────────────────────

export function buildMainKeyboard() {
  return {
    keyboard: [
      [{ text: '� Задать вопрос менеджеру' }],
      [{ text: '�� Рассчитать стоимость' }, { text: '💰 Цены' }],
      [{ text: '🧹 Услуги' }, { text: '📞 Контакты' }],
    ],
    resize_keyboard: true,
    input_field_placeholder: 'Напишите вопрос или выберите действие…',
  };
}

// ── Callback → message mapping ────────────────────────────────────────────────

export const CALLBACK_MESSAGES: Record<string, string> = {
  [BTN_SERVICES]: SERVICES_MESSAGE,
  [BTN_PRICES]:   PRICES_MESSAGE,
  [BTN_QUOTE]:    QUOTE_MESSAGE,
  [BTN_CONTACTS]: CONTACTS_MESSAGE,
};

// ── Text → callback mapping (for reply keyboard buttons) ──────────────────────

export const TEXT_TO_CALLBACK: Record<string, string> = {
  '🧹 Услуги': BTN_SERVICES,
  '💰 Цены': BTN_PRICES,
  '📝 Рассчитать стоимость': BTN_QUOTE,
  '📞 Контакты': BTN_CONTACTS,
};

// ── Bot commands for Telegram menu ────────────────────────────────────────────

export const BOT_COMMANDS = [
  { command: 'start', description: 'Главное меню' },
  { command: 'services', description: 'Наши услуги' },
  { command: 'prices', description: 'Цены' },
  { command: 'quote', description: 'Рассчитать стоимость' },
  { command: 'contacts', description: 'Контакты' },
  { command: 'help', description: 'Помощь' },
];

export function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number,
): Promise<Response> {
  return fetch(url, { ...init, signal: AbortSignal.timeout(timeoutMs) });
}
