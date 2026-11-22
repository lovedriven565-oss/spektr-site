import type { Metadata } from 'next'
import WorldIntro from '@/platform-v2/components/WorldIntro'
import ProofBar from '@/platform-v2/components/ProofBar'
import Principles from '@/platform-v2/components/Principles'
import Process from '@/platform-v2/components/Process'
import SeoServiceHub from '@/platform-v2/components/SeoServiceHub'
import B2BPriceCalculator from '@/platform-v2/components/B2BPriceCalculator'
import BeforeAfter from '@/platform-v2/components/BeforeAfter'
import Testimonials from '@/platform-v2/components/Testimonials'
import Faq from '@/platform-v2/components/Faq'
import LeadCTA from '@/platform-v2/components/LeadCTA'
import V2Footer from '@/platform-v2/components/V2Footer'
import Reveal from '@/platform-v2/components/Reveal'

import { worlds, faq as faqData, businessTestimonials } from '@/platform-v2/data/home'
import { generateBreadcrumbSchema, generateVideoSchema, ORGANIZATION_ID } from '@/lib/seo'
import { testimonials } from '@/content/site'

export const metadata: Metadata = {
  title: 'Клининг для бизнеса в Минске — от 3.80 BYN/м² | Спектр Клининг',
  description:
    'Контрактный клининг для офисов, складов, торговых залов в Минске. Уборка от 3.80 BYN/м². Договор, фиксированная цена, фото-отчёты, закрывающие документы без НДС.',
  alternates: { canonical: 'https://spectrclean.by/business' },
  openGraph: {
    title: 'Клининг для бизнеса в Минске | Спектр Клининг',
    description: 'Контрактный клининг для офисов, складов, торговых залов в Минске. Договор, фиксированная цена.',
    type: 'website',
    locale: 'ru_BY',
    siteName: 'Спектр Клининг',
    url: 'https://spectrclean.by/business',
    images: [{ url: 'https://spectrclean.by/images/covers/b2b-header.webp', width: 1200, height: 630, alt: 'Клининг для бизнеса в Минске — Спектр Клининг' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Клининг для бизнеса в Минске | Спектр Клининг',
    description: 'Контрактный клининг для офисов, складов, торговых залов. Договор, фото-отчёты.',
    images: ['https://spectrclean.by/images/covers/b2b-header.webp'],
  },
}

const world = worlds.find((w) => w.id === 'business')!

export default function V2BusinessPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
    { name: 'Для бизнеса', url: 'https://spectrclean.by/business' },
  ])

  const avgRating = (testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length).toFixed(1)

  const businessRatingSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://spectrclean.by/business#service',
    serviceType: 'Клининг для бизнеса в Минске',
    provider: { '@type': 'LocalBusiness', '@id': ORGANIZATION_ID },
    areaServed: { '@type': 'City', name: 'Минск' },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: avgRating,
      reviewCount: testimonials.length,
      bestRating: '5',
      worstRating: '1',
    },
  }

  const videoSchema = world.heroVideoMp4
    ? generateVideoSchema({
        name: 'Клининг для бизнеса — Спектр Клининг в работе',
        description: 'Профессиональная уборка коммерческой недвижимости: бригада Спектр Клининг на объекте.',
        contentUrl: world.heroVideoMp4,
        thumbnailUrl: `https://spectrclean.by${world.heroPoster ?? world.cover}`,
        uploadDate: world.heroVideoUploadDate ?? '2026-07-01',
      })
    : null

  return (
    <div className="v2-business">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessRatingSchema) }}
      />
      {videoSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
        />
      )}
      <WorldIntro world={world} calcHref="#b2b-calculator" />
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
        <B2BPriceCalculator />
      </Reveal>
      <Reveal>
        <BeforeAfter />
      </Reveal>
      <Reveal>
        <Testimonials testimonials={businessTestimonials} />
      </Reveal>
      <Reveal>
        <Faq />
      </Reveal>
      <section id="cta">
        <Reveal>
          <LeadCTA defaultSegment="business" />
        </Reveal>
      </section>
      <V2Footer />
    </div>
  )
}
