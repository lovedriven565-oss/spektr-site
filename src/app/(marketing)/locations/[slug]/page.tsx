import '@/platform-v2/styles/ServicePage.css'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { locations, getLocationBySlug, getAllLocationSlugs, type Location } from '@/content/locations'
import { serviceLandings } from '@/content/serviceLandings'
import { blogPosts } from '@/content/blog'
import { getReviews } from '@/content/reviews'
import { generateBreadcrumbSchema, generateFAQSchema, generateOrganizationSchema } from '@/lib/seo'
import Link from 'next/link'
import LeadCTA from '@/platform-v2/components/LeadCTA'
import V2Footer from '@/platform-v2/components/V2Footer'
import Reveal from '@/platform-v2/components/Reveal'
import Testimonials from '@/platform-v2/components/Testimonials'

import { MATRIX_B2C_SLUGS, isMatrixCityService } from '@/lib/localizeService'
interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return getAllLocationSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const location = getLocationBySlug(params.slug)
  if (!location) return {}

  const canonicalUrl = `https://spectrclean.by/locations/${location.slug}`

  return {
    title: location.metaTitle,
    description: location.metaDescription,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: location.metaTitle,
      description: location.metaDescription,
      type: 'website',
      locale: 'ru_BY',
      siteName: 'Спектр Клининг',
      url: canonicalUrl,
      images: [{ url: 'https://spectrclean.by/images/covers/hero-main.webp', width: 1200, height: 630, alt: `Спектр Клининг — ${location.name}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: location.metaTitle,
      description: location.metaDescription,
      images: ['https://spectrclean.by/images/covers/hero-main.webp'],
    },
  }
}

function formatDeltaPrice(priceFrom: string, delta: number): string {
  if (delta === 1) return priceFrom
  const match = /(\d+\.?\d*)/.exec(priceFrom)
  if (!match) return priceFrom
  const value = Math.round(parseFloat(match[1]) * delta * 100) / 100
  return priceFrom.replace(match[1], value.toFixed(2))
}

function buildLocalBusinessSchema(location: Location) {
  const org = generateOrganizationSchema()
  return {
    ...org,
    '@type': 'LocalBusiness',
    '@id': `https://spectrclean.by/locations/${location.slug}#business`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: location.schemaAddress.city,
      addressRegion: location.schemaAddress.district || location.schemaAddress.city,
      addressCountry: location.schemaAddress.country,
      streetAddress: location.schemaAddress.streetAddress,
      postalCode: location.schemaAddress.postalCode,
    },
    areaServed: { '@type': 'City', name: location.name },
    description: location.shortDescription,
  }
}

export default function LocationPage({ params }: Props) {
  const location = getLocationBySlug(params.slug)
  if (!location) notFound()

  const locationReviews = getReviews({ locationSlug: location.slug })
  const aggregateRating =
    locationReviews.length > 0
      ? {
          ratingValue: (
            locationReviews.reduce((sum, r) => sum + r.ratingValue, 0) / locationReviews.length
          ).toFixed(1),
          reviewCount: locationReviews.length,
        }
      : undefined

  const locationTestimonials = locationReviews.map((r) => {
    const [name, ...roleParts] = r.author.split(',')
    return {
      name: name.trim(),
      role: roleParts.length > 0 ? roleParts.join(',').trim() : r.location,
      text: r.reviewBody,
      rating: r.ratingValue,
      date: r.datePublished,
    }
  })

  const localBusinessSchema = buildLocalBusinessSchema(location)
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
    { name: 'Локации', url: 'https://spectrclean.by/locations' },
    { name: location.name, url: `https://spectrclean.by/locations/${location.slug}` },
  ])
  const faqSchema = generateFAQSchema(location.faq)

  const popularServices = serviceLandings.filter((s) =>
    location.popularServices.includes(s.slug)
  )

  const nearbyLocations = locations
    .filter((l) => l.slug !== location.slug)
    .slice(0, 5)

  const cityArticles = (
    location.slug === 'minsk'
      ? blogPosts.filter((p) =>
          ['kak-vybrat-kliningovuyu-kompaniyu-v-minske', 'generalnaya-uborka-kvartiry-minsk', 'uborka-posle-remonta-minsk-2026'].includes(p.slug)
        )
      : blogPosts.filter((p) => p.category === 'Регионы' || p.content.includes(location.name))
  ).slice(0, 3)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      {aggregateRating && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Service',
              '@id': `https://spectrclean.by/locations/${location.slug}#service`,
              serviceType: `Клининговые услуги в ${location.name}`,
              provider: {
                '@type': 'LocalBusiness',
                '@id': `https://spectrclean.by/locations/${location.slug}#business`,
              },
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: aggregateRating.ratingValue,
                reviewCount: aggregateRating.reviewCount,
                bestRating: '5',
                worstRating: '1',
              },
              ...(locationReviews.length > 0 && {
                review: locationReviews.map((r) => ({
                  '@type': 'Review',
                  author: { '@type': 'Person', name: r.author },
                  datePublished: r.datePublished,
                  reviewRating: {
                    '@type': 'Rating',
                    ratingValue: String(r.ratingValue),
                    bestRating: '5',
                    worstRating: '1',
                  },
                  reviewBody: r.reviewBody,
                })),
              }),
            }),
          }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="v2-svc-hero">
        <div className="v2-container v2-svc-hero__inner">
          <div className="v2-svc-hero__copy">
            <h1 className="v2-svc-hero__h1">{location.h1}</h1>
            <p className="v2-svc-hero__lead">{location.shortDescription}</p>
            <p className="v2-svc-hero__meta">
              {location.type === 'city' && location.slug !== 'minsk'
                ? 'Работаем в регионе с коммерческими объектами и крупными B2B-проектами. Разовые бытовые заказы вне Минска не выполняем.'
                : `Работаем в ${location.name_prepositional} и области. Выезд технолога на оценку — бесплатно.`}
            </p>
            {aggregateRating && (
              <div className="v2-svc-hero__rating">
                <span>★ {aggregateRating.ratingValue}</span>
                <small>({aggregateRating.reviewCount} отзывов)</small>
              </div>
            )}
          </div>
        </div>
      </section>

      <Reveal>
        <section className="v2-svc-includes v2-section">
          <div className="v2-container">
            <div className="v2-svc-includes__layout">
              <header className="v2-svc-includes__head">
                <p className="v2-eyebrow">О компании в {location.name_prepositional}</p>
                <h2 className="v2-h2">Клининговые услуги Спектр Клининг в {location.name_prepositional}</h2>
                <p className="v2-svc-includes__desc">{location.fullDescription}</p>
              </header>
              <div className="v2-svc-includes__grid">
                {location.objects.map((obj) => (
                  <div key={obj} className="v2-svc-includes__item">
                    <span>{obj}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="v2-svc-pricing v2-section">
          <div className="v2-container">
            <header className="v2-svc-pricing__head">
              <div>
                <p className="v2-eyebrow">Популярные услуги</p>
                <h2 className="v2-h2">Что заказывают в {location.name_prepositional}</h2>
              </div>
              {location.delta !== 1 && (
                <p className="v2-svc-pricing__note">
                  {location.type === 'city' && location.slug !== 'minsk'
                    ? 'Цены ориентировочные: для регионального B2B-проекта итоговая стоимость зависит от объёма, графика и логистики бригады.'
                    : `Цены пересчитаны для ${location.name_prepositional} с учётом регионального коэффициента. Точную стоимость фиксируем после бесплатного выезда.`}
                </p>
              )}
            </header>
            <div className="v2-svc-pricing__table">
              {popularServices.map((service) => (
                <Link
                  key={service.slug}
                  href={location.slug === 'minsk' ? `/services/${service.slug}` : `/locations/${location.slug}/${service.slug}`}
                  className="v2-svc-pricing__row"
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <div>
                    <p className="v2-svc-pricing__name">{service.title}</p>
                    <p className="v2-svc-pricing__rownote">{formatDeltaPrice(service.priceFrom, location.delta)}</p>
                  </div>
                  <span className="v2-svc-pricing__unit">Подробнее</span>
                  <span className="v2-svc-pricing__price">→</span>
                </Link>
              ))}
            </div>
            {location.slug !== 'minsk' && (
              <div style={{ marginTop: '24px' }}>
                <p className="v2-eyebrow">Все услуги в {location.name_prepositional}</p>
                <ul className="v2-svc-related__list" style={{ columns: 2 }}>
                  {serviceLandings
                    .filter((s) => !location.popularServices.includes(s.slug))
                    .filter((s) =>
                      location.type === 'district' ? MATRIX_B2C_SLUGS.includes(s.slug) : isMatrixCityService(s.slug)
                    )
                    .map((service) => (
                      <li key={service.slug} className="v2-svc-related__item">
                        <Link href={`/locations/${location.slug}/${service.slug}`} className="v2-link">
                          {service.title} в {location.name_prepositional}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="v2-svc-cases v2-section">
          <div className="v2-container">
            <header className="v2-svc-cases__head">
              <p className="v2-eyebrow">География работ</p>
              <h2 className="v2-h2">Обслуживаемые объекты</h2>
            </header>
            <div className="v2-svc-cases__grid">
              {location.objects.map((obj, i) => (
                <div key={`${obj}-${i}`} className="v2-svc-cases__card v2-card">
                  <div className="v2-svc-cases__result">
                    <p className="v2-svc-cases__result-text">{obj}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="v2-section">
          <div className="v2-container">
            <header className="v2-svc-faq__head">
              <p className="v2-eyebrow">FAQ</p>
              <h2 className="v2-h2">Вопросы о клининге в {location.name_prepositional}</h2>
            </header>
            <div className="v2-svc-faq__list">
              {location.faq.map((f, i) => (
                <details key={i} className="v2-svc-faq__item">
                  <summary className="v2-svc-faq__q">{f.q}</summary>
                  <div className="v2-svc-faq__a">{f.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {cityArticles.length > 0 && (
        <Reveal>
          <section className="v2-section">
            <div className="v2-container">
              <header className="v2-svc-faq__head">
                <p className="v2-eyebrow">Полезное</p>
                <h2 className="v2-h2">Статьи о клининге в {location.name_prepositional}</h2>
              </header>
              <div className="v2-svc-pricing__table">
                {cityArticles.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/blog/${p.slug}`}
                    className="v2-svc-pricing__row"
                    style={{ textDecoration: 'none', color: 'inherit' }}
                  >
                    <p className="v2-svc-pricing__name">{p.title}</p>
                    <span className="v2-svc-pricing__unit">{p.readTime}</span>
                    <span className="v2-svc-pricing__price">→</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </Reveal>
      )}

      {nearbyLocations.length > 0 && (
        <Reveal>
          <section className="v2-section">
            <div className="v2-container">
              <header className="v2-svc-faq__head">
                <p className="v2-eyebrow">Другие города</p>
                <h2 className="v2-h2">Клининг в Беларуси</h2>
              </header>
              <div className="v2-svc-pricing__table">
                {nearbyLocations.map((l) => (
                  <Link
                    key={l.slug}
                    href={`/locations/${l.slug}`}
                    className="v2-svc-pricing__row"
                    style={{ textDecoration: 'none', color: 'inherit' }}
                  >
                    <p className="v2-svc-pricing__name">Клининг в {l.name}</p>
                    <span className="v2-svc-pricing__unit">{l.type === 'city' ? 'Город' : 'Район'}</span>
                    <span className="v2-svc-pricing__price">→</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </Reveal>
      )}

      <Reveal>
        <Testimonials testimonials={locationTestimonials.length > 0 ? locationTestimonials : undefined} />
      </Reveal>

      <section>
        <Reveal>
          <LeadCTA />
        </Reveal>
      </section>
      <V2Footer />
    </>
  )
}
