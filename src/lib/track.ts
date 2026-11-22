// Единая точка отправки событий: дублирует gtag('event') в цель
// Яндекс.Метрики (reachGoal), чтобы одни и те же конверсии
// были видны и в GA4, и в отчётах Вебмастера/Метрики.
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return
  const w = window as unknown as {
    ym?: (...args: unknown[]) => void
    gtag?: (...args: unknown[]) => void
  }
  const ymId = process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID
  if (ymId && typeof w.ym === 'function') {
    w.ym(parseInt(ymId, 10), 'reachGoal', name, params)
  }
  if (typeof w.gtag === 'function') {
    w.gtag('event', name, params)
  }
}
