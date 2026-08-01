'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronRight, Info } from 'lucide-react'
import type { ServicePrice } from '@/content/serviceLandings'
import '@/platform-v2/styles/PriceTable.css'

export interface PriceTableProps {
  prices: ServicePrice[]
  audienceSegment?: 'b2c' | 'b2b' | 'mixed'
  minOrderText?: string
  serviceTitle?: string
}

export default function PriceTable({
  prices,
  audienceSegment = 'b2c',
  minOrderText,
  serviceTitle,
}: PriceTableProps) {
  const [activeSegment, setActiveSegment] = useState<'b2c' | 'b2b'>('b2c')

  // Filter prices if audienceSegment is mixed and prices have segment property
  const displayPrices = prices.filter((p) => {
    if (audienceSegment !== 'mixed' || !p.segment) return true
    return p.segment === activeSegment
  })

  // Format unit label
  const formatUnit = (unit: string) => {
    if (!unit) return '-'
    return unit
  }

  // Format price nicely
  const formatPrice = (price: string) => {
    if (!price) return ''
    if (price.toLowerCase().includes('byn') || price.toLowerCase().includes('бесплатно') || price.toLowerCase().includes('коэф')) {
      return price
    }
    return `${price} BYN`
  }

  const currentSegment = audienceSegment === 'mixed' ? activeSegment : audienceSegment
  const segmentParam = currentSegment === 'b2b' ? 'business' : 'home'

  return (
    <div className="v2-pricetable">
      {audienceSegment === 'mixed' && (
        <div className="v2-pricetable-tabs" role="tablist" aria-label="Тип объекта">
          <button
            type="button"
            role="tab"
            aria-selected={activeSegment === 'b2c'}
            className="v2-pricetable-tabs__btn"
            data-active={activeSegment === 'b2c'}
            onClick={() => setActiveSegment('b2c')}
          >
            Для дома (Частным лицам)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeSegment === 'b2b'}
            className="v2-pricetable-tabs__btn"
            data-active={activeSegment === 'b2b'}
            onClick={() => setActiveSegment('b2b')}
          >
            Для бизнеса (Организациям)
          </button>
        </div>
      )}

      <div className="v2-pricetable-container">
        <div className="v2-pricetable-header">
          <span className="v2-pricetable-col">Услуга / Вид работ</span>
          <span className="v2-pricetable-col v2-pricetable-col--unit">Единица</span>
          <span className="v2-pricetable-col v2-pricetable-col--price">Цена</span>
          <span className="v2-pricetable-col v2-pricetable-col--action" />
        </div>

        {displayPrices.map((p, i) => (
          <div className="v2-pricetable-row" key={p.service + i}>
            <div className="v2-pricetable-row__info">
              <span className="v2-pricetable-row__name">{p.service}</span>
              {p.note && <span className="v2-pricetable-row__note">{p.note}</span>}
            </div>
            <span className="v2-pricetable-row__unit">{formatUnit(p.unit)}</span>
            <span className="v2-pricetable-row__price">{formatPrice(p.price)}</span>
            <Link
              href={`/quote?service=${encodeURIComponent(p.service || serviceTitle || '')}&segment=${p.segment === 'b2b' ? 'business' : segmentParam}`}
              className="v2-pricetable-row__cta"
              title={`Рассчитать: ${p.service}`}
            >
              Рассчитать
              <ChevronRight size={14} strokeWidth={2.5} />
            </Link>
          </div>
        ))}
      </div>

      {(minOrderText || currentSegment === 'b2c') && (
        <div className="v2-pricetable-footer-notice">
          <Info size={16} />
          <span>
            {minOrderText || (
              <>
                Минимальная стоимость выезда: <strong>150 BYN</strong> (на химчистку) / <strong>200 BYN</strong> (на уборку). Окончательная цена фиксируется до начала работ.
              </>
            )}
          </span>
        </div>
      )}

      {currentSegment === 'b2b' && !minOrderText && (
        <div className="v2-pricetable-footer-notice">
          <Info size={16} />
          <span>
            Работаем по официальному договору с юрлицами (безналичный расчёт, без НДС). Бесплатный аудит объекта за 24 часа с фиксацией сметы.
          </span>
        </div>
      )}
    </div>
  )
}
