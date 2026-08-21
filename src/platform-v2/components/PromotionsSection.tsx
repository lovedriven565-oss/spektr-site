'use client'

import '../styles/Promotions.css'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import PromoQuiz from './PromoQuiz'
import PromotionsFilter from './PromotionsFilter'
import PromoCard from './PromoCard'
import LeadCTA from './LeadCTA'
import { promotions, promoTags, type PromoTag, type Promotion } from '../data/promotions'

function isPromoTag(value: string | null): value is PromoTag {
  return value === 'apartments' || value === 'renovation' || value === 'addons'
}

export default function PromotionsSection() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const tagParam = searchParams.get('tag')

  const [activeTag, setActiveTag] = useState<'all' | PromoTag>(
    isPromoTag(tagParam) ? tagParam : 'all',
  )
  const [prefill, setPrefill] = useState<Promotion | null>(null)
  const [highlightId, setHighlightId] = useState<string | null>(null)

  const filtered = useMemo(
    () => (activeTag === 'all' ? promotions : promotions.filter((p) => p.tag === activeTag)),
    [activeTag],
  )

  const changeTag = useCallback(
    (tag: 'all' | PromoTag) => {
      setActiveTag(tag)
      const params = new URLSearchParams(searchParams.toString())
      if (tag === 'all') params.delete('tag')
      else params.set('tag', tag)
      const qs = params.toString()
      router.replace(qs ? `/promotions?${qs}` : '/promotions', { scroll: false })

      if (typeof window !== 'undefined' && (window as any).gtag) {
        ;(window as any).gtag('event', 'promo_filter_click', { tag })
      }
    },
    [router, searchParams],
  )

  const handleQuizResult = useCallback(
    (promotion: Promotion) => {
      setActiveTag(promotion.tag)
      setPrefill(promotion)
      setHighlightId(promotion.id)
    },
    [],
  )

  useEffect(() => {
    if (!highlightId) return
    const el = document.getElementById(`promo-${highlightId}`)
    if (el) {
      const timeout = setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60)
      const clear = setTimeout(() => setHighlightId(null), 2600)
      return () => { clearTimeout(timeout); clearTimeout(clear) }
    }
  }, [highlightId])

  const handleCardCta = useCallback((promotion: Promotion) => {
    setPrefill(promotion)
    if (typeof window !== 'undefined' && (window as any).gtag) {
      ;(window as any).gtag('event', 'promo_card_cta_click', { promo_id: promotion.id })
    }
    const el = document.getElementById('cta')
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
  }, [])

  const defaultPrefill = promotions[0] ? `${promotions[0].title} (${promotions[0].discount})` : undefined

  return (
    <>
      {promotions.length > 1 && (
        <section className="v2-promo-quiz-section v2-section" aria-label="Подбор акции">
          <div className="v2-container">
            <PromoQuiz onResult={handleQuizResult} />
          </div>
        </section>
      )}

      <section className="v2-promo-grid-section v2-section" aria-label="Список акций">
        <div className="v2-container">
          {promotions.length > 1 && promoTags.length > 2 && (
            <PromotionsFilter active={activeTag} onChange={changeTag} />
          )}

          <div className="v2-promo-grid">
            {filtered.map((p) => (
              <PromoCard
                key={p.id}
                promotion={p}
                highlighted={highlightId === p.id}
                onCta={handleCardCta}
              />
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="v2-promo-empty">В этой категории пока нет активных акций.</p>
          )}
        </div>
      </section>

      <section id="cta">
        <LeadCTA
          source="promotions"
          prefillService={prefill ? `${prefill.title} (${prefill.discount})` : defaultPrefill}
        />
      </section>
    </>
  )
}
