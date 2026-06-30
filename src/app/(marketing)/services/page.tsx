import type { Metadata } from 'next'
import SeoServiceHub from '@/platform-v2/components/SeoServiceHub'
import LeadCTA from '@/platform-v2/components/LeadCTA'
import V2Footer from '@/platform-v2/components/V2Footer'
import Reveal from '@/platform-v2/components/Reveal'
import { generateBreadcrumbSchema } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Услуги клининга в Минске — полный список | Спектр Клининг',
  description: 'Все услуги клининга в одном месте: регулярная уборка по договору, генеральная уборка, уборка после ремонта, мойка окон, химчистка мебели и ковров, клининг складов и магазинов.',
  alternates: { canonical: 'https://spectrclean.by/services' },
  openGraph: {
    title: 'Услуги клининга в Минске — полный список | Спектр Клининг',
    description: 'Все услуги клининга в одном месте: регулярная уборка по договору, генеральная уборка, уборка после ремонта, мойка окон, химчистка мебели и ковров, клининг складов и магазинов.',
    type: 'website',
    locale: 'ru_BY',
    siteName: 'Спектр Клининг',
    url: 'https://spectrclean.by/services',
    images: [{ url: 'https://spectrclean.by/images/covers/hero-main.webp', width: 1200, height: 630, alt: 'Услуги клининга Спектр' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Услуги клининга в Минске — полный список | Спектр Клининг',
    description: 'Все услуги клининга в одном месте: регулярная уборка, генеральная уборка, мойка окон, химчистка и более.',
    images: ['https://spectrclean.by/images/covers/hero-main.webp'],
  },
}

export default function ServicesPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
    { name: 'Услуги', url: 'https://spectrclean.by/services' },
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section className="v2-section" style={{ paddingTop: 'calc(76px + clamp(40px, 5vw, 80px))' }}>
        <div className="v2-container">
          <p className="v2-eyebrow">Услуги</p>
          <h1 className="v2-display">Клининговые услуги в Минске</h1>
          <p className="v2-lede" style={{ maxWidth: 640, marginTop: 16 }}>
            Полный спектр клининговых работ для бизнеса и частных клиентов.
            Фиксируем цену до старта, работаем по договору, сдаём объект по чек-листу с фото-отчётом.
          </p>
        </div>
      </section>
      <SeoServiceHub />
      <section id="cta">
        <Reveal>
          <LeadCTA />
        </Reveal>
      </section>
      <V2Footer />
    </>
  )
}
