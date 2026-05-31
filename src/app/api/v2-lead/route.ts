import { NextResponse } from 'next/server'

export const runtime = 'edge';


export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, phone, segment } = body as { name: string; phone: string; segment: string }

    const token = process.env.TELEGRAM_BOT_TOKEN
    const chatId = process.env.TELEGRAM_CHAT_ID
    const gasUrl = process.env.GAS_WEB_APP_URL

    let telegramOk = false
    let emailOk = false

    /* ── 1. Telegram Bot API (дубль заявки) ────────────────────────────── */
    if (token && chatId) {
      const msg = [
        '<b>📋 Новая заявка — Vision 2026</b>',
        '',
        `👤 <b>Имя:</b> ${name}`,
        `📞 <b>Телефон:</b> ${phone}`,
        `🏢 <b>Тип объекта:</b> ${segment}`,
        `🌍 <b>Источник:</b> spectrclean.by/v2`,
        '',
        '<i>Заявка дублирует Telegram-ссылку, которую клиент уже открыл.</i>',
      ].join('\n')

      try {
        const tg = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: chatId, text: msg, parse_mode: 'HTML' }),
        })
        telegramOk = tg.ok
      } catch (err) {
        console.error('[v2-lead] Telegram error:', err)
      }
    }

    /* ── 2. Google Apps Script → email ──────────────────────────────────── */
    if (gasUrl) {
      try {
        const em = await fetch(gasUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, phone, segment, source: 'spectrclean.by/v2' }),
        })
        emailOk = em.ok
      } catch (err) {
        console.error('[v2-lead] GAS error:', err)
      }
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
