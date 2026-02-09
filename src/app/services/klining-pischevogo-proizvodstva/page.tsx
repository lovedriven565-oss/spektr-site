import { Metadata } from 'next'
import { serviceLandings } from '@/content/serviceLandings'
import ServiceLandingPage from '@/components/ServiceLandingPage'

const data = serviceLandings.find(s => s.slug === 'klining-pischevogo-proizvodstva')!

export const metadata: Metadata = {
  title: data.title,
  description: data.metaDescription,
  alternates: { canonical: `/services/${data.slug}` },
  openGraph: {
    title: data.title,
    description: data.metaDescription,
    type: 'website',
    locale: 'ru_BY',
    siteName: 'SPEKTR Cleaning',
  },
}

export default function Page() {
  return <ServiceLandingPage data={data} />
}
