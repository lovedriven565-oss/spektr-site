import { siteConfig } from '@/content/site'
import { testimonials } from '@/content/site'
import { getGlobalReviewStats } from '@/content/reviews'
import type { ServiceLanding, ServiceFAQ } from '@/content/serviceLandings'

export const ORGANIZATION_ID = 'https://spectrclean.by/#organization'
export const WEBSITE_ID = 'https://spectrclean.by/#website'

export function generateOrganizationSchema() {
  const { ratingValue: avgRating, reviewCount } = getGlobalReviewStats()

  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': ORGANIZATION_ID,
    name: siteConfig.name,
    legalName: 'ИП Гущенков Иван Александрович',
    taxID: '193209523',
    foundingDate: '2019',
    founder: {
      '@type': 'Person',
      name: 'Гущенков Иван Александрович',
    },
    url: 'https://spectrclean.by',
    description: siteConfig.description,
    telephone: '+375291869888',
    email: 'info@spectrclean.by',
    sameAs: [
      siteConfig.Telegram,
      siteConfig.viber,
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Минск',
      addressRegion: 'Минская область',
      addressCountry: 'BY',
    },
    areaServed: [
      { '@type': 'City', name: 'Минск' },
      { '@type': 'City', name: 'Гомель' },
      { '@type': 'City', name: 'Брест' },
      { '@type': 'City', name: 'Гродно' },
      { '@type': 'City', name: 'Витебск' },
      { '@type': 'City', name: 'Могилев' },
    ],
    priceRange: '$$',
    // Matches the hours published on /contacts — keep these in sync.
    openingHours: 'Mo-Sa 09:00-21:00',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '21:00',
      },
    ],
    image: 'https://spectrclean.by/images/covers/hero-main.webp',
    logo: 'https://spectrclean.by/logo',
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '53.9006',
      longitude: '27.5590',
    },
    hasMap: 'https://maps.google.com/?q=Минск+Спектр+Клининг',
    currenciesAccepted: 'BYN',
    paymentAccepted: 'Наличные, Безналичный расчет, ЕРИП',
    knowsAbout: [
      'Клининг коммерческой недвижимости',
      'Уборка офисов по договору',
      'Генеральная уборка',
      'Послестроительная уборка',
      'Мойка окон и витрин',
      'Химчистка мягкой мебели',
      'Химчистка ковров и ковролина',
      'Механизированная уборка полов',
      'Клининг пищевых производств (HACCP)',
      'Уборка серверных и IT-помещений',
      'Промышленный клининг',
      'Уборка складов и логистических центров',
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: avgRating,
      reviewCount,
      bestRating: '5',
      worstRating: '1',
    },
    review: testimonials.slice(0, 5).map((t) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: t.name },
      reviewRating: {
        '@type': 'Rating',
        ratingValue: String(t.rating),
        bestRating: '5',
        worstRating: '1',
      },
      reviewBody: t.text,
    })),
    serviceType: [
      'Регулярная уборка по договору',
      'Генеральная уборка',
      'Послестроительная уборка',
      'Мойка окон и витрин',
      'Механизированная уборка полов',
      'Химчистка мебели и ковролина',
      'Клининг пищевого производства',
      'Уборка серверных и IT-помещений',
      'Промышленный клининг',
    ],
  }
}

export function generateWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: siteConfig.name,
    url: 'https://spectrclean.by',
    description: siteConfig.description,
    inLanguage: 'ru-BY',
    publisher: { '@id': ORGANIZATION_ID },
  }
}


function parsePriceValue(price: string): string {
  const match = /(\d+\.?\d*)/.exec(price)
  return match ? match[1] : '0'
}

export function generateServiceSchema(
  service: ServiceLanding,
  location?: { name: string },
  aggregateRating?: {
    ratingValue: string
    reviewCount: number
    bestRating?: string
    worstRating?: string
  },
  reviews?: { author: string; datePublished: string; ratingValue: number; reviewBody: string }[],
) {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `https://spectrclean.by/services/${service.slug}#service`,
    name: service.title,
    description: service.metaDescription,
    url: `https://spectrclean.by/services/${service.slug}`,
    provider: {
      '@type': 'LocalBusiness',
      '@id': ORGANIZATION_ID,
      name: siteConfig.name,
      url: 'https://spectrclean.by',
    },
  }

  if (location) {
    schema.areaServed = { '@type': 'City', name: location.name }
  }

  if (aggregateRating) {
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: aggregateRating.ratingValue,
      reviewCount: aggregateRating.reviewCount,
      bestRating: aggregateRating.bestRating ?? '5',
      worstRating: aggregateRating.worstRating ?? '1',
    }
  }

  if (reviews && reviews.length > 0) {
    schema.review = reviews.map((r) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: r.author },
      datePublished: r.datePublished,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: String(r.ratingValue),
        bestRating: '5',
        worstRating: '1',
      },
      reviewBody: r.reviewBody,
    }))
  }

  if (service.prices && service.prices.length > 0) {
    schema.offers = service.prices.map((p) => ({
      '@type': 'Offer',
      name: p.service,
      price: parsePriceValue(p.price),
      priceCurrency: 'BYN',
      description: p.note ?? p.unit,
      availability: 'https://schema.org/InStock',
    }))
  }

  if (service.gallery && service.gallery.length > 0) {
    schema.image = service.gallery.map((image) => `https://spectrclean.by${image.src}`)
  } else if (service.beforeAfter && service.beforeAfter.length > 0) {
    schema.image = service.beforeAfter.map((pair) => `https://spectrclean.by${pair.after}`)
  }

  return schema
}

export function generateFAQSchema(faq: ServiceFAQ[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

export function generateVideoSchema(video: {
  name: string
  description: string
  contentUrl: string
  thumbnailUrl: string
  uploadDate?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: video.name,
    description: video.description,
    contentUrl: video.contentUrl,
    thumbnailUrl: video.thumbnailUrl,
    uploadDate: video.uploadDate ?? '2026-07-01',
    inLanguage: 'ru-BY',
    publisher: { '@id': ORGANIZATION_ID },
  }
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}
