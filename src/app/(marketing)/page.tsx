import type { Metadata } from 'next'
import ForkHero from '@/platform-v2/components/ForkHero'
import ProofBar from '@/platform-v2/components/ProofBar'
import Principles from '@/platform-v2/components/Principles'
import Process from '@/platform-v2/components/Process'
import SeoServiceHub from '@/platform-v2/components/SeoServiceHub'
import BeforeAfter from '@/platform-v2/components/BeforeAfter'
import Testimonials from '@/platform-v2/components/Testimonials'
import Faq from '@/platform-v2/components/Faq'
import LeadCTA from '@/platform-v2/components/LeadCTA'
import V2Footer from '@/platform-v2/components/V2Footer'
import Reveal from '@/platform-v2/components/Reveal'
import { locations } from '@/content/locations'
import { generateLocalBusinessSchema, generateBreadcrumbSchema } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Спектр Клининг — профессиональный клининг в Минске | Для бизнеса и дома',
  description: 'Контрактный клининг для бизнеса и премиальная уборка квартир в Минске. Договор, фиксированная цена, фото-отчёты.',
}

export default function HomePage() {
  const minskLocation = locations.find(loc => loc.slug === 'minsk')
  const localBusinessSchema = minskLocation ? generateLocalBusinessSchema(minskLocation) : null
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
  ])

  return (
    <div className="v2-root-home">
      {localBusinessSchema && <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <ForkHero />
      <Reveal>
        <ProofBar />
      </Reveal>
      <Reveal>
        <Principles />
      </Reveal>
      <Reveal>
        <Process />
      </Reveal>
      <section id="services">
        <Reveal>
          <SeoServiceHub />
        </Reveal>
      </section>
      <Reveal>
        <BeforeAfter />
      </Reveal>
      <Reveal>
        <Testimonials />
      </Reveal>
      <Reveal>
        <Faq />
      </Reveal>
      <section id="cta">
        <Reveal>
          <LeadCTA />
        </Reveal>
      </section>
      <V2Footer />
    </div>
  )
}
