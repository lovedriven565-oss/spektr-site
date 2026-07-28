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
import { generateBreadcrumbSchema, ORGANIZATION_ID } from '@/lib/seo'
import { testimonials } from '@/content/site'

export const metadata: Metadata = {
  title: 'Клининг в Минске — Спектр Клининг | Уборка от 3.80 BYN/м², договор, гарантия',
  description: 'Профессиональный клининг в Минске для бизнеса и дома. Уборка офисов от 3.80 BYN/м², генеральная уборка, химчистка мебели, мойка окон. Договор, фото-отчёты, гарантия результата.',
  keywords: ['клининг Минск', 'профессиональная уборка', 'клининг для бизнеса', 'генеральная уборка', 'уборка после ремонта', 'мойка окон', 'химчистка мебели', 'уборка офисов', 'клининговая компания Минск'],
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
      '@id': ORGANIZATION_ID,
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
