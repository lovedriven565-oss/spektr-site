import { NextResponse } from 'next/server'

export const runtime = 'edge';

const V2_TOKEN = process.env.V2_LEAD_TOKEN // optional secret for GAS/webhook validation

interface LeadUtm {
  source?: string
  medium?: string
  campaign?: string
  referrer?: string
}

interface LeadBody {
  name: string
  phone: string
  segment: string
  service?: string
  source?: string
  promoCode?: string
  website?: string
  elapsedSec?: number
  utm?: LeadUtm
}

function isValid(body: unknown): body is LeadBody {
  const b = body as Record<string, unknown>
  return (
    typeof b?.name === 'string' &&
    b.name.trim().length >= 2 &&
    typeof b?.phone === 'string' &&
    b.phone.replace(/\D/g, '').length >= 9 &&
    typeof b?.segment === 'string' &&
    b.segment.trim().length > 0 &&
    (b?.service === undefined || typeof b.service === 'string') &&
    (b?.promoCode === undefined || typeof b.promoCode === 'string') &&
    (b?.website === undefined || typeof b.website === 'string') &&
    (b?.elapsedSec === undefined || typeof b.elapsedSec === 'number') &&
    (b?.utm === undefined || (typeof b.utm === 'object' && b.utm !== null))
  )
}

export async function GET() {
  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID
  const gasUrl = process.env.GAS_WEB_APP_URL

  // Quick smoke test: validate token format without exposing it
  const tokenValid = !!token && token.includes(':')

  return NextResponse.json({
    ok: true,
    env: {
      telegramToken: tokenValid,
      telegramChatId: !!chatId,
      gasUrl: !!gasUrl,
    },
  })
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

    const { name, phone, segment, service, source = 'spectrclean.by', promoCode, website, elapsedSec, utm } = body

    /* ── Anti-bot: honeypot + time-trap ────────────────────────────── */
    // Bots fill the invisible "website" field or submit faster than a human
    // possibly can (< 2s). We fake success so they don't retry smarter.
    if (typeof website === 'string' && website.trim() !== '') {
      console.log('[v2-lead] Dropped: honeypot filled')
      return NextResponse.json({ ok: true, channels: { telegram: true, email: true } })
    }
    if (typeof elapsedSec === 'number' && elapsedSec > 0 && elapsedSec < 2) {
      console.log('[v2-lead] Dropped: submitted too fast', elapsedSec)
      return NextResponse.json({ ok: true, channels: { telegram: true, email: true } })
    }

    const utmLine = (() => {
      if (!utm || typeof utm !== 'object') return ''
      const parts = [utm.source, utm.medium, utm.campaign].filter((v) => typeof v === 'string' && v)
      if (parts.length === 0 && typeof utm.referrer === 'string' && utm.referrer) {
        try {
          parts.push(new URL(utm.referrer).hostname)
        } catch {}
      }
      return parts.join(' / ')
    })()
    const token = process.env.TELEGRAM_BOT_TOKEN?.trim()
    const chatId = process.env.TELEGRAM_CHAT_ID?.trim()
    let gasUrl = process.env.GAS_WEB_APP_URL?.trim()
    // Remove prefix if present (e.g., "GAS_WEB_APP_URL=https://...")
    if (gasUrl && gasUrl.startsWith('GAS_WEB_APP_URL=')) {
      gasUrl = gasUrl.replace('GAS_WEB_APP_URL=', '').trim()
    }

    console.log('[v2-lead] Request:', { name, phone, segment, source, promoCode, hasToken: !!token, hasChatId: !!chatId, hasGasUrl: !!gasUrl })

    if (!token && !gasUrl) {
      console.error('[v2-lead] No notification channels configured (TELEGRAM_BOT_TOKEN and GAS_WEB_APP_URL missing)')
      return NextResponse.json(
        { ok: false, error: 'Notification channels not configured. Please contact us by phone.' },
        { status: 503 }
      )
    }

    /* ── 1. Telegram Bot API (менеджерам) ─────────────────────────────── */
    const sendTelegram = async (): Promise<{ ok: boolean; detail?: string }> => {
      if (!token || !chatId) {
        console.log('[v2-lead] Telegram skipped: missing env vars')
        return { ok: false, detail: 'Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID' }
      }
      const msg = [
        '<b>📋 Новая заявка — spectrclean.by</b>',
        '',
        `👤 <b>Имя:</b> ${name}`,
        `📞 <b>Телефон:</b> ${phone}`,
        `🏢 <b>Тип объекта:</b> ${segment}`,
        service ? `🧹 <b>Услуга:</b> ${service}` : '',
        `🌍 <b>Источник:</b> ${source}`,
        utmLine ? `📊 <b>UTM:</b> ${utmLine}` : '',
        promoCode ? `🎫 <b>Промокод:</b> ${promoCode}` : '',
        '',
        '<i>Заявка получена через сайт.</i>',
      ].filter(Boolean).join('\n')

      try {
        const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: chatId, text: msg, parse_mode: 'HTML' }),
        })
        const body = await res.json().catch(() => ({ ok: false, description: 'Invalid JSON response' })) as { ok?: boolean; description?: string }
        console.log('[v2-lead] Telegram response:', { status: res.status, ok: body?.ok, description: body?.description })
        return { ok: !!body?.ok, detail: body?.description }
      } catch (err) {
        console.error('[v2-lead] Telegram fetch error:', err)
        return { ok: false, detail: String(err) }
      }
    }

    /* ── 2. Google Apps Script → email (всегда пытаться) ──────────────── */
    const sendEmail = async (): Promise<{ ok: boolean; detail?: string }> => {
      if (!gasUrl) {
        console.log('[v2-lead] GAS skipped: missing GAS_WEB_APP_URL')
        return { ok: false, detail: 'Missing GAS_WEB_APP_URL' }
      }
      try {
        // First attempt: JSON payload (preferred)
        const jsonRes = await fetch(gasUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name,
            phone,
            segment,
            source,
            ...(service ? { service } : {}),
            ...(utmLine ? { utm: utmLine } : {}),
            ...(promoCode ? { promoCode } : {}),
            ...(V2_TOKEN ? { token: V2_TOKEN } : {}),
            timestamp: new Date().toISOString(),
          }),
        })
        const jsonText = await jsonRes.text().catch(() => 'Unreadable response')
        console.log('[v2-lead] GAS response (json):', { status: jsonRes.status, ok: jsonRes.ok, body: jsonText.slice(0, 500) })
        if (jsonRes.ok) return { ok: true, detail: jsonText.slice(0, 500) }

        // Fallback: form-encoded (compat with doPost(e) that reads e.parameter)
        const formPayload: Record<string, string> = {
          name,
          phone,
          segment,
          source,
          timestamp: new Date().toISOString(),
        }
        if (service) formPayload.service = service
        if (V2_TOKEN) formPayload.token = V2_TOKEN
        if (promoCode) formPayload.promoCode = promoCode
        if (utmLine) formPayload.utm = utmLine

        const formRes = await fetch(gasUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(formPayload).toString(),
        })
        const formText = await formRes.text().catch(() => 'Unreadable response')
        console.log('[v2-lead] GAS response (form-fallback):', { status: formRes.status, ok: formRes.ok, body: formText.slice(0, 500) })
        return { ok: formRes.ok, detail: formText.slice(0, 500) }
      } catch (err) {
        console.error('[v2-lead] GAS fetch error:', err)
        return { ok: false, detail: String(err) }
      }
    }

    // Запускаем параллельно и изолируем ошибки
    const [tgResult, emailResult] = await Promise.allSettled([
      sendTelegram(),
      sendEmail(),
    ])

    const tgData = tgResult.status === 'fulfilled' ? tgResult.value : { ok: false, detail: String(tgResult.reason) }
    const emailData = emailResult.status === 'fulfilled' ? emailResult.value : { ok: false, detail: String(emailResult.reason) }

    console.log('[v2-lead] Final:', { telegram: tgData, email: emailData })

    // Если ОБА канала не сработали — это критично
    if (!tgData.ok && !emailData.ok) {
      return NextResponse.json(
        { ok: false, error: 'Both delivery channels failed. Please retry or call us directly.', details: { telegram: tgData, email: emailData } },
        { status: 502 }
      )
    }

    // Один канал сработал — считаем успехом
    return NextResponse.json({
      ok: true,
      channels: { telegram: tgData.ok, email: emailData.ok },
      details: { telegram: tgData.detail, email: emailData.detail },
    })
  } catch (e) {
    const err = e instanceof Error ? e.message : String(e)
    console.error('[v2-lead] Unexpected error:', err)
    return NextResponse.json({ ok: false, error: 'Server error', detail: err }, { status: 500 })
  }
}
