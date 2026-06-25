import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { serviceLandings } from '@/content/serviceLandings'
import { getReviews } from '@/content/reviews'
import { generateServiceSchema, generateBreadcrumbSchema, generateFAQSchema } from '@/lib/seo'
import ServiceHero from '@/platform-v2/components/ServiceHero'
import ServiceBody from '@/platform-v2/components/ServiceBody'
import ServiceFaqSection from '@/platform-v2/components/ServiceFaqSection'
import LeadCTA from '@/platform-v2/components/LeadCTA'
import V2Footer from '@/platform-v2/components/V2Footer'
import Reveal from '@/platform-v2/components/Reveal'
import PriceCalculator from '@/platform-v2/components/PriceCalculator'
import B2BPriceCalculator from '@/platform-v2/components/B2BPriceCalculator'
import ServiceStickyBar from '@/platform-v2/components/ServiceStickyBar'

type B2CSvc = 'general' | 'renovation' | 'windows' | 'furniture' | 'carpet'

const SLUG_CALC: Record<string, { type: 'b2c'; svc: B2CSvc } | { type: 'b2b'; svc: string }> = {
  'generalnaya-uborka':          { type: 'b2c', svc: 'general' },
  'uborka-posle-stroitelstva':   { type: 'b2c', svc: 'renovation' },
  'myte-okon-i-vitrin':          { type: 'b2c', svc: 'windows' },
  'himchistka-mebeli':           { type: 'b2c', svc: 'furniture' },
  'himchistka-kovrov':           { type: 'b2c', svc: 'carpet' },
  'uborka-ofisov-na-kontrakte':  { type: 'b2b', svc: 'contract' },
  'uborka-skladov':              { type: 'b2b', svc: 'warehouse' },
  'moyka-magazinov':             { type: 'b2b', svc: 'shops' },
  'uborka-parkingov':            { type: 'b2b', svc: 'industrial' },
  'mehanizirovannaya-uborka-polov': { type: 'b2b', svc: 'industrial' },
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
  const images =
    service.gallery && service.gallery.length > 0
      ? service.gallery.map((image) => `https://spectrclean.by${image.src}`)
      : service.beforeAfter && service.beforeAfter.length > 0
        ? service.beforeAfter.map((pair) => `https://spectrclean.by${pair.after}`)
        : [DEFAULT_OG_IMAGE]

  const canonicalUrl = `https://spectrclean.by/services/${service.slug}`

  return {
    title: `${service.title} в Минске — Спектр Клининг`,
    description: service.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${service.title} в Минске — Спектр Клининг`,
      description: service.metaDescription,
      type: 'website',
      locale: 'ru_BY',
      siteName: 'Спектр Клининг',
      url: canonicalUrl,
      images: images.map((img) => ({ url: img, alt: service.title })),
    },
    twitter: {
      card: 'summary_large_image',
      title: `${service.title} в Минске — Спектр Клининг`,
      description: service.metaDescription,
      images,
    },
  }
}

export default function ServicePage({ params }: Props) {
  const service = serviceLandings.find((s) => s.slug === params.slug)
  if (!service) notFound()

  const serviceReviews = getReviews({ serviceSlug: service.slug })
  const aggregateRating =
    serviceReviews.length > 0
      ? {
          ratingValue: (
            serviceReviews.reduce((sum, r) => sum + r.ratingValue, 0) / serviceReviews.length
          ).toFixed(1),
          reviewCount: serviceReviews.length,
        }
      : undefined

  const serviceSchema = generateServiceSchema(service, undefined, aggregateRating)
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
    { name: 'Услуги', url: 'https://spectrclean.by/#services' },
    { name: service.title, url: `https://spectrclean.by/services/${service.slug}` },
  ])
  const faqSchema = generateFAQSchema(service.faq)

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
      <ServiceHero service={service} />
      <ServiceBody service={service} />
      {SLUG_CALC[params.slug] && (
        <Reveal>
          {SLUG_CALC[params.slug].type === 'b2c'
            ? <PriceCalculator defaultService={(SLUG_CALC[params.slug] as { type: 'b2c'; svc: B2CSvc }).svc} />
            : <B2BPriceCalculator defaultService={(SLUG_CALC[params.slug] as { type: 'b2b'; svc: string }).svc} />
          }
        </Reveal>
      )}
      <Reveal>
        <ServiceFaqSection faq={service.faq} />
      </Reveal>
      <section id="cta">
        <Reveal>
          <LeadCTA />
        </Reveal>
      </section>
      <V2Footer />
    </>
  )
}
