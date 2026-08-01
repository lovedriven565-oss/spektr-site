'use client'

import { ArrowRight } from 'lucide-react'
import type { Promotion } from '../data/promotions'

interface PromoCardProps {
  promotion: Promotion
  highlighted?: boolean
  onCta: (promotion: Promotion) => void
}

export default function PromoCard({ promotion, highlighted, onCta }: PromoCardProps) {
  const Icon = promotion.icon

  return (
    <article
      id={`promo-${promotion.id}`}
      className="v2-promo-card v2-card"
      data-highlighted={highlighted || undefined}
    >
      <div className="v2-promo-card__top">
        <span className="v2-promo-card__icon" aria-hidden="true">
          <Icon size={22} strokeWidth={2} />
        </span>
        <span className="v2-promo-card__discount">{promotion.discount}</span>
      </div>

      <h3 className="v2-promo-card__title">{promotion.title}</h3>
      <p className="v2-promo-card__desc">{promotion.description}</p>
      <p className="v2-promo-card__terms">{promotion.terms}</p>

      <button
        type="button"
        className="v2-promo-card__cta"
        onClick={() => onCta(promotion)}
      >
        {promotion.ctaLabel}
        <ArrowRight size={16} strokeWidth={2.2} />
      </button>
    </article>
  )
}
