import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { serviceLandings } from '@/content/serviceLandings'
import { getReviews } from '@/content/reviews'
import { generateServiceSchema, generateBreadcrumbSchema, generateFAQSchema, ORGANIZATION_ID } from '@/lib/seo'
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
import StainSelector from '@/platform-v2/components/StainSelector'

type B2CSvc = 'general' | 'renovation' | 'windows' | 'furniture' | 'carpet'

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
  'uborka-parkingov':            { type: 'b2b', svc: 'industrial' },
  'mehanizirovannaya-uborka-polov': { type: 'b2b', svc: 'industrial' },
  'promyshlennyj-klining':       { type: 'b2b', svc: 'industrial' },
  'chistka-basseinov':           { type: 'b2b', svc: 'general' },
}

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return serviceLandings.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = serviceLandings.find((s) => s.slug === params.slug)
  if (!service) return {}

  const DEFAULT_OG_IMAGE = 'https://spectrclean.by/images/covers/hero-main.webp'
  const images: { url: string; alt: string }[] =
    service.gallery && service.gallery.length > 0
      ? service.gallery.map((image) => ({ url: `https://spectrclean.by${image.src}`, alt: image.alt }))
      : service.beforeAfter && service.beforeAfter.length > 0
        ? service.beforeAfter.map((pair) => ({ url: `https://spectrclean.by${pair.after}`, alt: pair.alt }))
        : [{ url: DEFAULT_OG_IMAGE, alt: service.title }]

  const canonicalUrl = `https://spectrclean.by/services/${service.slug}`

  return {
    title: `${service.title} в Минске — ${service.priceFrom} | Спектр Клининг`,
    description: service.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${service.title} в Минске — ${service.priceFrom} | Спектр Клининг`,
      description: service.metaDescription,
      type: 'website',
      locale: 'ru_BY',
      siteName: 'Спектр Клининг',
      url: canonicalUrl,
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${service.title} в Минске — ${service.priceFrom} | Спектр Клининг`,
      description: service.metaDescription,
      images: images.map((img) => img.url),
    },
  }
}

export default function ServicePage({ params }: Props) {
  const service = serviceLandings.find((s) => s.slug === params.slug)
  if (!service) notFound()

  const serviceReviews = getReviews({ serviceSlug: service.slug })
  const serviceTestimonials = serviceReviews.map((r) => {
    const [name, ...roleParts] = r.author.split(',')
    return {
      name: name.trim(),
      role: roleParts.length > 0 ? roleParts.join(',').trim() : r.location,
      text: r.reviewBody,
      rating: r.ratingValue,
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

  const serviceSchema = generateServiceSchema(service, { name: 'Минск' }, aggregateRating)
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
    { name: 'Услуги', url: 'https://spectrclean.by/#services' },
    { name: service.title, url: `https://spectrclean.by/services/${service.slug}` },
  ])
  const faqSchema = generateFAQSchema(service.faq)

  const reviewSchema = serviceReviews.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    provider: { '@id': ORGANIZATION_ID },
    review: serviceReviews.map((r) => ({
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
  } : null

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
      {reviewSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
        />
      )}

      <ServiceStickyBar title={service.title} priceFrom={service.priceFrom} />
      <ServiceHero service={service} />
      <ServiceBody service={service} />
      {SLUG_CALC[params.slug]?.type === 'b2c' &&
        ['furniture', 'carpet'].includes((SLUG_CALC[params.slug] as { type: 'b2c'; svc: B2CSvc }).svc) && (
          <Reveal>
            <StainSelector />
          </Reveal>
        )}
      {SLUG_CALC[params.slug] && (
        <Reveal>
          {SLUG_CALC[params.slug].type === 'b2c'
            ? <PriceCalculator defaultService={(SLUG_CALC[params.slug] as { type: 'b2c'; svc: B2CSvc }).svc} />
            : <B2BPriceCalculator defaultService={(SLUG_CALC[params.slug] as { type: 'b2b'; svc: string }).svc} />
          }
        </Reveal>
      )}
      {false && (
        <Reveal>
          <section className="v2-svc-video v2-section">
            <div className="v2-container">
              <div className="v2-svc-video__inner">
                <div className="v2-svc-video__copy">
                  <p className="v2-eyebrow">Смотрите в деле</p>
                  <h2 className="v2-h2">Генеральная уборка — как это выглядит</h2>
                  <p>Профессиональная бригада с оборудованием справляется с любым объектом — от квартиры до бизнес-центра. Убедитесь сами.</p>
                </div>
                <div className="v2-svc-video__player">
                  <video
                    src="https://pub-457b609f26e84693b7fa5d6eafe22e8a.r2.dev/hero-general1.mp4"
                    poster="/images/Generalnaya-glavnaya.webp"
                    controls
                    muted
                    loop
                    playsInline
                  />
                </div>
              </div>
            </div>
          </section>
        </Reveal>
      )}
      <Reveal>
        <Testimonials testimonials={serviceTestimonials.length > 0 ? serviceTestimonials : undefined} />
      </Reveal>
      <Reveal>
        <ServiceFaqSection faq={service.faq} />
      </Reveal>
      <section id="cta">
        <Reveal>
          <LeadCTA source={`/services/${service.slug}`} prefillService={service.title} />
        </Reveal>
      </section>
      <V2Footer />
    </>
  )
}
