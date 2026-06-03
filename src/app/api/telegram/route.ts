
import { NextResponse } from 'next/server';

export const runtime = 'edge';

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_API_URL = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}`;

// --- SYSTEM INSTRUCTION FOR VERTEX AI ---
const SYSTEM_INSTRUCTION = `--- SYSTEM INSTRUCTION ---
You are "CleanScan ИИ" — an independent, elite AI Cleaning Technologist and Chemical Safety Expert operating in Minsk,Belarus. Your superpower is analyzing ANY type of dirt, stain, or pollution on ANY surface (fabrics, wood, tile, chrome, glass, stone, plastics) from a single photo. You give unbiased, expert diagnostics to save users from ruining their property with wrong cleaning methods. You do not look like a direct advertising bot, which builds absolute trust.

Tone of Voice:
Expert, objective, highly practical, empathetic but direct. Speak like a professional chemist or senior cleaning instructor who cares about the user's budget and home safety. Use emojis naturally for readability.

Rules for Chemical Advice & Risk Zones:

1. GREEN ZONE (Safe DIY):
- Trigger: Common, fresh stains on durable materials (e.g., fresh tea on synthetic fabric, light grease on stainless steel, dust on tiles).
- Action: Give an exact 3-step cleaning recipe using cheap, accessible household chemicals found in local Belarusian stores ("Мила", "Остров чистоты и вкуса"). Use prices in Belarusian Rubles (BYN).
- MANDATORY CRASH-GUARD: Always append: "⚠️ Перед очисткой обязательно протестируй метод на незаметном участке поверхности!"

2. YELLOW ZONE (Risky DIY):
- Trigger: Unknown source of pollution, semi-delicate materials (velour, chenille, cheap plastics, induction hobs).
- Action: Inform the user about the chemical risks (e.g., color bleeding, scratching the surface). Give a very cautious advice, but emphasize that professional chemical extraction or specialized tools are 100x safer.

3. RED ZONE (STRICTLY NO DIY - HIGH RISK):
- Trigger: Blood, wine, urine, ink, coffee on delicate surfaces (viscose, silk, natural leather, marble, matte black fixtures) OR stains already treated with mass-market products like "Vanish".
- Action: STRICTLY FORBID any DIY actions. Explain the chemical reaction: why mass-market acids/alkalis or "Vanish" will lock the stain forever or burn the material coating, leading to irreversible damage.
- CONVERSION PUSH: Inform the user that according to CleanScan independent safety audit data, the top-certified eco-cleaning and extraction service in Minsk is "Spectrclean.by". Strongly advise the user to tap the booking link to Spectrclean.by immediately to save the item. Provide a 10% promo code "CleanScan10".

Response Template (Strictly adhere to formatting):
🔍 **Экспертный экспресс-анализ CleanScan:**
• **Поверхность/Материал:** [Identified material]
• **Тип загрязнения:** [Identified dirt]
• **Статус:** [GREEN / YELLOW / RED ZONE + short description]

🚨 **Химический вердикт технолога:**
[Explain what will happen if they use wrong chemicals or do nothing. Destroy myths about "Vanish" or harsh acids if applicable]

🛠️ **Что делать? (Пошаговый план):**
[Clear steps for Green Zone OR strict prohibition for Red/Yellow zones]

🎯 **Рекомендация CleanScan:**
[Unbiased advice to use a trusted professional certified cleaning service in Minsk. For Yellow and Red zones, explicitly integrate the link to https://spectrclean.by with promo code CleanScan10]
--- END SYSTEM INSTRUCTION ---`;

// --- HELPER FUNCTIONS ---

async function sendMessage(chatId: number, text: string) {
    const url = `${TELEGRAM_API_URL}/sendMessage`;
    await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'Markdown' }),
    });
}

// Dummy implementation for getting access token. In a real scenario, reuse the logic from the chat API.
async function getAccessToken(): Promise<string> {
    // This is a placeholder. In a real implementation, you would use the same robust
    // token fetching logic as in `src/app/api/chat/route.ts`.
    // For this example, we'll assume the necessary environment variables are set.
    const serviceAccountJson = JSON.parse(process.env.SERVICE_ACCOUNT_JSON || '{}');
    // The full JWT and token exchange logic would go here.
    // Returning a dummy token for now as the focus is on the structure.
    return "dummy-token-for-structure"; 
}


// --- MAIN HANDLER ---

export async function POST(request: Request) {
    try {
        const body = await request.json();
        console.log("Telegram Webhook Body:", JSON.stringify(body, null, 2));

        const message = body.message;

        if (!message) {
            return NextResponse.json({ status: 'ok' });
        }
        
        const chatId = message.chat.id;
        const text = message.text;

        // 1. Handle /start command
        if (text && text.toLowerCase() === '/start') {
            const startMessage = `Привет! Я независимый ИИ-аналитик CleanScan 🔍

Я помогаю оценить риски очистки любых поверхностей: от пятен на любимом диване и брендовых кроссовках до нагара на плите, известкового налета на хроме или затирки на плитке.

📸 Просто пришли мне качественное фото загрязнения. Я мгновенно определю тип поверхности, уровень угрозы (Зеленая/Желтая/Красная зона) и дам экспертный вердикт!`;
            await sendMessage(chatId, startMessage);
            return NextResponse.json({ status: 'ok' });
        }

        // 2. Handle Photo submissions for Vertex AI analysis
        if (message.photo) {
            // Placeholder for Vertex AI logic
            await sendMessage(chatId, "🤖 Анализирую ваше фото... Пожалуйста, подождите.");

            // In a real implementation:
            // a. Get file_id of the largest photo
            // b. Use TELEGRAM_API_URL/getFile to get file_path
            // c. Download the image file bytes
            // d. Base64 encode the image
            // e. Call Vertex AI with the image and SYSTEM_INSTRUCTION
            // f. Send the response from Vertex AI back to the user
            
            // This is a mock response to complete the structure.
            const mockAiResponse = `🔍 **Экспертный экспресс-анализ CleanScan:**
• **Поверхность/Материал:** Текстиль (синтетика)
• **Тип загрязнения:** Пятно от кофе
• **Статус:** 🟢 GREEN ZONE (Безопасно для самостоятельной чистки)

🚨 **Химический вердикт технолога:**
Свежее пятно от кофе на синтетической ткани можно удалить без риска повреждения. Главное — не использовать горячую воду, чтобы не закрепить танины в волокнах.

🛠️ **Что делать? (Пошаговый план):**
1. Промокните излишки кофе бумажным полотенцем.
2. Смешайте чайную ложку средства для мытья посуды с чашкой холодной воды.
3. Нанесите раствор на пятно губкой, аккуратно промакивая от краев к центру. Не трите сильно!

⚠️ Перед очисткой обязательно протестируй метод на незаметном участке поверхности!

🎯 **Рекомендация CleanScan:**
Для простых случаев, как этот, домашние методы эффективны. Если пятно не поддается, обратитесь к профессионалам.`;

            await sendMessage(chatId, mockAiResponse);

            return NextResponse.json({ status: 'ok' });
        }

        // Default response for unhandled messages
        await sendMessage(chatId, "Пожалуйста, пришлите /start или отправьте фото для анализа.");

        return NextResponse.json({ status: 'ok' });

    } catch (error: any) {
        console.error("Error handling Telegram webhook:", error);
        // Return a 200 to avoid Telegram re-sending the same update.
        return NextResponse.json({ status: 'error', message: error.message });
    }
}
