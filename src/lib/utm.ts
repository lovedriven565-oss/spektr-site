// First-touch UTM attribution: captured once on landing, attached to every lead.
const STORAGE_KEY = 'v2_utm'

export interface UtmData {
  source?: string
  medium?: string
  campaign?: string
  content?: string
  term?: string
  referrer?: string
  landingPage?: string
  capturedAt?: string
}

export function captureUtm(): void {
  if (typeof window === 'undefined') return
  try {
    if (sessionStorage.getItem(STORAGE_KEY)) return
    const p = new URLSearchParams(window.location.search)
    const data: UtmData = {}
    for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) {
      const v = p.get(key)
      if (v) {
        const short = key.replace('utm_', '') as 'source' | 'medium' | 'campaign' | 'content' | 'term'
        data[short] = v.slice(0, 120)
      }
    }
    if (document.referrer && !document.referrer.includes(window.location.hostname)) {
      data.referrer = document.referrer.slice(0, 200)
    }
    data.landingPage = window.location.pathname.slice(0, 120)
    data.capturedAt = new Date().toISOString()
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {}
}

export function getUtm(): UtmData | undefined {
  if (typeof window === 'undefined') return undefined
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as UtmData) : undefined
  } catch {
    return undefined
  }
}

// Compact one-liner for the Telegram notification, e.g. "google / cpc / osen_okna"
export function utmSummary(u?: UtmData): string | undefined {
  if (!u) return undefined
  const parts = [u.source, u.medium, u.campaign].filter(Boolean)
  if (u.referrer && parts.length === 0) {
    try {
      parts.push(new URL(u.referrer).hostname)
    } catch {}
  }
  return parts.length > 0 ? parts.join(' / ') : undefined
}
