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

export const metadata: Metadata = {
  title: 'Спектр Клининг — профессиональный клининг в Минске | Договор • Контроль качества',
  description:
    'Контрактный клининг для бизнеса и премиальная уборка для дома в Минске. Договор, фиксированная цена, фото-отчёты. ИП Гущенков Иван Александрович, УНП 193209523, с 2019 года.',
}

export default function VisionHomePage() {
  return (
    <>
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
    </>
  )
}
