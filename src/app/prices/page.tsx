import type { Metadata } from 'next'
import V2Footer from '@/platform-v2/components/V2Footer'
import { prices, contacts } from '@/content/site'
import PriceCalcTabs from '@/platform-v2/components/PriceCalcTabs'
import { generateBreadcrumbSchema } from '@/lib/seo'
import '@/platform-v2/styles/PricesPage.css'

export const metadata: Metadata = {
  title: 'Цены на клининг в Минске — прайс-лист | Спектр Клининг',
  description: 'Актуальные цены на клининговые услуги в Минске: контрактный клининг от 3.80 BYN/м², генеральная уборка от 6 BYN/м², мойка окон от 3 BYN/м². Фиксируем стоимость в договоре.',
  keywords: ['цены клининг Минск', 'прайс клининг', 'стоимость уборки', 'цена генеральной уборки', 'цена мойки окон', 'клининг цены Беларусь'],
  alternates: { canonical: 'https://spectrclean.by/prices' },
  openGraph: {
    title: 'Цены на клининг в Минске — прайс-лист | Спектр Клининг',
    description: 'Актуальные цены на клининговые услуги в Минске: контрактный клининг от 3.80 BYN/м², генеральная уборка от 6 BYN/м².',
    type: 'website',
    locale: 'ru_BY',
    siteName: 'Спектр Клининг',
    url: 'https://spectrclean.by/prices',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Цены на клининг в Минске — прайс-лист | Спектр Клининг',
    description: 'Актуальные цены на клининговые услуги в Минске. Фиксируем стоимость в договоре.',
  },
}

const CATEGORY_ICONS: Record<string, string> = {
  'B2B Контракт': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/></svg>`,
  'Разовые работы': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  'Специализация': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  'Окна и фасады': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="12" y1="3" x2="12" y2="21"/></svg>`,
  'Полы и мебель': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h3"/><path d="M14 15h8"/><path d="M14 19h8"/><path d="M14 11h8"/></svg>`,
}

function groupByCategory(items: typeof prices.items) {
  const map = new Map<string, typeof prices.items>()
  for (const item of items) {
    if (!map.has(item.category)) map.set(item.category, [])
    map.get(item.category)!.push(item)
  }
  return map
}

export default function PricesPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
    { name: 'Цены', url: 'https://spectrclean.by/prices' },
  ])

  const grouped = groupByCategory(prices.items)

  return (
    <div className="v2-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <section className="v2-prices-hero">
        <div className="v2-container">
          <p className="v2-eyebrow v2-prices-hero__eyebrow">Прайс-лист</p>
          <h1 className="v2-prices-hero__h1">Цены на клининг<br />в Минске</h1>
          <p className="v2-prices-hero__sub">{prices.explanation}</p>
          <div className="v2-prices-notice">
            <span className="v2-prices-notice__icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
            </span>
            <p className="v2-prices-notice__text">
              <strong>Минимальный выезд — от 200 BYN.</strong> Ночные работы и работы на высоте рассчитываются индивидуально.
            </p>
          </div>
        </div>
      </section>

      {/* Price categories */}
      <main className="v2-prices-body">
        <div className="v2-container">
          <div className="v2-prices-categories">
            {Array.from(grouped.entries()).map(([category, items]) => (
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
                  </div>
                  {items.map((item, i) => (
                    <div className="v2-prices-row" key={i}>
                      <div className="v2-prices-row__info">
                        <span className="v2-prices-row__name">{item.service}</span>
                        {item.note && <span className="v2-prices-row__note">{item.note}</span>}
                      </div>
                      <span className="v2-prices-row__unit">{item.unit}</span>
                      <span className="v2-prices-row__price">{item.price}</span>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Bottom note */}
          <div style={{ marginTop: '32px' }}>
            <p className="v2-prices-note">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
              {prices.note}
            </p>
          </div>

          {/* CTA block */}
          <div className="v2-prices-cta">
            <div className="v2-prices-cta__copy">
              <p className="v2-prices-cta__eyebrow">Бесплатный расчёт</p>
              <h2 className="v2-prices-cta__title">Узнайте точную стоимость<br />для вашего объекта</h2>
              <p className="v2-prices-cta__sub">Менеджер перезвонит за 15 минут и зафиксирует цену в договоре</p>
            </div>
            <div className="v2-prices-cta__actions">
              <a href="/quote" className="v2-prices-cta__btn v2-prices-cta__btn--primary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
                </svg>
                Получить расчёт
              </a>
              <a href={`tel:${contacts.phone.replace(/\s|-/g, '')}`} className="v2-prices-cta__btn v2-prices-cta__btn--outline">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.1a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.4h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.16 6.16l1.87-1.87a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                Позвонить
              </a>
            </div>
          </div>
        </div>
      </main>

      <PriceCalcTabs />
      <V2Footer />
    </div>
  )
}
