import { NextResponse } from 'next/server'

export const runtime = 'edge';

const V2_TOKEN = process.env.V2_LEAD_TOKEN // optional secret for GAS/webhook validation

interface LeadBody {
  name: string
  phone: string
  segment: string
  source?: string
}

function isValid(body: unknown): body is LeadBody {
  const b = body as Record<string, unknown>
  return (
    typeof b?.name === 'string' &&
    b.name.trim().length >= 2 &&
    typeof b?.phone === 'string' &&
    b.phone.replace(/\D/g, '').length >= 9 &&
    typeof b?.segment === 'string' &&
    b.segment.trim().length > 0
  )
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    if (!isValid(body)) {
      return NextResponse.json(
        { ok: false, error: 'Invalid data. Name >= 2 chars, phone >= 9 digits, segment required.' },
        { status: 400 }
      )
    }

    const { name, phone, segment, source = 'spectrclean.by' } = body
    const token = process.env.TELEGRAM_BOT_TOKEN
    const chatId = process.env.TELEGRAM_CHAT_ID
    const gasUrl = process.env.GAS_WEB_APP_URL

    /* ── 1. Telegram Bot API (менеджерам) ─────────────────────────────── */
    const sendTelegram = async (): Promise<boolean> => {
      if (!token || !chatId) return false
      const msg = [
        '<b>📋 Новая заявка — Vision 2026</b>',
        '',
        `👤 <b>Имя:</b> ${name}`,
        `📞 <b>Телефон:</b> ${phone}`,
        `🏢 <b>Тип объекта:</b> ${segment}`,
        `🌍 <b>Источник:</b> ${source}`,
        '',
        '<i>Заявка получена через сайт.</i>',
      ].join('\n')

      const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text: msg, parse_mode: 'HTML' }),
      })
      return res.ok
    }

    /* ── 2. Google Apps Script → email (всегда пытаться) ──────────────── */
    const sendEmail = async (): Promise<boolean> => {
      if (!gasUrl) return false
      const res = await fetch(gasUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          segment,
          source,
          token: V2_TOKEN,
          timestamp: new Date().toISOString(),
        }),
      })
      return res.ok
    }

    // Запускаем параллельно и изолируем ошибки: email ВСЕГДА пытаемся отправить
    const [tgResult, emailResult] = await Promise.allSettled([
      sendTelegram(),
      sendEmail(),
    ])

    const telegramOk = tgResult.status === 'fulfilled' && tgResult.value
    const emailOk = emailResult.status === 'fulfilled' && emailResult.value

    // Если email не ушёл — это критично, возвращаем ошибку
    if (!emailOk && gasUrl) {
      console.error('[v2-lead] Email (GAS) failed', emailResult)
      return NextResponse.json(
        { ok: false, error: 'Email delivery failed. Please retry.' },
        { status: 502 }
      )
    }

    return NextResponse.json({
      ok: true,
      channels: { telegram: telegramOk, email: emailOk },
    })
  } catch (e) {
    console.error('[v2-lead] Unexpected error:', e)
    return NextResponse.json({ ok: false, error: 'Server error' }, { status: 500 })
  }
}
