import type { Metadata } from 'next'
import { Suspense } from 'react'
import PromotionsSection from '@/platform-v2/components/PromotionsSection'
import ServiceFaqSection from '@/platform-v2/components/ServiceFaqSection'
import V2Footer from '@/platform-v2/components/V2Footer'
import Reveal from '@/platform-v2/components/Reveal'
import { promotions, promotionsFaq } from '@/platform-v2/data/promotions'
import { generateBreadcrumbSchema } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Скидка на первый заказ на клининг в Минске | Спектр Клининг',
  description:
    'Скидка 10% на первую уборку для новых клиентов в Минске. Генеральная и регулярная уборка квартир и домов со скидкой. Оставьте заявку и получите расчёт.',
  alternates: { canonical: 'https://spectrclean.by/promotions' },
  openGraph: {
    title: 'Скидка на первый заказ | Спектр Клининг',
    description:
      'Скидка 10% на первую уборку квартир и домов в Минске для новых клиентов.',
    type: 'website',
    locale: 'ru_BY',
    siteName: 'Спектр Клининг',
    url: 'https://spectrclean.by/promotions',
    images: [{ url: 'https://spectrclean.by/images/covers/hero-main.webp', width: 1200, height: 630, alt: 'Акции Спектр Клининг' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Скидка на первый заказ | Спектр Клининг',
    description: 'Скидка 10% на первую уборку квартир и домов в Минске.',
    images: ['https://spectrclean.by/images/covers/hero-main.webp'],
  },
}

export default function PromotionsPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
    { name: 'Акции', url: 'https://spectrclean.by/promotions' },
  ])

  const offerListSchema = {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'Акции и спецпредложения — Спектр Клининг',
    itemListElement: promotions.map((p, i) => ({
      '@type': 'Offer',
      position: i + 1,
      name: p.title,
      description: p.description,
      url: `https://spectrclean.by/promotions#promo-${p.id}`,
    })),
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: promotionsFaq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(offerListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="v2-section" style={{ paddingTop: 'calc(76px + clamp(40px, 5vw, 80px))', paddingBottom: 'clamp(32px, 5vw, 56px)' }}>
        <div className="v2-container">
          <p className="v2-eyebrow">Спецпредложение</p>
          <h1 className="v2-display">Скидки и спецпредложения</h1>
          <p className="v2-lede" style={{ maxWidth: 640, marginTop: 16 }}>
            Скидка 10% на первый заказ для новых клиентов. Оставьте заявку, и мы рассчитаем точную стоимость со скидкой.
          </p>
        </div>
      </section>

      <Suspense fallback={null}>
        <PromotionsSection />
      </Suspense>

      <Reveal>
        <ServiceFaqSection faq={promotionsFaq} eyebrow="Частые вопросы" title="Вопросы об акциях" />
      </Reveal>

      <V2Footer />
    </>
  )
}
