import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { serviceLandings } from '@/content/serviceLandings'
import { locations } from '@/content/locations'
import { generateLocalBusinessSchema, generateServiceSchema, generateBreadcrumbSchema } from '@/lib/seo'
import ServiceHero from '@/platform-v2/components/ServiceHero'
import ServiceBody from '@/platform-v2/components/ServiceBody'
import ServiceFaqSection from '@/platform-v2/components/ServiceFaqSection'
import LeadCTA from '@/platform-v2/components/LeadCTA'
import V2Footer from '@/platform-v2/components/V2Footer'
import Reveal from '@/platform-v2/components/Reveal'

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return serviceLandings.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = serviceLandings.find((s) => s.slug === params.slug)
  if (!service) return {}
  
  const images = service.gallery && service.gallery.length > 0 ? service.gallery.map(image => `https://spectrclean.by${image.src}`) : (service.beforeAfter && service.beforeAfter.length > 0 ? service.beforeAfter.map(pair => `https://spectrclean.by${pair.after}`) : [])

  return {
    title: `${service.title} в Минске — Спектр Клининг`,
    description: service.metaDescription,
    openGraph: {
      title: `${service.title} в Минске — Спектр Клининг`,
      description: service.metaDescription,
      type: 'website',
      locale: 'ru_BY',
      siteName: 'Спектр Клининг',
      url: `https://spectrclean.by/services/${service.slug}`,
      images: images.map(img => ({ url: img, alt: service.title })),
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

  const minskLocation = locations.find(loc => loc.slug === 'minsk')
  const localBusinessSchema = minskLocation ? generateLocalBusinessSchema(minskLocation) : null
  const serviceSchema = generateServiceSchema(service, minskLocation)
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
    { name: 'Услуги', url: 'https://spectrclean.by/#services' },
    { name: service.title, url: `https://spectrclean.by/services/${service.slug}` },
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {localBusinessSchema && <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <ServiceHero service={service} />
      <ServiceBody service={service} />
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
