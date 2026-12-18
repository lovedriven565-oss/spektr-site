'use client'

import '@/platform-v2/styles/PricesPage.css'
import { useState, useMemo } from 'react'
import Link from 'next/link'
import { prices } from '@/content/site'
import { ChevronRight } from 'lucide-react'

type Audience = 'b2c' | 'b2b'

const CATEGORY_ICONS: Record<string, string> = {
  'B2B Контракт': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/></svg>`,
  'Разовые работы': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  'Специализация': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  'Окна и фасады': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="12" y1="3" x2="12" y2="21"/></svg>`,
  'Полы и мебель': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h3"/><path d="M14 15h8"/><path d="M14 19h8"/><path d="M14 11h8"/></svg>`,
  'Дополнительные услуги': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M2 12h20"/></svg>`,
}

const CATEGORY_AUDIENCE: Record<string, Audience> = {
  'B2B Контракт': 'b2b',
  'Специализация': 'b2b',
  'Разовые работы': 'b2c',
  'Окна и фасады': 'b2c',
  'Полы и мебель': 'b2c',
  'Дополнительные услуги': 'b2c',
}

const MIN_ORDER_BY_CATEGORY: Record<string, number> = {
  'Разовые работы': 200,
  'Окна и фасады': 150,
  'Полы и мебель': 150,
  'Дополнительные услуги': 150,
  'Специализация': 200,
}

const TABS: { id: Audience; label: string }[] = [
  { id: 'b2c', label: 'Для дома' },
  { id: 'b2b', label: 'Для бизнеса' },
]

function groupByCategory(items: typeof prices.items) {
  const map = new Map<string, typeof prices.items>()
  for (const item of items) {
    if (!map.has(item.category)) map.set(item.category, [])
    map.get(item.category)!.push(item)
  }
  return map
}

export default function PricesView() {
  const [active, setActive] = useState<Audience>('b2c')

  const filteredItems = useMemo(
    () => prices.items.filter((item) => CATEGORY_AUDIENCE[item.category] === active),
    [active]
  )
  const grouped = useMemo(() => groupByCategory(filteredItems), [filteredItems])
  const categories = Array.from(grouped.entries())

  return (
    <div className="v2-prices-segmented">
      <div className="v2-prices-tabs" role="tablist" aria-label="Сегмент ценообразования">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            className="v2-prices-tabs__btn"
            data-active={active === tab.id}
            onClick={() => setActive(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="v2-prices-categories">
        {categories.map(([category, items]) => (
          <section key={category}>
            <div className="v2-prices-cat__head">
              <span
                className="v2-prices-cat__icon"
                dangerouslySetInnerHTML={{ __html: CATEGORY_ICONS[category] ?? CATEGORY_ICONS['Разовые работы'] }}
              />
              <h2 className="v2-prices-cat__title">{category}</h2>
            </div>

            <div className="v2-prices-list">
              <div className="v2-prices-list__header">
                <span className="v2-prices-list__col">Услуга</span>
                <span className="v2-prices-list__col v2-prices-list__col--unit">Единица</span>
                <span className="v2-prices-list__col v2-prices-list__col--price">Цена, BYN</span>
                <span className="v2-prices-list__col v2-prices-list__col--action" />
              </div>
              {items.map((item, i) => (
                <div className="v2-prices-row" key={i}>
                  <div className="v2-prices-row__info">
                    <Link href={item.serviceSlug} className="v2-prices-row__name">
                      {item.service}
                    </Link>
                    {item.note && <span className="v2-prices-row__note">{item.note}</span>}
                    {MIN_ORDER_BY_CATEGORY[category] ? (
                      <span className="v2-prices-row__minorder">Мин. выезд: от {MIN_ORDER_BY_CATEGORY[category]} BYN</span>
                    ) : null}
                  </div>
                  <span className="v2-prices-row__unit">{item.unit}</span>
                  <span className="v2-prices-row__price">{item.price}</span>
                  <Link
                    href={`/quote?service=${encodeURIComponent(item.service)}&segment=${active === 'b2c' ? 'home' : 'business'}`}
                    className="v2-prices-row__cta"
                    title={`Рассчитать стоимость: ${item.service}`}
                  >
                    Рассчитать
                    <ChevronRight size={14} strokeWidth={2.5} />
                  </Link>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
