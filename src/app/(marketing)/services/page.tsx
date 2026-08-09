import type { Metadata } from 'next'
import SeoServiceHub from '@/platform-v2/components/SeoServiceHub'
import LeadCTA from '@/platform-v2/components/LeadCTA'
import V2Footer from '@/platform-v2/components/V2Footer'
import Reveal from '@/platform-v2/components/Reveal'
import { generateBreadcrumbSchema, ORGANIZATION_ID } from '@/lib/seo'
import { serviceLandings } from '@/content/serviceLandings'
import { testimonials } from '@/content/site'

export const metadata: Metadata = {
  title: 'Услуги клининга в Минске — полный список | Спектр Клининг',
  description: 'Все услуги клининга в одном месте: регулярная уборка по договору, генеральная уборка, уборка после ремонта, мойка окон, химчистка мебели и ковров, клининг складов и магазинов.',
  alternates: { canonical: 'https://spectrclean.by/services' },
  openGraph: {
    title: 'Услуги клининга в Минске — полный список | Спектр Клининг',
    description: 'Все услуги клининга в одном месте: регулярная уборка по договору, генеральная уборка, уборка после ремонта, мойка окон, химчистка мебели и ковров, клининг складов и магазинов.',
    type: 'website',
    locale: 'ru_BY',
    siteName: 'Спектр Клининг',
    url: 'https://spectrclean.by/services',
    images: [{ url: 'https://spectrclean.by/images/covers/hero-main.webp', width: 1200, height: 630, alt: 'Услуги клининга Спектр' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Услуги клининга в Минске — полный список | Спектр Клининг',
    description: 'Все услуги клининга в одном месте: регулярная уборка, генеральная уборка, мойка окон, химчистка и более.',
    images: ['https://spectrclean.by/images/covers/hero-main.webp'],
  },
}

export default function ServicesPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
    { name: 'Услуги', url: 'https://spectrclean.by/services' },
  ])

  const avgRating = (testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length).toFixed(1)

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Услуги клининга в Минске — Спектр Клининг',
    itemListElement: serviceLandings.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: s.title,
      url: `https://spectrclean.by/services/${s.slug}`,
    })),
  }

  const servicesAggregateRating = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://spectrclean.by/services#service',
    serviceType: 'Клининговые услуги',
    provider: { '@type': 'LocalBusiness', '@id': ORGANIZATION_ID },
    areaServed: { '@type': 'City', name: 'Минск' },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: avgRating,
      reviewCount: testimonials.length,
      bestRating: '5',
      worstRating: '1',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesAggregateRating) }}
      />
      <section className="v2-section" style={{ paddingTop: 'calc(76px + clamp(40px, 5vw, 80px))' }}>
        <div className="v2-container">
          <p className="v2-eyebrow">Услуги</p>
          <h1 className="v2-display">Клининговые услуги в Минске</h1>
          <p className="v2-lede" style={{ maxWidth: 640, marginTop: 16 }}>
            Полный спектр клининговых работ для бизнеса и частных клиентов.
            Фиксируем цену до старта, работаем по договору, сдаём объект по чек-листу с фото-отчётом.
          </p>
        </div>
      </section>
      <SeoServiceHub />
      <section id="cta">
        <Reveal>
          <LeadCTA />
        </Reveal>
      </section>
      <V2Footer />
    </>
  )
}
