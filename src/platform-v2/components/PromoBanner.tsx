'use client'

import '../styles/PromoBanner.css'
import { X, Sparkles, ArrowUpRight } from 'lucide-react'
import { promotions, promoBannerStorageKey } from '../data/promotions'

// v4: banner content now comes from promotions.ts (single source of truth for
// /promotions) instead of a hardcoded expiry date, so it can never silently
// stop rendering again once a fixed deadline passes.
function discountValue(discount: string): number {
  const n = parseInt(discount.replace(/\D/g, ''), 10)
  return Number.isNaN(n) ? 0 : n
}

// Highlight the deepest current discount from the real promotions list
const featured = promotions.reduce(
  (best, p) => (discountValue(p.discount) > discountValue(best.discount) ? p : best),
  promotions[0],
)

export default function PromoBanner() {
  const dismiss = () => {
    document.documentElement.dataset.promoDismissed = 'true'
    try { localStorage.setItem(promoBannerStorageKey, '1') } catch {}
  }

  const handleCta = () => {
    dismiss()
    if (typeof window !== 'undefined' && (window as any).gtag) {
      ;(window as any).gtag('event', 'promo_banner_cta_click', { promo_id: featured.id })
    }
  }

  if (!featured) return null

  return (
    <div className="v2-pbanner" role="banner" aria-label="Акции и спецпредложения">
      <div className="v2-pbanner__inner">

        <div className="v2-pbanner__left">
          <Sparkles size={14} className="v2-pbanner__spark" aria-hidden="true" />
          <span className="v2-pbanner__text">
            <span className="v2-pbanner__badge">{featured.discount}</span>
            {featured.title}
            <span className="v2-pbanner__sep">·</span>
            <span className="v2-pbanner__deadline">
              {promotions.length > 1 ? 'и другие акции на сайте' : 'для новых клиентов'}
            </span>
          </span>
        </div>

        <div className="v2-pbanner__right">
          <a href="/promotions" className="v2-pbanner__cta" onClick={handleCta}>
            {promotions.length > 1 ? 'Смотреть акции' : 'Получить скидку'}
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <button
            className="v2-pbanner__close"
            onClick={dismiss}
            aria-label="Закрыть баннер"
          >
            <X size={14} />
          </button>
        </div>

      </div>
    </div>
  )
}
