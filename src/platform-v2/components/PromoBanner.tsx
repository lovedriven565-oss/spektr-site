'use client'

import '../styles/PromoBanner.css'
import { useState, useEffect, useCallback } from 'react'
import { X, Sparkles, ArrowUpRight } from 'lucide-react'
import { promotions } from '../data/promotions'

// v4: banner content now comes from promotions.ts (single source of truth for
// /promotions) instead of a hardcoded expiry date, so it can never silently
// stop rendering again once a fixed deadline passes.
const STORAGE_KEY = 'promo_banner_v4'
const BANNER_H = 44

function discountValue(discount: string): number {
  const n = parseInt(discount.replace(/\D/g, ''), 10)
  return Number.isNaN(n) ? 0 : n
}

// Highlight the deepest current discount from the real promotions list
const featured = promotions.reduce(
  (best, p) => (discountValue(p.discount) > discountValue(best.discount) ? p : best),
  promotions[0],
)

function setBannerHeight(px: number) {
  document.documentElement.style.setProperty('--v2-banner-h', `${px}px`)
}

export default function PromoBanner() {
  const [visible, setVisible] = useState(false)

  const dismiss = useCallback(() => {
    setVisible(false)
    setBannerHeight(0)
    try { localStorage.setItem(STORAGE_KEY, '1') } catch {}
  }, [])

  useEffect(() => {
    if (!featured) return
    try { if (localStorage.getItem(STORAGE_KEY)) return } catch {}
    setVisible(true)
    setBannerHeight(BANNER_H)
  }, [])

  const handleCta = () => {
    dismiss()
    if (typeof window !== 'undefined' && (window as any).gtag) {
      ;(window as any).gtag('event', 'promo_banner_cta_click', { promo_id: featured.id })
    }
  }

  if (!visible || !featured) return null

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
