import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { serviceLandings } from '@/content/serviceLandings'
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
  return {
    title: `${service.title} — Спектр Клининг (Vision 2026)`,
    description: service.metaDescription,
    robots: { index: false, follow: false },
  }
}

export default function ServicePage({ params }: Props) {
  const service = serviceLandings.find((s) => s.slug === params.slug)
  if (!service) notFound()

  return (
    <>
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
