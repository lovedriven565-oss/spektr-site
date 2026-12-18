import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowUpRight,
  Sparkles,
  Hammer,
  AppWindow,
  Brush,
  Check,
  Home,
  Armchair,
  Trees,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import WorldIntro from '@/platform-v2/components/WorldIntro'
import Principles from '@/platform-v2/components/Principles'
import Process from '@/platform-v2/components/Process'
import BeforeAfter from '@/platform-v2/components/BeforeAfter'
import Testimonials from '@/platform-v2/components/Testimonials'
import Faq from '@/platform-v2/components/Faq'
import LeadCTA from '@/platform-v2/components/LeadCTA'
import PriceCalculator from '@/platform-v2/components/PriceCalculator'
import V2Footer from '@/platform-v2/components/V2Footer'
import Reveal from '@/platform-v2/components/Reveal'

import { worlds, faq as faqData, testimonials as homeTestimonials } from '@/platform-v2/data/home'
import { generateBreadcrumbSchema, ORGANIZATION_ID } from '@/lib/seo'
import { getGlobalReviewStats } from '@/content/reviews'
import '@/platform-v2/styles/HomePricingGrid.css'
import '@/platform-v2/styles/SeoServiceHub.css'

export const metadata: Metadata = {
  title: 'Клининг для дома в Минске — от 6.00 BYN/м² | Спектр Клининг',
  description: 'Генеральная уборка квартир и домов в Минске от 6.00 BYN/м². Химчистка мебели от 20 BYN, мойка окон, уборка после ремонта. Проверенные бригады, безопасная химия, гарантия результата.',
  alternates: { canonical: 'https://spectrclean.by/home' },
  openGraph: {
    title: 'Клининг для дома в Минске | Спектр Клининг',
    description: 'Генеральная уборка квартир и домов в Минске. Химчистка мебели, мойка окон, уборка после ремонта.',
    type: 'website',
    locale: 'ru_BY',
    siteName: 'Спектр Клининг',
    url: 'https://spectrclean.by/home',
    images: [{ url: 'https://spectrclean.by/images/covers/hero-main.webp', width: 1200, height: 630, alt: 'Клининг для дома в Минске — Спектр Клининг' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Клининг для дома в Минске | Спектр Клининг',
    description: 'Генеральная уборка квартир и домов в Минске. Проверенные бригады, безопасная химия.',
    images: ['https://spectrclean.by/images/covers/hero-main.webp'],
  },
}

// --- Data specific to this page ---
const homePageData = {
  services: [
    {
      slug: 'generalnaya-uborka',
      title: 'Генеральная уборка',
      priceFrom: 'от 6.00 BYN/м²',
    },
    {
      slug: 'uborka-posle-stroitelstva',
      title: 'Уборка после ремонта',
      priceFrom: 'от 7.00 BYN/м²',
    },
    {
      slug: 'myte-okon-i-vitrin',
      title: 'Мойка окон и балконов',
      priceFrom: 'от 10 BYN/створка',
    },
    {
      slug: 'uborka-kvartir',
      title: 'Уборка квартир',
      priceFrom: 'от 5.50 BYN/м²',
    },
    {
      slug: 'himchistka-divanov',
      title: 'Химчистка диванов',
      priceFrom: 'от 50 BYN',
    },
    {
      slug: 'himchistka-kovrov',
      title: 'Химчистка ковров',
      priceFrom: 'от 6 BYN/м²',
    },
    {
      slug: 'uborka-kottedzhev',
      title: 'Уборка коттеджей',
      priceFrom: 'от 7 BYN/м²',
    },
  ],
  priceGrid: {
    title: 'Стоимость генеральной уборки',
    description:
      'Цена зависит от количества комнат и санузлов. В стоимость уже включены все расходные материалы и химия.',
    items: [
      {
        rooms: '1-комнатная',
        price: 'от 200 BYN',
        features: ['1 комната', 'Кухня', '1 санузел', 'Коридор'],
        popular: false,
        badge: '',
      },
      {
        rooms: '2-комнатная',
        price: 'от 250 BYN',
        features: ['2 комнаты', 'Кухня', '1 санузел', 'Коридор'],
        popular: true,
        badge: 'Популярно',
      },
      {
        rooms: '3-комнатная',
        price: 'от 300 BYN',
        features: ['3 комнаты', 'Кухня', 'до 2 санузлов', 'Коридор'],
        popular: false,
        badge: '',
      },
      {
        rooms: 'Дом / Коттедж',
        price: 'от 6 BYN/м²',
        features: [
          'Расчёт по площади',
          'Любое кол-во комнат',
          'Любое кол-во санузлов',
        ],
        popular: false,
        badge: '',
      },
    ],
  },
  addons: {
    title: 'Дополнительные услуги',
    services: [
      { title: 'Мытьё холодильника внутри', price: 'от 35 BYN' },
      { title: 'Мытьё духовки внутри', price: 'от 30 BYN' },
      { title: 'Мытьё микроволновки внутри', price: 'от 20 BYN' },
      { title: 'Мытьё люстр', price: 'от 25 BYN' },
      { title: 'Уборка гардеробной', price: 'договорная' },
    ],
  },
  testimonials: [
    {
      name: 'Анна',
      role: 'Владелец квартиры',
      text: 'Заказывала генеральную уборку после зимы. Просто в восторге! Отмыли все, даже самые дальние углы, до которых у меня руки не доходили. Окна блестят, на кухне ни одного жирного пятнышка. Квартира как новая. Однозначно буду обращаться еще!',
      rating: 5,
    },
    {
      name: 'Сергей Петрович',
      role: 'Владелец дома',
      text: 'Бригада приехала после завершения ремонта в коттедже. Строительной пыли было море. Ребята справились за один день. Все отмыли, вычистили, сняли пленку с окон. Сэкономили мне кучу времени и нервов. Огромное спасибо за профессионализм!',
      rating: 5,
    },
  ],
}

// --- Sub-component to render the new services section ---

const serviceIcons: Record<string, LucideIcon> = {
  'generalnaya-uborka': Sparkles,
  'uborka-posle-stroitelstva': Hammer,
  'myte-okon-i-vitrin': AppWindow,
  'uborka-kvartir': Home,
  'himchistka-divanov': Armchair,
  'himchistka-kovrov': Brush,
  'uborka-kottedzhev': Trees,
}

function NewHomeServices() {
  return (
    <section id="services" className="v2-hub v2-section">
      <div className="v2-container">
        {/* Main Services */}
        <header className="v2-hub__head">
          <div>
            <p className="v2-eyebrow">Услуги</p>
            <h2 className="v2-h2">Полный спектр работ для вашего дома</h2>
          </div>
          <p className="v2-lede v2-hub__lede">
            От генеральной уборки до химчистки и мойки окон — решаем любые
            задачи по наведению чистоты.
          </p>
        </header>
        <ul className="v2-hub__grid">
          {homePageData.services.map((s) => {
            const Icon = serviceIcons[s.slug] ?? Brush
            return (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="v2-hub__card v2-card"
                >
                  <span className="v2-hub__icon">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <span className="v2-hub__title">{s.title}</span>
                  <span className="v2-hub__meta">
                    <span className="v2-hub__price">{s.priceFrom}</span>
                    <ArrowUpRight size={18} className="v2-hub__arrow" />
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Price Grid */}
        <header
          className="v2-hub__head"
          style={{ marginTop: 'clamp(48px, 6vw, 80px)' }}
        >
          <div>
            <p className="v2-eyebrow">Цены</p>
            <h2 className="v2-h2">{homePageData.priceGrid.title}</h2>
          </div>
          <p className="v2-lede v2-hub__lede">
            {homePageData.priceGrid.description}
          </p>
        </header>
        <div className="v2-pricing-grid">
          {homePageData.priceGrid.items.map((item) => (
            <div
              key={item.rooms}
              className={`v2-pricing-card v2-card${item.popular ? ' v2-pricing-card--popular' : ''}`}
            >
              {item.badge && (
                <span className="v2-pricing-card__badge">{item.badge}</span>
              )}
              <h3 className="v2-pricing-card__title">{item.rooms}</h3>
              <p className="v2-pricing-card__price">{item.price}</p>
              <hr className="v2-pricing-card__rule" />
              <ul className="v2-pricing-card__features">
                {item.features.map((feature) => (
                  <li key={feature}>
                    <Check size={14} strokeWidth={2.5} className="v2-pricing-card__check" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href="#cta" className="v2-pricing-card__cta">
                Заказать уборку
              </Link>
            </div>
          ))}
        </div>

        {/* Add-on Services */}
        <header
          className="v2-hub__head"
          style={{ marginTop: 'clamp(48px, 6vw, 80px)' }}
        >
          <div>
            <h2 className="v2-h2">{homePageData.addons.title}</h2>
          </div>
        </header>
        <ul className="v2-addons-list">
          {homePageData.addons.services.map((addon) => (
            <li key={addon.title} className="v2-addon-item">
              <span className="v2-addon-item__title">{addon.title}</span>
              <span className="v2-addon-item__price">{addon.price}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// --- Main Page Component ---

const world = worlds.find((w) => w.id === 'home')!

export default function V2HomePage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
    { name: 'Для дома', url: 'https://spectrclean.by/home' },
  ])

  const { ratingValue, reviewCount } = getGlobalReviewStats()
  const homeServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://spectrclean.by/home#service',
    serviceType: 'Клининг для дома в Минске',
    provider: { '@type': 'LocalBusiness', '@id': ORGANIZATION_ID },
    areaServed: { '@type': 'City', name: 'Минск' },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue,
      reviewCount,
      bestRating: '5',
      worstRating: '1',
    },
  }

  return (
    <div className="v2-home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeServiceSchema) }}
      />

      <WorldIntro world={world} calcHref="#calculator" />
      <Reveal>
        <Principles />
      </Reveal>
      <Reveal>
        <Process />
      </Reveal>
      
      <NewHomeServices />

      <PriceCalculator />

      <Reveal>
        <BeforeAfter />
      </Reveal>
      <Reveal>
        <Testimonials testimonials={homeTestimonials} />
      </Reveal>
      <Reveal>
        <Faq />
      </Reveal>
      <section>
        <Reveal>
          <LeadCTA defaultSegment="home" />
        </Reveal>
      </section>
      <V2Footer />
    </div>
  )
}

