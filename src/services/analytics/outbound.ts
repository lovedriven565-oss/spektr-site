import type { OutboundClick, Product } from '@/types/marketplace'

// =====================================================================
// Outbound Click Tracker — localStorage MVP
// Tracks partner product clicks for analytics
// Future: sync with backend API / GA / Metrika
// =====================================================================

const STORAGE_KEY = 'spektr_outbound_clicks'
const SESSION_KEY = 'spektr_session_id'

function getSessionId(): string {
  if (typeof window === 'undefined') return 'ssr'
  let id = sessionStorage.getItem(SESSION_KEY)
  if (!id) {
    id = `s_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`
    sessionStorage.setItem(SESSION_KEY, id)
  }
  return id
}

function getClicks(): OutboundClick[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as OutboundClick[]) : []
  } catch {
    return []
  }
}

function saveClicks(clicks: OutboundClick[]): void {
  if (typeof window === 'undefined') return
  const MAX_STORED = 200
  const trimmed = clicks.slice(-MAX_STORED)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed))
}

export function buildPartnerUrl(product: Product): string {
  if (!product.partner?.buyUrl) return '#'

  const url = new URL(product.partner.buyUrl)
  const utm = product.partner.utm || {}

  Object.entries(utm).forEach(([key, value]) => {
    url.searchParams.set(key, value)
  })

  return url.toString()
}

export function trackOutboundClick(product: Product): void {
  if (!product.partner) return

  const finalUrl = buildPartnerUrl(product)

  const click: OutboundClick = {
    productId: product.id,
    partnerName: product.partner.sellerName,
    finalUrl,
    promoCode: product.partner.promoCode,
    timestamp: new Date().toISOString(),
    sessionId: getSessionId(),
  }

  const clicks = getClicks()
  clicks.push(click)
  saveClicks(clicks)

  window.dispatchEvent(new CustomEvent('spektr:outbound:click', { detail: click }))
}

export function getOutboundClicks(): OutboundClick[] {
  return getClicks()
}

export function clearOutboundClicks(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(STORAGE_KEY)
}
