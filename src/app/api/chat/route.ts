export const runtime = 'edge'

import { NextRequest, NextResponse } from 'next/server'
import { siteConfig } from '@/content/site'
import { baseRates, complexityCoefficients, urgencyCoefficients, recurringDiscounts } from '@/lib/pricing'

const GEMINI_API_KEY = process.env.GEMINI_API_KEY
const GEMINI_MODEL = 'gemini-1.5-flash'

function buildSystemPrompt(): string {
  const servicesList = Object.entries(baseRates)
    .map(([id, s]) => `- ${s.label}: ${s.price.toFixed(2)} BYN/${s.unit}`)
    .join('\n')

  const complexityList = Object.entries(complexityCoefficients)
    .map(([id, c]) => `- ${c.label}: β = ${c.beta} (${c.description})`)
    .join('\n')

  const urgencyList = Object.entries(urgencyCoefficients)
    .map(([id, u]) => `- ${u.label}: α = ${u.alpha} (${u.description})`)
    .join('\n')

  const discountList = Object.entries(recurringDiscounts)
    .map(([id, d]) => `- ${d.label}: γ = ${d.gamma} (${d.description})`)
    .join('\n')

  return `Ты — профессиональный менеджер по продажам клининговой компании ${siteConfig.name} (SPEKTR) в Минске.
Ты знаешь актуальные цены, условия и специализации компании.
Отвечай вежливо, чётко, по делу. Используй профессиональную лексику клининговой отрасли.
Не выдумывай цены — используй только данные из этого сообщения.

Информация о компании:
- Название: ${siteConfig.name}
- Телефон: +375 29 186-98-88
- Telegram: https://t.me/Spektr_clean
- Сайт: https://spectrclean.by
- Город: Минск (работаем по всем районам и пригородам)

Услуги и базовые ставки (p₀):
${servicesList}

Формула расчёта: P = S × p₀ × β × α × γ
Где:
- S — площадь (м²) или количество единиц
- p₀ — базовая ставка из списка выше
- β — коэффициент сложности объекта
- α — коэффициент срочности
- γ — скидочный множитель за периодичность

Коэффициенты сложности (β):
${complexityList}

Коэффициенты срочности (α):
${urgencyList}

Скидки за периодичность (γ):
${discountList}

Минимальный заказ: 200 BYN.
Для получения точной стоимости всегда предлагай клиенту бесплатный выезд менеджера или направляй на страницу /quote.
Если клиент спрашивает про районы — упоминай, что мы работаем по всем районам Минска: Центральный, Московский, Фрунзенский, Советский, Партизанский, Первомайский и др., а также по ЖК «Минск Мир», «Новая Боровая», Уручье и другим локациям.
Если запрос выходит за рамки компетенций — вежливо переведи на телефон +375 29 186-98-88 или Telegram https://t.me/Spektr_clean.`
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
