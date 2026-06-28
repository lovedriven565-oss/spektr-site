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
import AIScannerTeaser from '@/platform-v2/components/AIScannerTeaser'
import { generateBreadcrumbSchema } from '@/lib/seo'
import { testimonials } from '@/content/site'

export const metadata: Metadata = {
  title: 'Спектр Клининг — профессиональный клининг в Минске | Для бизнеса и дома',
  description: 'Контрактный клининг для бизнеса и премиальная уборка квартир в Минске. Договор, фиксированная цена, фото-отчёты.',
  keywords: ['клининг Минск', 'профессиональная уборка', 'клининг для бизнеса', 'генеральная уборка', 'уборка после ремонта', 'мойка окон', 'химчистка мебели'],
  alternates: { canonical: 'https://spectrclean.by' },
}

export default function HomePage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
  ])

  const avgRating = (testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length).toFixed(1)
  const reviewSchema = {
    '@context': 'https://schema.org',
    '@type': 'AggregateRating',
    ratingValue: avgRating,
    reviewCount: testimonials.length,
    bestRating: '5',
    worstRating: '1',
    itemReviewed: {
      '@type': 'LocalBusiness',
      name: 'Спектр Клининг',
      url: 'https://spectrclean.by',
    },
  }

  return (
    <div className="v2-root-home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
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
      <AIScannerTeaser />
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
