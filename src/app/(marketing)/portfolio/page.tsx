import type { Metadata } from 'next'
import BeforeAfter from '@/platform-v2/components/BeforeAfter'
import LeadCTA from '@/platform-v2/components/LeadCTA'
import V2Footer from '@/platform-v2/components/V2Footer'
import Reveal from '@/platform-v2/components/Reveal'
import { portfolio } from '@/content/site'
import { generateBreadcrumbSchema } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Портфолио работ — примеры клининга до и после | Спектр Клининг',
  description: 'Реальные кейсы клининговых работ Спектр Клининг в Минске: уборка после ремонта, мойка окон, чистка бассейнов, мойка магазинов и складов. Фото до и после.',
  alternates: { canonical: 'https://spectrclean.by/portfolio' },
  openGraph: {
    title: 'Портфолио работ — примеры клининга до и после | Спектр Клининг',
    description: 'Реальные кейсы клининговых работ Спектр Клининг в Минске: уборка после ремонта, мойка окон, чистка бассейнов, мойка магазинов и складов.',
    type: 'website',
    locale: 'ru_BY',
    siteName: 'Спектр Клининг',
    url: 'https://spectrclean.by/portfolio',
    images: [{ url: 'https://spectrclean.by/images/covers/hero-main.webp', width: 1200, height: 630, alt: 'Портфолио работ — Спектр Клининг' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Портфолио работ — примеры клининга до и после | Спектр Клининг',
    description: 'Реальные кейсы клининговых работ в Минске: уборка после ремонта, мойка окон, чистка бассейнов.',
    images: ['https://spectrclean.by/images/covers/hero-main.webp'],
  },
}

export default function PortfolioPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
    { name: 'Портфолио', url: 'https://spectrclean.by/portfolio' },
  ])

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Портфолио работ — Спектр Клининг',
    description: 'Реальные кейсы клининговых работ Спектр Клининг в Минске: уборка после ремонта, мойка окон, чистка бассейнов, мойка магазинов и складов.',
    url: 'https://spectrclean.by/portfolio',
    isPartOf: { '@id': 'https://spectrclean.by/#website' },
    hasPart: portfolio.map((p) => ({
      '@type': 'ImageObject',
      name: p.title,
      description: p.description,
      contentUrl: `https://spectrclean.by${p.after}`,
    })),
  }

  const portfolioItems = portfolio.map((p) => ({
    id: p.id,
    title: p.title,
    description: p.description,
    before: p.before,
    after: p.after,
  }))

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <section className="v2-section" style={{ paddingTop: 'calc(76px + clamp(40px, 5vw, 80px))' }}>
        <div className="v2-container">
          <p className="v2-eyebrow">Портфолио</p>
          <h1 className="v2-display">Наши работы — до и после</h1>
          <p className="v2-lede" style={{ maxWidth: 640, marginTop: 16 }}>
            Реальные объекты наших клиентов. Каждую работу сдаём с фото-отчётом.
            Потяните ползунок на каждом фото, чтобы увидеть результат.
          </p>
        </div>
      </section>
      <BeforeAfter items={portfolioItems} />
      <section id="cta">
        <Reveal>
          <LeadCTA />
        </Reveal>
      </section>
      <V2Footer />
    </>
  )
}
