import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { locations, getLocationBySlug } from '@/content/locations'
import LocationLandingPage from '@/components/LocationLandingPage'
import { generateLocalBusinessSchema } from '@/lib/seo'

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return locations.map(l => ({ slug: l.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const location = getLocationBySlug(params.slug)
  if (!location) return {}
  return {
    title: location.metaTitle,
    description: location.metaDescription,
    alternates: { canonical: `https://spectrclean.by/location/${location.slug}` },
    openGraph: {
      title: location.metaTitle,
      description: location.metaDescription,
      type: 'website',
      locale: 'ru_BY',
      siteName: 'SPEKTR Cleaning',
    },
  }
}

export default function LocationPage({ params }: Props) {
  const location = getLocationBySlug(params.slug)
  if (!location) notFound()

  const jsonLd = generateLocalBusinessSchema({ areaServed: location.schemaAddress })

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LocationLandingPage data={location} />
    </>
  )
}
