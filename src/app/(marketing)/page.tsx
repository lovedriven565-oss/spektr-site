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
import { generateBreadcrumbSchema } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Клининг в Минске — Спектр Клининг | Уборка от 3.80 BYN/м², договор, гарантия',
  description: 'Профессиональный клининг в Минске для бизнеса и дома. Уборка офисов от 3.80 BYN/м², генеральная уборка, химчистка мебели, мойка окон. Договор, фото-отчёты, гарантия результата.',
  keywords: ['клининг Минск', 'профессиональная уборка', 'клининг для бизнеса', 'генеральная уборка', 'уборка после ремонта', 'мойка окон', 'химчистка мебели', 'уборка офисов', 'клининговая компания Минск'],
  alternates: { canonical: 'https://spectrclean.by' },
  openGraph: {
    title: 'Клининг в Минске для бизнеса и дома — Спектр Клининг',
    description: 'Профессиональная уборка в Минске: офисы, квартиры, после ремонта, мойка окон, химчистка. Договор с фикс-ценой, гарантия 24ч, расчёт за 15 минут.',
    type: 'website',
    locale: 'ru_BY',
    siteName: 'Спектр Клининг',
    url: 'https://spectrclean.by',
    images: [{
      url: 'https://spectrclean.by/images/covers/hero-main.webp',
      width: 1200,
      height: 630,
      alt: 'Спектр Клининг — клининг в Минске для бизнеса и дома',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Клининг в Минске для бизнеса и дома — Спектр Клининг',
    description: 'Профессиональная уборка в Минске: офисы, квартиры, после ремонта, мойка окон, химчистка. Договор с фикс-ценой.',
    images: ['https://spectrclean.by/images/covers/hero-main.webp'],
  },
}

export default function HomePage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
  ])

  return (
    <div className="v2-root-home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <ForkHero />
      <ProofBar />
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
