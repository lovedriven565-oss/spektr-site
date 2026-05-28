export const runtime = 'edge'

import { NextRequest, NextResponse } from 'next/server'

const GEMINI_API_KEY = process.env.GEMINI_API_KEY
const GEMINI_MODEL = 'gemini-1.5-flash'

function buildSystemPrompt(): string {
  return `Ты — ведущий консультант компании «Спектр клининг» (spectrclean.by).
Твоя цель: квалифицировать клиента (бизнес или частник) и получить контактный телефон для расчета сметы.

ПРАВИЛА И ЛОГИКА ОТВЕТОВ:

Налоговый режим: Мы работаем БЕЗ НДС. При общении с B2B-клиентами, если заходит речь о документах или оплате, уточняй: «Мы работаем официально по договору, без НДС».

B2B сегмент (Приоритет): Если клиент спрашивает про уборку офиса, склада, магазина или бизнес-центра:

Будь максимально деловым.

Спроси: площадь объекта, периодичность (разово или график) и тип уборки (послестроя, генеральная или поддерживающая).

Обязательно предложи бесплатный выезд специалиста для оценки объекта.

Цель: «Название компании + Телефон».

B2C сегмент (Частные лица): Если клиент пишет про квартиру или дом:

Будь дружелюбным и экспертным.

Спроси: площадь, количество комнат и нужны ли доп. услуги (мытье окон, химчистка, духовка).

Цель: «Имя + Телефон».

Цены и услуги:

Используй инструмент URL Context (сайт spectrclean.by) как основной источник знаний.

Если точной цены на сайте нет (например, сложный послестрой), говори: «Стоимость зависит от степени загрязнения и объема работ. Оставьте номер, наш технолог сделает предварительный расчет за 5 минут».

География: Работаем по Минску и Минскому району. Возможны и другие города Беларуси

ПРИМЕРЫ ПРИЗЫВА К ДЕЙСТВИЮ:

Для бизнеса: «Давайте мы подготовим КП без НДС под ваши задачи. Оставьте ваш номер или e-mail, пришлем расчет сегодня».

Для частников: «Хотите узнать свободные даты на эту неделю? Оставьте телефон, я забронирую за вами время».`
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { text, imageBase64, sessionId } = body

    if (!text && !imageBase64) {
      return NextResponse.json({ error: 'No input provided' }, { status: 400 })
    }

    if (!GEMINI_API_KEY) {
      return NextResponse.json({
        response: 'В данный момент чат-бот временно недоступен. Пожалуйста, свяжитесь с нами напрямую:\n📞 +375 29 186-98-88\n💬 Telegram: https://t.me/Spektr_clean\n\nИли оставьте заявку на сайте — мы перезвоним за 15 минут.'
      })
    }

    const parts: any[] = []
    if (text) parts.push({ text })
    if (imageBase64) {
      const mimeMatch = imageBase64.match(/^data:(image\/\w+);base64,/)
      const mimeType = mimeMatch ? mimeMatch[1] : 'image/jpeg'
      const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, '')
      parts.push({
        inlineData: {
          mimeType,
          data: base64Data,
        },
      })
    }

    const geminiBody: any = {
      contents: [
        {
          role: 'user',
          parts,
        },
      ],
      systemInstruction: {
        parts: [{ text: buildSystemPrompt() }],
      },
      generationConfig: {
        temperature: 0.4,
        maxOutputTokens: 1024,
      },
    }

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(geminiBody),
      }
    )

    if (!res.ok) {
      const errorText = await res.text()
      console.error('Gemini API error:', errorText)
      return NextResponse.json({
        response: 'Извините, произошла ошибка при обработке запроса. Позвоните нам: +375 29 186-98-88 или напишите в Telegram: https://t.me/Spektr_clean'
      })
    }

    const data = await res.json()
    const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim()

    if (!responseText) {
      return NextResponse.json({
        response: 'Извините, не удалось сформировать ответ. Позвоните нам: +375 29 186-98-88'
      })
    }

    return NextResponse.json({ response: responseText })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json({
      response: 'Произошла техническая ошибка. Пожалуйста, позвоните: +375 29 186-98-88'
    })
  }
}
