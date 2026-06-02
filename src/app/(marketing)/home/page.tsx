'use client'
import WorldHero from '@/platform-v2/components/WorldHero'
import ProofBar from '@/platform-v2/components/ProofBar'
import Principles from '@/platform-v2/components/Principles'
import Process from '@/platform-v2/components/Process'
import HomeServices from '@/platform-v2/components/HomeServices'
import BeforeAfter from '@/platform-v2/components/BeforeAfter'
import Testimonials from '@/platform-v2/components/Testimonials'
import Faq from '@/platform-v2/components/Faq'
import LeadCTA from '@/platform-v2/components/LeadCTA'
import V2Footer from '@/platform-v2/components/V2Footer'
import Reveal from '@/platform-v2/components/Reveal'
import { worlds, faq as faqData } from '@/platform-v2/data/home'
import { locations } from '@/content/locations'
import { generateLocalBusinessSchema, generateBreadcrumbSchema } from '@/lib/seo'



const world = worlds.find((w) => w.id === 'home')!

export default function V2HomePage() {
  const minskLocation = locations.find(loc => loc.slug === 'minsk')
  const localBusinessSchema = minskLocation ? generateLocalBusinessSchema(minskLocation) : null
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by/home' },
  ])


  return (
    <div className="v2-home">
      {localBusinessSchema && <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <WorldHero world={world} />
      {/* <Reveal>
        <ProofBar />
      </Reveal> */}
      <Reveal>
        <Principles />
      </Reveal>
      <Reveal>
        <Process />
      </Reveal>
      <section id="services">
        <Reveal>
          <HomeServices />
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
