import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import HomeIntro from '@/platform-v2/components/HomeIntro'
import ProofBar from '@/platform-v2/components/ProofBar'
import Process from '@/platform-v2/components/Process'
import HomeServices from '@/platform-v2/components/HomeServices'
import BeforeAfter from '@/platform-v2/components/BeforeAfter'
import Testimonials from '@/platform-v2/components/Testimonials'
import Faq from '@/platform-v2/components/Faq'
import LeadCTA from '@/platform-v2/components/LeadCTA'
import HomeSeoText from '@/platform-v2/components/HomeSeoText'
import V2Footer from '@/platform-v2/components/V2Footer'
import { cases, principles } from '@/platform-v2/data/home'
import { generateBreadcrumbSchema } from '@/lib/seo'
import '@/platform-v2/styles/HomeBento.css'

export const metadata: Metadata = {
  title: 'Клининг в Минске — Спектр Клининг | Уборка от 3.80 BYN/м², договор, гарантия',
  description: 'Профессиональный клининг в Минске для бизнеса и дома. Уборка офисов от 3.80 BYN/м², генеральная уборка, химчистка мебели, мойка окон. Договор, фото-отчёты, гарантия результата.',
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

      <main>
        <HomeIntro />
        <ProofBar />
        <div className="home-evidence v2-container">
          <section className="home-evidence__case">
            <BeforeAfter items={cases.filter(({ id }) => id === 'construction-5')} compact />
            <Link href="/portfolio" className="home-evidence__link">
              Смотреть все работы <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </section>
          <section className="home-evidence__standards">
            <p className="v2-eyebrow">Стандарт работы</p>
            <h2>Условия работы</h2>
            <ul>
              {principles.map(({ title }) => (
                <li key={title}><Check size={16} aria-hidden="true" />{title}</li>
              ))}
            </ul>
          </section>
        </div>
        <HomeServices />
        <Process />
        <Testimonials />
        <Faq />
        <HomeSeoText />
        <LeadCTA />
      </main>
      <V2Footer />
    </div>
  )
}
