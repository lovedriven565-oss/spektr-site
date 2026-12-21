import '@/platform-v2/styles/ServicePage.css'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { serviceLandings } from '@/content/serviceLandings'
import { getReviews } from '@/content/reviews'
import { locations, getLocationBySlug } from '@/content/locations'
import { serviceRelatedContent } from '@/content/relatedContent'
import { generateServiceSchema, generateBreadcrumbSchema, generateFAQSchema } from '@/lib/seo'
import { localizeService, matrixCities, matrixDistricts, MATRIX_B2C_SLUGS, isMatrixCityService } from '@/lib/localizeService'
import ServiceHero from '@/platform-v2/components/ServiceHero'
import ServiceBody from '@/platform-v2/components/ServiceBody'
import ServiceFaqSection from '@/platform-v2/components/ServiceFaqSection'
import Testimonials from '@/platform-v2/components/Testimonials'
import LeadCTA from '@/platform-v2/components/LeadCTA'
import V2Footer from '@/platform-v2/components/V2Footer'
import Reveal from '@/platform-v2/components/Reveal'
import PriceCalculator from '@/platform-v2/components/PriceCalculator'
import B2BPriceCalculator from '@/platform-v2/components/B2BPriceCalculator'
import ServiceStickyBar from '@/platform-v2/components/ServiceStickyBar'

type B2CSvc = 'general' | 'renovation' | 'windows' | 'furniture' | 'carpet'

const MATRIX_B2B_CALC: Record<string, string> = {
  'uborka-ofisov-na-kontrakte': 'contract',
  'uborka-posle-stroitelstva': 'post-construction',
  'mehanizirovannaya-uborka-polov': 'floors',
  'uborka-parkingov': 'parking',
  'uborka-skladov': 'warehouse',
  'moyka-magazinov': 'shops',
  'promyshlennyj-klining': 'industrial',
}

const SLUG_CALC: Record<string, { type: 'b2c'; svc: B2CSvc } | { type: 'b2b'; svc: string }> = {
  'generalnaya-uborka':          { type: 'b2c', svc: 'general' },
  'uborka-posle-stroitelstva':   { type: 'b2c', svc: 'renovation' },
  'myte-okon-i-vitrin':          { type: 'b2c', svc: 'windows' },
  'himchistka-mebeli':           { type: 'b2c', svc: 'furniture' },
  'himchistka-kovrov':           { type: 'b2c', svc: 'carpet' },
  'uborka-kvartir':              { type: 'b2c', svc: 'general' },
  'himchistka-divanov':          { type: 'b2c', svc: 'furniture' },
  'himchistka-matrasov':         { type: 'b2c', svc: 'furniture' },
  'uborka-kottedzhej':           { type: 'b2c', svc: 'general' },
  'uborka-ofisov-na-kontrakte':  { type: 'b2b', svc: 'contract' },
  'uborka-skladov':              { type: 'b2b', svc: 'warehouse' },
  'moyka-magazinov':             { type: 'b2b', svc: 'shops' },
  'uborka-parkingov':            { type: 'b2b', svc: 'parking' },
  'mehanizirovannaya-uborka-polov': { type: 'b2b', svc: 'floors' },
  'promyshlennyj-klining':       { type: 'b2b', svc: 'industrial' },
  'chistka-basseinov':           { type: 'b2b', svc: 'pool' },
}

interface Props {
  params: { slug: string; service: string }
}

const cities = matrixCities(locations)
const districts = matrixDistricts(locations)

// Матрица: региональные города × только крупные B2B-услуги +
// точечные локации Минска × B2C. Узкие бытовые комбинации не создаём —
// они почти дублируют базовые лендинги и размывают качество сайта.
export function generateStaticParams() {
  const cityParams = cities.flatMap((location) =>
    serviceLandings
      .filter((s) => isMatrixCityService(s.slug))
      .map((s) => ({ slug: location.slug, service: s.slug })),
  )
  const districtParams = districts.flatMap((location) =>
    serviceLandings
      .filter((s) => MATRIX_B2C_SLUGS.includes(s.slug))
      .map((s) => ({ slug: location.slug, service: s.slug })),
  )
  return [...cityParams, ...districtParams]
}

function getMatrixEntry(params: Props['params']) {
  const location = getLocationBySlug(params.slug)
  const base = serviceLandings.find((s) => s.slug === params.service)
  if (!location || !base) return null
  const isCityMatrix = cities.some((c) => c.slug === location.slug) && isMatrixCityService(base.slug)
  const isDistrictMatrix =
    districts.some((d) => d.slug === location.slug) && MATRIX_B2C_SLUGS.includes(base.slug)
  if (!isCityMatrix && !isDistrictMatrix) return null
  return { location, service: localizeService(base, location), base }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = getMatrixEntry(params)
  if (!entry) return {}
  const { service, location } = entry

  const canonicalUrl = `https://spectrclean.by/locations/${location.slug}/${service.slug}`
  const alreadyGeo = service.title.includes(location.name) || service.title.includes(location.name_prepositional)
  const geoSuffix = alreadyGeo ? '' : ` в ${location.name_prepositional}`
  const businessSuffix = location.type === 'city' ? ' для бизнеса' : ''
  const pageTitle = `${service.title}${geoSuffix}${businessSuffix} — ${service.priceFrom} | Спектр Клининг`
  const pageDescription = location.type === 'city'
    ? `${service.metaDescription} Формат работы в регионе: коммерческие объекты и крупные проекты.`
    : service.metaDescription

  const DEFAULT_OG_IMAGE = 'https://spectrclean.by/images/covers/hero-main.webp'
  const images: { url: string; alt: string }[] =
    service.gallery && service.gallery.length > 0
      ? service.gallery.map((image) => ({ url: `https://spectrclean.by${image.src}`, alt: image.alt }))
      : service.beforeAfter && service.beforeAfter.length > 0
        ? service.beforeAfter.map((pair) => ({ url: `https://spectrclean.by${pair.after}`, alt: pair.alt }))
        : [{ url: DEFAULT_OG_IMAGE, alt: service.title }]

  return {
    title: pageTitle,
    description: pageDescription,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      type: 'website',
      locale: 'ru_BY',
      siteName: 'Спектр Клининг',
      url: canonicalUrl,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDescription,
      images: images.map((img) => img.url),
    },
  }
}

export default function LocationServicePage({ params }: Props) {
  const entry = getMatrixEntry(params)
  if (!entry) notFound()
  const { service, location, base } = entry

  const serviceReviews = getReviews({ serviceSlug: base.slug })
  const serviceTestimonials = serviceReviews.map((r) => {
    const [name, ...roleParts] = r.author.split(',')
    return {
      name: name.trim(),
      role: roleParts.length > 0 ? roleParts.join(',').trim() : r.location,
      text: r.reviewBody,
      rating: r.ratingValue,
      date: r.datePublished,
    }
  })
  const aggregateRating =
    serviceReviews.length > 0
      ? {
          ratingValue: (
            serviceReviews.reduce((sum, r) => sum + r.ratingValue, 0) / serviceReviews.length
          ).toFixed(1),
          reviewCount: serviceReviews.length,
        }
      : undefined

  const canonicalUrl = `https://spectrclean.by/locations/${location.slug}/${base.slug}`

  const serviceSchema = generateServiceSchema(
    service,
    { name: location.name },
    aggregateRating,
    serviceReviews.map((r) => ({
      author: r.author,
      datePublished: r.datePublished,
      ratingValue: r.ratingValue,
      reviewBody: r.reviewBody,
    })),
  ) as Record<string, unknown>
  serviceSchema['@id'] = `${canonicalUrl}#service`
  serviceSchema.url = canonicalUrl

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
    { name: 'Локации', url: 'https://spectrclean.by/locations' },
    { name: location.name, url: `https://spectrclean.by/locations/${location.slug}` },
    { name: service.title, url: canonicalUrl },
  ])
  const faqSchema = generateFAQSchema(service.faq)

  const related = serviceRelatedContent[base.slug]
  const relatedServicesAll = related
    ? serviceLandings.filter((s) => related.relatedServiceSlugs.includes(s.slug))
    : []
  // On district matrix pages only B2C siblings exist — filter out B2B links
  const relatedServices = relatedServicesAll.filter((s) =>
    location.type === 'district' ? MATRIX_B2C_SLUGS.includes(s.slug) : isMatrixCityService(s.slug)
  )
  const siblings = (location.type === 'district' ? districts : cities).filter((c) => c.slug !== location.slug)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <ServiceStickyBar title={service.title} priceFrom={service.priceFrom} />
      <ServiceHero service={service} rating={aggregateRating} />

      <section className="v2-section">
        <div className="v2-container">
          <p className="v2-eyebrow">Работаем в {location.name_prepositional}</p>
          <p style={{ maxWidth: '720px', margin: 0 }}>
            {location.shortDescription} {service.offer}
          </p>
          {location.type === 'city' && (
            <p style={{ maxWidth: '720px', marginTop: '12px', fontWeight: 600 }}>
              В регионах работаем только с коммерческими объектами и крупными B2B-проектами;
              разовые бытовые уборки вне Минска не выполняем.
            </p>
          )}
          {location.objects.length > 0 && (
            <p style={{ maxWidth: '720px', marginTop: '12px' }}>
              Объекты в {location.name_prepositional}: {location.objects.join(', ').toLowerCase()}.
              {location.type === 'city'
                ? 'Выезд технолога и логистику бригады для коммерческого объекта согласуем после заявки.'
                : 'Выезд менеджера на бесплатную оценку — в течение 24 часов после заявки.'}
            </p>
          )}
        </div>
      </section>

      <ServiceBody service={service} />

      {(SLUG_CALC[base.slug] || MATRIX_B2B_CALC[base.slug]) && (
        <Reveal>
          {location.type === 'city' && MATRIX_B2B_CALC[base.slug]
            ? <B2BPriceCalculator defaultService={MATRIX_B2B_CALC[base.slug]} defaultLocation={location.slug} />
            : SLUG_CALC[base.slug]?.type === 'b2c'
              ? <PriceCalculator defaultService={(SLUG_CALC[base.slug] as { type: 'b2c'; svc: B2CSvc }).svc} priceMultiplier={location.delta} />
              : <B2BPriceCalculator defaultService={(SLUG_CALC[base.slug] as { type: 'b2b'; svc: string }).svc} defaultLocation={location.slug} />
          }
        </Reveal>
      )}

      <Reveal>
        <Testimonials testimonials={serviceTestimonials.length > 0 ? serviceTestimonials : undefined} />
      </Reveal>

      <Reveal>
        <section className="v2-svc-cases v2-section">
          <div className="v2-container">
            <div className="v2-svc-related__grid">
              {relatedServices.length > 0 && (
                <div>
                  <p className="v2-eyebrow">Похожие услуги в {location.name_prepositional}</p>
                  <ul className="v2-svc-related__list">
                    {relatedServices.map((s) => (
                      <li key={s.slug} className="v2-svc-related__item">
                        <Link href={`/locations/${location.slug}/${s.slug}`} className="v2-link">
                          {s.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div>
                <p className="v2-eyebrow">{service.title} {location.type === 'district' ? 'в других районах' : 'в других городах'}</p>
                <ul className="v2-svc-related__list">
                  {location.type !== 'district' && (
                    <li className="v2-svc-related__item">
                      <Link href={`/services/${base.slug}`} className="v2-link">
                        {service.title} в Минске
                      </Link>
                    </li>
                  )}
                  {siblings.map((c) => (
                    <li key={c.slug} className="v2-svc-related__item">
                      <Link href={`/locations/${c.slug}/${base.slug}`} className="v2-link">
                        {service.title} в {c.name_prepositional}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="v2-eyebrow">Локация</p>
                <ul className="v2-svc-related__list">
                  <li className="v2-svc-related__item">
                    <Link href={`/locations/${location.slug}`} className="v2-link">
                      Все услуги в {location.name_prepositional}
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <ServiceFaqSection faq={service.faq} />
      </Reveal>
      <section>
        <Reveal>
          <LeadCTA
            source={`/locations/${location.slug}/${base.slug}`}
            prefillService={service.title}
            defaultSegment={location.type === 'city' || service.audienceSegment === 'b2b' ? 'business' : 'home'}
          />
        </Reveal>
      </section>
      <V2Footer />
    </>
  )
}
