import type { Metadata } from 'next'
import WorldHero from '@/platform-v2/components/WorldHero'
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
import { worlds } from '@/platform-v2/data/home'

export const metadata: Metadata = {
  title: 'Уборка квартир и домов в Минске | Спектр Клининг — Vision 2026',
  description:
    'Премиальная уборка квартир и домов в Минске. Генеральная, после ремонта, химчистка. Оплата после приёмки. Безопасная химия.',
  robots: { index: false, follow: false },
}

const world = worlds.find((w) => w.id === 'home')!

export default function V2HomePage() {
  return (
    <div className="v2-home">
      <WorldHero world={world} />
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
