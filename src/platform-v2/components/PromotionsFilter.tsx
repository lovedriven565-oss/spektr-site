'use client'

import '../styles/Promotions.css'
import { promoTags, type PromoTag } from '../data/promotions'

interface PromotionsFilterProps {
  active: 'all' | PromoTag
  onChange: (tag: 'all' | PromoTag) => void
}

export default function PromotionsFilter({ active, onChange }: PromotionsFilterProps) {
  return (
    <div className="v2-promo-filter" role="tablist" aria-label="Фильтр акций по категории">
      {promoTags.map((t) => (
        <button
          key={t.id}
          type="button"
          role="tab"
          aria-selected={active === t.id}
          data-active={active === t.id}
          className="v2-promo-filter__btn"
          onClick={() => onChange(t.id)}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}
