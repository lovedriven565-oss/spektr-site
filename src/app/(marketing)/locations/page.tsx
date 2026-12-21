import '@/platform-v2/styles/ServicePage.css'
import type { Metadata } from 'next'
import { locations, getAllLocationSlugs } from '@/content/locations'
import Link from 'next/link'
import V2Footer from '@/platform-v2/components/V2Footer'
import LeadCTA from '@/platform-v2/components/LeadCTA'
import Reveal from '@/platform-v2/components/Reveal'
import { generateBreadcrumbSchema } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Клининговые услуги по городам Беларуси — Спектр Клининг',
  description: 'Профессиональный клининг в Минске и Минской области. В регионах Беларуси работаем с коммерческими объектами и крупными B2B-проектами.',
  alternates: { canonical: 'https://spectrclean.by/locations' },
  openGraph: {
    title: 'Клининговые услуги по городам Беларуси — Спектр Клининг',
    description: 'Профессиональный клининг в Минске и Минской области. В регионах Беларуси работаем с коммерческими объектами и крупными B2B-проектами.',
    type: 'website',
    locale: 'ru_BY',
    siteName: 'Спектр Клининг',
    url: 'https://spectrclean.by/locations',
    images: [{ url: 'https://spectrclean.by/images/covers/hero-main.webp', width: 1200, height: 630, alt: 'Спектр Клининг — города Беларуси' }],
  },
}

export default function LocationsIndex() {
  const cities = locations.filter((l) => l.type === 'city')
  const districts = locations.filter((l) => l.type === 'district')

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
    { name: 'Локации', url: 'https://spectrclean.by/locations' },
  ])

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Клининговые услуги по городам Беларуси — Спектр Клининг',
    itemListElement: locations.map((l, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `Клининг в ${l.name}`,
      url: `https://spectrclean.by/locations/${l.slug}`,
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <section className="v2-svc-hero">
        <div className="v2-container v2-svc-hero__inner">
          <div className="v2-svc-hero__copy">
            <h1 className="v2-svc-hero__h1">Клининговые услуги по городам Беларуси</h1>
            <p className="v2-svc-hero__lead">
              Спектр Клининг работает в Минске и Минской области. В других регионах Беларуси принимаем коммерческие объекты и крупные B2B-проекты. Выбирайте ваш город и узнайте условия.
            </p>
          </div>
        </div>
      </section>

      <Reveal>
        <section className="v2-section">
          <div className="v2-container">
            <header className="v2-svc-faq__head">
              <p className="v2-eyebrow">Города</p>
              <h2 className="v2-h2">Клининг в городах</h2>
            </header>
            <div className="v2-svc-pricing__table">
              {cities.map((l) => (
                <Link
                  key={l.slug}
                  href={`/locations/${l.slug}`}
                  className="v2-svc-pricing__row"
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <p className="v2-svc-pricing__name">{l.name}</p>
                  <span className="v2-svc-pricing__unit">{l.popularServices.length} услуг</span>
                  <span className="v2-svc-pricing__price">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {districts.length > 0 && (
        <Reveal>
          <section className="v2-section">
            <div className="v2-container">
              <header className="v2-svc-faq__head">
                <p className="v2-eyebrow">Районы и поселки</p>
                <h2 className="v2-h2">Обслуживаемые районы</h2>
              </header>
              <div className="v2-svc-pricing__table">
                {districts.map((l) => (
                  <Link
                    key={l.slug}
                    href={`/locations/${l.slug}`}
                    className="v2-svc-pricing__row"
                    style={{ textDecoration: 'none', color: 'inherit' }}
                  >
                    <p className="v2-svc-pricing__name">{l.name}</p>
                    <span className="v2-svc-pricing__unit">{l.type === 'district' ? 'Район' : 'Поселок'}</span>
                    <span className="v2-svc-pricing__price">→</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </Reveal>
      )}

      <Reveal>
        <LeadCTA source="locations-index" />
      </Reveal>
      <V2Footer />
    </>
  )
}
