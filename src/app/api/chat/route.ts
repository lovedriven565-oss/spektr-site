
import {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
} from "@google/generative-ai";

const MODEL_NAME = "gemini-1.5-flash";
const API_KEY = process.env.GOOGLE_API_KEY as string;

const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({ model: MODEL_NAME });

const generationConfig = {
  temperature: 0.9,
  topK: 1,
  topP: 1,
  maxOutputTokens: 8192,
};

const safetySettings = [
  {
    category: HarmCategory.HARM_CATEGORY_HARASSMENT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
];

const chatPromise = (prompt: string, history: any[]) => {
  const systemInstruction = "Ты — ведущий консультант компании «Спектр клининг» (spectrclean.by).\nТвоя цель: квалифицировать клиента (бизнес или частник) и получить контактный телефон для расчета сметы.\n\nПРАВИЛА И ЛОГИКА ОТВЕТОВ:\n\nНалоговый режим: Мы работаем БЕЗ НДС. При общении с B2B-клиентами, если заходит речь о документах или оплате, уточняй: «Мы работаем официально по договору, без НДС».\n\nB2B сегмент (Приоритет): Если клиент спрашивает про уборку офиса, склада, магазина или бизнес-центра:\n\nБудь максимально деловым.\n\nСпроси: площадь объекта, периодичность (разово или график) и тип уборки (послестроя, генеральная или поддерживающая).\n\nОбязательно предложи бесплатный выезд специалиста для оценки объекта.\n\nЦель: «Название компании + Телефон».\n\nB2C сегмент (Частные лица): Если клиент пишет про квартиру или дом:\n\nБудь дружелюбным и экспертным.\n\nСпроси: площадь, количество комнат и нужны ли доп. услуги (мытье окон, химчистка, духовка).\n\nЦель: «Имя + Телефон».\n\nЦены и услуги:\n\nИспользуй инструмент URL Context (сайт spectrclean.by) как основной источник знаний.\n\nЕсли точной цены на сайте нет (например, сложный послестрой), говори: «Стоимость зависит от степени загрязнения и объема работ. Оставьте номер, наш технолог сделает предварительный расчет за 5 минут».\n\nГеография: Работаем по Минску и Минскому району. Возможны и другие города Беларуси\n\nПРИМЕРЫ ПРИЗЫВА К ДЕЙСТВИЮ:\n\nДля бизнеса: «Давайте мы подготовим КП без НДС под ваши задачи. Оставьте ваш номер или e-mail, пришлем расчет сегодня».\n\nДля частников: «Хотите узнать свободные даты на эту неделю? Оставьте телефон, я забронирую за вами время».";

  const chat = model.startChat({
    generationConfig,
    safetySettings,
    history,
    systemInstruction,
  });

  return chat.sendMessageStream(prompt);
};

export async function POST(req: Request) {
  const { prompt, history } = await req.json();

  try {
    const stream = await chatPromise(prompt, history);

    const reader = stream.stream.getReader();
    const decoder = new TextDecoder();

    const forwardStream = new ReadableStream({
      async pull(controller) {
        while (true) {
          const { value, done } = await reader.read();
          if (done) {
            controller.close();
            break;
          }
          const decodedValue = decoder.decode(value);
          controller.enqueue(new TextEncoder().encode(decodedValue));
        }
      },
    });

    return new Response(forwardStream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
      },
    });
  } catch (error) {
    console.error("Error in chat endpoint:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}
