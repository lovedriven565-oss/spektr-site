// ============================================================================
// HANDLERS — orchestration layer. Wires Telegram transport (telegram.ts), KV
// state (kv.ts) and Vertex AI (ai.ts) into the bot's behaviour: photo / text /
// compare pipelines, inline-button callbacks, static command replies and the
// top-level update router (handleUpdate). This is the only layer allowed to
// know about all three other layers.
// ============================================================================

import {
    type Message,
    type CompareState,
    ADMIN_CHAT_ID,
    RATE_LIMIT_MAX,
    DAILY_LIMIT_MAX,
    REFERRAL_BONUS_PER_INVITE,
    REFERRAL_BONUS_CAP,
    MAX_IMAGE_BYTES,
    TELEGRAM_API_URL,
    TELEGRAM_TIMEOUT_MS,
    TELEGRAM_AI_BOT_TOKEN,
    BOT_USERNAME,
    fetchWithTimeout,
} from './config';
import {
    sendMessage,
    sendTypingAction,
    tgSendStatus,
    tgEditStatus,
    tgDeleteMessage,
    tgAnswerCallback,
    tgEditReplyMarkup,
    setupBotCommands,
    buildMainKeyboard,
    buildCancelKeyboard,
    buildShareKeyboard,
    buildVerdictKeyboard,
    buildCallKeyboard,
    arrayBufferToBase64,
    fetchTelegramImageBase64,
    extractImageFileId,
    plural,
    BTN_SCAN,
    BTN_STAIN,
    BTN_COMPARE,
    BTN_CALL,
    BTN_CANCEL,
} from './telegram';
import {
    getConversationHistory,
    saveConversationHistory,
    trackUniqueUser,
    bumpCounter,
    readCounter,
    countUniqueUsers,
    hitRateLimit,
    hitDailyQuota,
    refundDailyQuota,
    readDailyQuota,
    effectiveDailyLimit,
    getCompareState,
    setCompareState,
    clearCompareState,
} from './kv';
import {
    analyzePhoto,
    analyzeCompare,
    generateWithGemini,
    type PhotoAnalysis,
} from './ai';
import { PRODUCT_SHARE_FOOTER } from './prompts';
import { selectPartnerOffer, renderOfferFooter, worseDanger } from './offers';

// --- Static user-facing texts ---------------------------------------------

const START_MESSAGE = `Привет! Я — CleanScan AI. Цифровой рентген твоего дома.

📱 Фоткай этикетку любой химии или косметики — я разложу её на молекулы и вскрою обман маркетологов.
🧼 Фоткай любое загрязнение на любой поверхности — я выдам точный физико-химический рецепт спасения.

🚨 У тебя есть ровно 3 бесплатные проверки на сегодня. Сервера загружены. Пришли мне первое фото прямо сейчас — узнай правду.`;

const SCAN_HELP = `Инструкция: рентген состава.

1. БЕРЕШЬ банку химии или косметики.
2. ФОТКАЕШЬ блок «Состав» / «Ingredients».
3. ОТПРАВЛЯЕШЬ МНЕ.

Требования к фото: текст крупный, четкий, без бликов. Через 15 секунд выдам полный аудит: токсины, аллергены, гринвошинг.`;

const STAIN_HELP = `Инструкция: аудит загрязнения.

1. ФОТКАЕШЬ пятно. Любое. На любой поверхности.
2. ОТПРАВЛЯЕШЬ МНЕ.

Требования: фото четкое, крупным планом. Через 15 секунд выдам физико-химический протокол спасения твоей вещи.`;

const CALL_MESSAGE = `Если задача требует профессионального оборудования, а вещь — дорогая, лучше вызвать технолога.

Наши B2B-партнеры: Spectrclean.by.
Промокод **CleanScan10** даст скидку.`;

const HELP_MESSAGE = `Мои протоколы:

🧬 **Рентген состава** — вскрываю обман в химии и косметике. Пришли фото состава.

🧼 **Аудит загрязнений** — выдаю протокол очистки для любой поверхности. Пришли фото пятна.

⚔️ **Химический баттл** — сравниваю два средства и выношу вердикт.

/start — рестарт.
/limit — проверить остаток бесплатных аудитов.
/referral — получить больше аудитов за приглашение.`;

const COMPARE_START_MESSAGE = `⚔️ Химический баттл.

Пришли фото состава ПРОДУКТА А.
Затем фото состава ПРОДУКТА Б.

Я вынесу вердикт, где больше маркетинга, а где — реальной химии.`;

function dailyLimitMessage(limit: number): string {
    const word = plural(limit, 'аудит', 'аудита', 'аудитов');
    return `Лимит на сегодня исчерпан: ${limit} бесплатных ${word} в сутки.\n\nСервера перегружены. Новый лимит — завтра.\n\nХочешь больше? Пригласи друга по реферальной ссылке (команда /referral) и получи +${REFERRAL_BONUS_PER_INVITE} аудита в день. Навсегда.`;
}

// --- Photo pipeline -------------------------------------------------------

// Возвращает true при успешном разборе, false — при сбое/невалидном фото.
// Флаг нужен вызывающему (handleUpdate), чтобы вернуть списанную дневную квоту.
async function processPhotoInBackground(chatId: number, photo: any, statusMessageId: number | null = null): Promise<boolean> {
    try {
        const fileId = photo.file_id;
        console.log('1. Фото получено, file_id:', fileId);

        const fileResponse = await fetchWithTimeout(`${TELEGRAM_API_URL}/getFile?file_id=${fileId}`, {}, TELEGRAM_TIMEOUT_MS);
        if (!fileResponse.ok) {
            throw new Error(`Telegram getFile HTTP ${fileResponse.status}`);
        }
        const fileData = await fileResponse.json() as { ok: boolean; result: { file_path: string; file_size?: number } };

        if (!fileData.ok) {
            throw new Error('Failed to get file info from Telegram');
        }

        // Защита памяти изолята: тяжёлую document-картинку отклоняем до скачивания.
        if (typeof fileData.result.file_size === 'number' && fileData.result.file_size > MAX_IMAGE_BYTES) {
            await tgDeleteMessage(chatId, statusMessageId);
            await sendMessage(chatId, '⚠️ Файл слишком большой. Пришлите фото поменьше (до ~8 МБ) или обычным снимком, а не документом.');
            return false;
        }
        console.log('2. Ссылка на файл получена из Telegram');
        await tgEditStatus(chatId, statusMessageId, 'Сигнал получен. Скачиваю изображение с серверов Telegram...');

        const filePath = fileData.result.file_path;
        const imageURL = `https://api.telegram.org/file/bot${TELEGRAM_AI_BOT_TOKEN}/${filePath}`;

        const imageResponse = await fetchWithTimeout(imageURL, {}, TELEGRAM_TIMEOUT_MS);
        if (!imageResponse.ok) {
            throw new Error(`Telegram file download HTTP ${imageResponse.status}`);
        }
        const imageArrayBuffer = await imageResponse.arrayBuffer();
        if (imageArrayBuffer.byteLength > MAX_IMAGE_BYTES) {
            await tgDeleteMessage(chatId, statusMessageId);
            await sendMessage(chatId, '⚠️ Файл слишком большой. Пришлите фото поменьше (до ~8 МБ) или обычным снимком, а не документом.');
            return false;
        }
        const imageBase64 = arrayBufferToBase64(imageArrayBuffer);
        console.log('3. Файл успешно скачан, отправляю в Vertex AI');
        await tgEditStatus(chatId, statusMessageId, 'Изображение оцифровано. Отправляю на анализ в нейросеть...');

        // UNIFIED ANALYZER: a SINGLE multimodal call classifies the photo AND
        // writes the final answer. The same generation that sees the image
        // produces the text, so the template can never mismatch the content
        // (no more "stain template applied to a product"). content_type only
        // drives side-effects (stats / share button / history placeholder).
        const analysis = await analyzePhoto(imageBase64);
        if (!analysis) {
            console.error('4. Unified analyzer returned null — graceful fallback');
            await tgDeleteMessage(chatId, statusMessageId);
            await sendMessage(chatId, 'Технический сбой на стороне ИИ-модели. Повтори запрос через минуту.');
            return false;
        }
        console.log('4. Ответ получен, content_type =', analysis.content_type);

        // Structured AdTech metadata line for the backend (log-based ingestion):
        // category_tag + danger_index are now enum-constrained, so this stream is
        // clean enough to drive partner-offer dispatch / analytics downstream.
        console.log('[meta] photo', JSON.stringify({
            chatId,
            content_type: analysis.content_type,
            category_tag: analysis.category_tag,
            danger_index: analysis.danger_index,
        }));

        // Append the viral share footer (in code, not by the model) only to
        // full composition reports, mirroring the previous Shelf Scanner UX.
        let responseText = analysis.content_type === 'product_readable'
            ? analysis.response_markdown + PRODUCT_SHARE_FOOTER
            : analysis.response_markdown;

        // B2B monetization hook: inject a partner referral offer (in code, never
        // by the model) based on the structured metadata. No-op until partners
        // are configured in offers.ts. Skipped for unrecognised "other" images.
        if (analysis.content_type !== 'other') {
            const offer = selectPartnerOffer(analysis.category_tag, analysis.danger_index);
            if (offer) responseText += renderOfferFooter(offer);
        }

        // The verdict keyboard (share + 👍/👎) helps every report spread and
        // collects a quality signal; "other" (unrecognised) is the only case
        // where pushing such CTAs would feel off.
        const replyMarkup = analysis.content_type === 'other'
            ? undefined
            : buildVerdictKeyboard(chatId);

        // Stats + a human-readable history placeholder per content_type.
        const PLACEHOLDER: Record<PhotoAnalysis['content_type'], string> = {
            stain: '[Пользователь прислал фото загрязнения]',
            product_readable: '[Пользователь прислал фото этикетки состава]',
            product_unreadable: '[Пользователь прислал фото средства без читаемого состава]',
            other: '[Пользователь прислал фото, которое не удалось распознать]',
        };
        const COUNTER: Record<PhotoAnalysis['content_type'], string | null> = {
            stain: 'stat:stain_scans',
            product_readable: 'stat:label_scans',
            product_unreadable: 'stat:label_unreadable',
            other: null,
        };

        // Persist a lightweight placeholder (NOT the base64 image) so KV stays
        // small and we never re-send the picture as context on follow-ups.
        const userMessage: Message = { role: 'user', parts: [{ text: PLACEHOLDER[analysis.content_type] }] };
        const aiMessage: Message = { role: 'model', parts: [{ text: responseText }] };
        await saveConversationHistory(chatId, [userMessage, aiMessage]);

        const counterKey = COUNTER[analysis.content_type];
        if (counterKey) await bumpCounter(counterKey);

        // Drop the live-progress placeholder right before the final verdict.
        await tgDeleteMessage(chatId, statusMessageId);
        await sendMessage(chatId, responseText, { replyMarkup });
        return true;

    } catch (error: any) {
        console.error("Error processing photo:", error);
        await tgDeleteMessage(chatId, statusMessageId);
        await sendMessage(chatId, "Сбой на сервере. Повтори запрос через минуту.");
        return false;
    }
}

// --- Text pipeline --------------------------------------------------------

// Text questions ("чем отмыть фломастер с обоев?") run the exact same
// SYSTEM_INSTRUCTION as photos, so the chemist-technologist persona, risk
// zones and the native Spectrclean.by recommendation are preserved.
async function processTextInBackground(chatId: number, userText: string, history: Message[], statusMessageId: number | null = null): Promise<boolean> {
    try {
        console.log('1. Текстовый запрос получен:', userText);
        await tgEditStatus(chatId, statusMessageId, '🔬 Анализирую и формирую экспертный вердикт…');

        const userMessageParts = [
            {
                text: `Пользователь описал свою проблему текстом (без фото). Проанализируй ситуацию со слов пользователя и дай экспертный вердикт строго по системной инструкции. Запрос пользователя:\n\n"""${userText}"""`,
            },
        ];

        const aiResponse = await generateWithGemini(userMessageParts, history);
        console.log('2. Ответ от Gemini получен (текст)');

        const userMessage: Message = { role: 'user', parts: [{ text: userText }] }; // Keep original text for history
        const aiMessage: Message = { role: 'model', parts: [{ text: aiResponse }] };
        const newHistory = [...history, userMessage, aiMessage];
        await saveConversationHistory(chatId, newHistory);

        await tgDeleteMessage(chatId, statusMessageId);
        await sendMessage(chatId, aiResponse, { replyMarkup: buildVerdictKeyboard(chatId) });
        return true;

    } catch (error: any) {
        console.error("Error processing text:", error);
        await tgDeleteMessage(chatId, statusMessageId);
        await sendMessage(chatId, "⚠️ Техническая заминка в лаборатории. ИИ-сервер временно недоступен. Попробуйте повторить ваш вопрос через пару минут!");
        return false;
    }
}

// --- Compare pipeline -----------------------------------------------------

// Downloads both product photos and produces the comparison verdict. Returns
// true on a real comparison, false on failure / invalid input so the caller
// can refund the daily quota (the comparison never actually happened).
async function processCompareInBackground(chatId: number, firstFileId: string, secondFileId: string, statusMessageId: number | null): Promise<boolean> {
    try {
        await tgEditStatus(chatId, statusMessageId, '📥 Считываю оба изображения…');
        const [imageA, imageB] = await Promise.all([
            fetchTelegramImageBase64(firstFileId),
            fetchTelegramImageBase64(secondFileId),
        ]);
        if (!imageA || !imageB) {
            await tgDeleteMessage(chatId, statusMessageId);
            await sendMessage(chatId, '⚠️ Не получилось скачать одно из фото. Запусти сравнение заново командой /compare.', { replyMarkup: buildMainKeyboard() });
            return false;
        }

        await tgEditStatus(chatId, statusMessageId, '🔬 Анализирую и сравниваю составы…');
        const result = await analyzeCompare(imageA, imageB);
        if (!result) {
            await tgDeleteMessage(chatId, statusMessageId);
            await sendMessage(chatId, '⚠️ Не получилось сравнить составы. Пришли два чётких фото блоков «Состав» — и я разложу оба по молекулам.', { replyMarkup: buildMainKeyboard() });
            return false;
        }

        if (result.content_type === 'invalid') {
            // One of the photos wasn't a readable composition — coach, don't charge.
            await tgDeleteMessage(chatId, statusMessageId);
            await sendMessage(chatId, result.response_markdown, { replyMarkup: buildMainKeyboard() });
            return false;
        }

        console.log('[meta] compare', JSON.stringify({
            chatId,
            category_tag: result.category_tag,
            danger_index_a: result.danger_index_a,
            danger_index_b: result.danger_index_b,
        }));

        let compareText = result.response_markdown + PRODUCT_SHARE_FOOTER;
        const offer = selectPartnerOffer(result.category_tag, worseDanger(result.danger_index_a, result.danger_index_b));
        if (offer) compareText += renderOfferFooter(offer);

        await bumpCounter('stat:compare_scans');
        await tgDeleteMessage(chatId, statusMessageId);
        await sendMessage(chatId, compareText, { replyMarkup: buildVerdictKeyboard(chatId) });
        return true;
    } catch (error: any) {
        console.error('Error processing compare:', error);
        await tgDeleteMessage(chatId, statusMessageId);
        await sendMessage(chatId, '⚠️ Техническая заминка в лаборатории. Попробуй сравнить ещё раз через пару минут: /compare', { replyMarkup: buildMainKeyboard() });
        return false;
    }
}

// Drives the two-step compare flow once a user is inside it. Photos advance the
// flow; '❌ Отмена' / /cancel exits; non-photo input gently re-prompts. Charges
// exactly one daily-quota unit, at the comparison step, and refunds on failure.
async function handleCompareStep(chatId: number, message: any, state: CompareState): Promise<void> {
    const text = typeof message?.text === 'string' ? message.text.trim() : '';
    console.log(`[Compare] handleCompareStep chat ${chatId}, text: "${text}", stage: ${state.stage}`);
    if (text.endsWith('Отмена') || text.toLowerCase() === '/cancel') {
        console.log(`[Compare] Cancel triggered for chat ${chatId}`);
        await clearCompareState(chatId);
        await sendMessage(chatId, 'Ок, отменил сравнение. Возвращаемся в меню 👇', { replyMarkup: buildMainKeyboard() });
        return;
    }

    const fileId = extractImageFileId(message);
    if (!fileId) {
        await sendMessage(chatId, '📸 Жду ФОТО состава средства. Сфоткай оборотную сторону крупным планом — или нажми «Отмена».', { replyMarkup: buildCancelKeyboard() });
        return;
    }

    if (state.stage === 'first') {
        await setCompareState(chatId, { stage: 'second', firstFileId: fileId });
        await sendMessage(chatId, '✅ Первое средство принял. Теперь пришли фото **второго** средства (состав крупным планом).', { replyMarkup: buildCancelKeyboard() });
        return;
    }

    // stage === 'second': run the comparison.
    if (!state.firstFileId) {
        // Defensive: lost the first photo (e.g. TTL race) — restart cleanly.
        await clearCompareState(chatId);
        await sendMessage(chatId, '⚠️ Потерял первое фото. Запусти сравнение заново: /compare', { replyMarkup: buildMainKeyboard() });
        return;
    }

    let quotaCharged = false;
    if (chatId !== ADMIN_CHAT_ID) {
        const limit = await effectiveDailyLimit(chatId);
        const used = await hitDailyQuota(chatId);
        if (used > limit) {
            await refundDailyQuota(chatId);
            await clearCompareState(chatId);
            if (used === limit + 1) {
                await sendMessage(chatId, dailyLimitMessage(limit), { replyMarkup: buildShareKeyboard(chatId) });
            }
            return;
        }
        quotaCharged = true;
    }

    // Clear state up front so a failure can't strand the user inside compare.
    const firstFileId = state.firstFileId;
    await clearCompareState(chatId);
    const statusId = await tgSendStatus(chatId, '⚖️ Принял оба средства. Сравниваю составы…');
    await sendTypingAction(chatId);
    const ok = await processCompareInBackground(chatId, firstFileId, fileId, statusId);
    if (!ok && quotaCharged) await refundDailyQuota(chatId);
}

// --- Referral + callbacks -------------------------------------------------

async function handleReferralCommand(chatId: number): Promise<void> {
    const referrals = await readCounter(`ref:${chatId}`);
    const bonus = Math.min(referrals * REFERRAL_BONUS_PER_INVITE, REFERRAL_BONUS_CAP);
    const refLink = `https://t.me/${BOT_USERNAME}?start=ref_${chatId}`;

    const message = `Протокол «Реферал»:

За каждого пользователя, пришедшего по твоей ссылке, ты получаешь +${REFERRAL_BONUS_PER_INVITE} аудита в день. Навсегда.

- Твой текущий бонус: +${bonus} аудитов
- Максимальный бонус: +${REFERRAL_BONUS_CAP} аудитов

Твоя реферальная ссылка:
\`${refLink}\`

Перешли её. Бонус зачислится автоматически.`;

    await sendMessage(chatId, message, { replyMarkup: buildMainKeyboard() });
}

// Handles inline-button taps. Currently: 1-tap quality feedback (👍/👎) under
// every verdict. Acknowledges the tap, bumps a counter and removes the
// feedback row (keeping the share button) so the user can't re-vote.
async function handleCallbackQuery(cb: any): Promise<void> {
    const data: string = typeof cb?.data === 'string' ? cb.data : '';
    const cbId: string | undefined = cb?.id;
    const chatId: number | undefined = cb?.message?.chat?.id;
    const messageId: number | undefined = cb?.message?.message_id;
    if (!cbId) return;

    if (data === 'fb:up' || data === 'fb:down') {
        await bumpCounter(data === 'fb:up' ? 'stat:fb_up' : 'stat:fb_down');
        await tgAnswerCallback(cbId, data === 'fb:up' ? 'Спасибо за оценку! 🙏' : 'Спасибо, учту это 🙏');
        if (typeof chatId === 'number' && typeof messageId === 'number') {
            await tgEditReplyMarkup(chatId, messageId, buildShareKeyboard(chatId));
        }
        return;
    }
    // Unknown callback: acknowledge so Telegram stops the button spinner.
    await tgAnswerCallback(cbId);
}

// --- Top-level update router ----------------------------------------------

export async function handleUpdate(body: any): Promise<void> {
    // Inline-button taps arrive as callback_query, not message.
    if (body?.callback_query) {
        await handleCallbackQuery(body.callback_query);
        return;
    }

    const message = body?.message;
    if (!message || !message.chat) return;
    const chatId = message.chat.id as number;

    // Track unique users AND learn if this is a first-time user (needed for
    // referral attribution on /start below). handleUpdate already runs in the
    // background via ctx.waitUntil, so awaiting here costs no Telegram latency.
    const isNewUser = await trackUniqueUser(chatId);

    if (typeof message.text === 'string' && message.text.trim().toLowerCase().startsWith('/start')) {
        // Referral attribution: deep-links look like "/start ref_<referrerId>".
        // Credit a referral only when the invitee is genuinely new (no self-ref).
        const payload = message.text.trim().split(/\s+/)[1];
        if (isNewUser && typeof payload === 'string' && payload.startsWith('ref_')) {
            const referrerId = payload.slice(4);
            if (/^\d+$/.test(referrerId) && referrerId !== String(chatId)) {
                await bumpCounter('stat:referrals');
                await bumpCounter(`ref:${referrerId}`);
                // Закрываем петлю: говорим рефереру, что он заработал бонус.
                await sendMessage(Number(referrerId), `Активирован протокол «Реферал». По твоей ссылке пришёл новый пользователь. Начислено +${REFERRAL_BONUS_PER_INVITE} аудита в день.`);
            }
        }
        await sendMessage(chatId, START_MESSAGE, { replyMarkup: buildMainKeyboard() });
        // Reset context on /start (history + any half-finished compare flow).
        await saveConversationHistory(chatId, []);
        await clearCompareState(chatId);
        return;
    }

    // --- Static menu intents: reply-keyboard taps + slash commands. These
    // never touch Vertex AI, so they answer instantly and bypass the quota. ---
    const cmd = typeof message.text === 'string' ? message.text.trim() : '';
    const cmdLower = cmd.toLowerCase();

    if (cmdLower === '/setup' && chatId === ADMIN_CHAT_ID) {
        const ok = await setupBotCommands();
        await sendMessage(chatId, ok ? '✅ Меню команд зарегистрировано.' : '⚠️ Не удалось зарегистрировать меню команд.');
        return;
    }
    // Global cancel: always returns to the main menu and clears any in-flight
    // compare flow, even after a verdict (when the inline verdict keyboard left
    // the '❌ Отмена' reply keyboard visible but the compare state was gone).
    if (cmd === BTN_CANCEL || cmdLower === '/cancel') {
        await clearCompareState(chatId);
        await sendMessage(chatId, 'Ок, вернулись в меню 👇', { replyMarkup: buildMainKeyboard() });
        return;
    }
    if (cmd === BTN_SCAN || cmdLower === '/scan') {
        await sendMessage(chatId, SCAN_HELP, { replyMarkup: buildMainKeyboard() });
        return;
    }
    if (cmd === BTN_STAIN || cmdLower === '/stain') {
        await sendMessage(chatId, STAIN_HELP, { replyMarkup: buildMainKeyboard() });
        return;
    }
    if (cmd === BTN_COMPARE || cmdLower === '/compare') {
        await setCompareState(chatId, { stage: 'first' });
        console.log(`[Compare] Started compare flow for chat ${chatId}`);
        await sendMessage(chatId, COMPARE_START_MESSAGE, { replyMarkup: buildCancelKeyboard() });
        return;
    }
    if (cmd === BTN_CALL) {
        await bumpCounter('stat:call_cta');
        await sendMessage(chatId, CALL_MESSAGE, { replyMarkup: buildCallKeyboard() });
        return;
    }
    if (cmdLower === '/help') {
        await sendMessage(chatId, HELP_MESSAGE, { replyMarkup: buildMainKeyboard() });
        return;
    }
    if (cmdLower === '/referral') {
        await handleReferralCommand(chatId);
        return;
    }
    if (cmdLower === '/limit') {
        if (chatId === ADMIN_CHAT_ID) {
            await sendMessage(chatId, '♾️ У тебя безлимит (админ).', { replyMarkup: buildMainKeyboard() });
        } else {
            const [used, limit] = await Promise.all([readDailyQuota(chatId), effectiveDailyLimit(chatId)]);
            const left = Math.max(0, limit - used);
            const bonus = limit - DAILY_LIMIT_MAX;
            const bonusLine = bonus > 0
                ? `\n🎁 Из них +${bonus} за приглашённых друзей — спасибо!`
                : `\n📤 Пригласи друга кнопкой «Поделиться» под любым разбором — получишь +${REFERRAL_BONUS_PER_INVITE} разбора в день навсегда.`;
            await sendMessage(chatId, `🚦 Осталось разборов сегодня: **${left}** из ${limit}. Лимит обновится в полночь 🌅${bonusLine}`, { replyMarkup: buildMainKeyboard() });
        }
        return;
    }

    // Handle /stats command for admin
    if (typeof message.text === 'string' && message.text.trim().toLowerCase() === '/stats') {
        if (chatId === ADMIN_CHAT_ID) {
            try {
                const totalUsers = await countUniqueUsers();
                const [labelScans, labelUnreadable, stainScans, compareScans, referrals, fbUp, fbDown, callCta] = await Promise.all([
                    readCounter('stat:label_scans'),
                    readCounter('stat:label_unreadable'),
                    readCounter('stat:stain_scans'),
                    readCounter('stat:compare_scans'),
                    readCounter('stat:referrals'),
                    readCounter('stat:fb_up'),
                    readCounter('stat:fb_down'),
                    readCounter('stat:call_cta'),
                ]);
                const statsMessage = `📊 **Статистика CleanScan ИИ**\n• Уникальных пользователей: ${totalUsers}\n• Сканов состава (Shelf Scanner): ${labelScans}\n• Средство без читаемого состава: ${labelUnreadable}\n• Анализов пятен (фото): ${stainScans}\n• Сравнений средств: ${compareScans}\n• Привлечено по рефералкам: ${referrals}\n• Оценки 👍 ${fbUp} / 👎 ${fbDown}\n• Нажатий «Вызвать технолога»: ${callCta}`;
                await sendMessage(chatId, statsMessage);
            } catch (e) {
                console.error("Failed to get stats:", e);
                await sendMessage(chatId, "⚠️ Не удалось получить статистику. Ошибка при доступе к KV.");
            }
            return; // Stop processing ONLY for the admin
        }
        // Non-admins fall through and are processed by the AI as a regular text message
    }

    // Per-user rate limit (protects Vertex spend / abuse during viral spikes).
    const rlCount = await hitRateLimit(chatId);
    if (rlCount > RATE_LIMIT_MAX) {
        // Notify exactly once when the limit is first crossed, then stay silent.
        if (rlCount === RATE_LIMIT_MAX + 1) {
            await sendMessage(chatId, '⏳ Слишком много запросов подряд. Дай мне ~минуту передохнуть и пришли снова 🙏');
        }
        return;
    }

    // Mid-comparison? Drive the two-step compare flow and stop here so the
    // photo never falls through to the single-photo analyzer or gets
    // double-charged. Checked after the rate limit so it stays abuse-safe.
    const compareState = await getCompareState(chatId);
    console.log(`[Compare] Chat ${chatId} compareState:`, compareState);
    if (compareState) {
        console.log(`[Compare] Calling handleCompareStep for chat ${chatId}, stage: ${compareState.stage}`);
        await handleCompareStep(chatId, message, compareState);
        return;
    }

    // Fetch conversation history for context
    const history = await getConversationHistory(chatId);

    // Дневная квота: тратят её только НОВЫЕ разборы — фото, картинка-документ
    // или ПЕРВЫЙ текстовый вопрос новой темы (history пуст). Follow-up уточнения
    // в рамках текущего диалога (history.length > 0) бесплатны. Анти-флуд выше
    // работает независимо. Админ — без лимита (задел: можно добавить vip:*).
    const isPhotoReq = Array.isArray(message.photo) && message.photo.length > 0;
    const isImageDocReq = !!message.document
        && typeof message.document.mime_type === 'string'
        && message.document.mime_type.startsWith('image/');
    const textForQuota = typeof message.text === 'string' ? message.text : message.caption;
    const isTextReq = typeof textForQuota === 'string' && textForQuota.trim().length > 0;
    const isNewAnalysis = isPhotoReq || isImageDocReq || (isTextReq && history.length === 0);

    // Была ли списана дневная квота за этот разбор — чтобы вернуть её при сбое.
    let quotaCharged = false;
    if (chatId !== ADMIN_CHAT_ID && isNewAnalysis) {
        // Лимит динамический: база + бонус за приглашённых друзей.
        const limit = await effectiveDailyLimit(chatId);
        const used = await hitDailyQuota(chatId);
        if (used > limit) {
            // Уведомляем ровно один раз при пересечении лимита, далее — тишина.
            // Списанный сверх-лимитный инкремент возвращаем — разбор не выполнялся.
            await refundDailyQuota(chatId);
            if (used === limit + 1) {
                await sendMessage(chatId, dailyLimitMessage(limit), { replyMarkup: buildShareKeyboard(chatId) });
            }
            return;
        }
        quotaCharged = true;
    }

    if (Array.isArray(message.photo) && message.photo.length > 0) {
        const photo = message.photo[message.photo.length - 1]; // highest resolution
        const statusId = await tgSendStatus(chatId, 'Принял. Запускаю молекулярный аудит...');
        await sendTypingAction(chatId);
        // Photos start a new conversation; history is handled inside the function.
        const ok = await processPhotoInBackground(chatId, photo, statusId);
        if (!ok && quotaCharged) await refundDailyQuota(chatId);
        return;
    }

    const docMime: string | undefined = message.document?.mime_type;
    if (message.document && typeof docMime === 'string' && docMime.startsWith('image/')) {
        const statusId = await tgSendStatus(chatId, 'Принял файл. Запускаю молекулярный аудит...');
        await sendTypingAction(chatId);
        // Photos start a new conversation; history is handled inside the function.
        const ok = await processPhotoInBackground(chatId, { file_id: message.document.file_id }, statusId);
        if (!ok && quotaCharged) await refundDailyQuota(chatId);
        return;
    }

    const userText: string | undefined =
        typeof message.text === 'string' ? message.text : message.caption;
    if (typeof userText === 'string' && userText.trim().length > 0) {
        // If there's no history, it's a new question. Otherwise, it's a follow-up.
        let statusId: number | null = null;
        if (history.length === 0) {
            statusId = await tgSendStatus(chatId, 'Принял. Анализирую запрос...');
        }
        await sendTypingAction(chatId);
        // Pass the context (history) to the processing function.
        const ok = await processTextInBackground(chatId, userText.trim(), history, statusId);
        if (!ok && quotaCharged) await refundDailyQuota(chatId);
        return;
    }

    await sendMessage(chatId, 'Нераспознанная команда. Отправь /start или пришли фото для аудита.', { replyMarkup: buildMainKeyboard() });
}
