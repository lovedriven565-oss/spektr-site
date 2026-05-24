import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { serviceLandings } from '@/content/serviceLandings'
import ServiceLandingPage from '@/components/ServiceLandingPage'
import { generateServiceSchema, generateCleaningServiceSchema } from '@/lib/seo'

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return serviceLandings.map(s => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = serviceLandings.find(s => s.slug === params.slug)
  if (!service) return {}
  return {
    title: service.title,
    description: service.metaDescription,
    alternates: { canonical: `https://spectrclean.by/services/${service.slug}` },
    openGraph: {
      title: service.title,
      description: service.metaDescription,
      type: 'website',
      locale: 'ru_BY',
      siteName: 'SPEKTR Cleaning',
    },
  }
}

export default function ServicePage({ params }: Props) {
  const service = serviceLandings.find(s => s.slug === params.slug)
  if (!service) notFound()

  const serviceSchema = generateServiceSchema(service)
  const cleaningSchema = generateCleaningServiceSchema({
    title: service.title,
    metaDescription: service.metaDescription,
    slug: service.slug,
    priceRange: service.priceFrom,
  })

  const jsonLd = [serviceSchema, cleaningSchema]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceLandingPage data={service} />
    </>
  )
}
