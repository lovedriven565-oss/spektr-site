'use client'

import Image from 'next/image'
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
      <div className="v2-promo-card__media">
        <Image
          src={promotion.imageUrl}
          alt={promotion.imageAlt}
          fill
          sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
          className="v2-promo-card__img"
        />
        <span className="v2-promo-card__discount" aria-label={`Скидка: ${promotion.discount}`}>
          {promotion.discount}
        </span>
      </div>

      <div className="v2-promo-card__body">
        <div className="v2-promo-card__top">
          <span className="v2-promo-card__icon" aria-hidden="true">
            <Icon size={20} strokeWidth={2} />
          </span>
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
      </div>
    </article>
  )
}
