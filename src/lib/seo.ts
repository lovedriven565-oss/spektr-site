import { siteConfig } from '@/content/site'
import type { ServiceLanding, ServiceFAQ } from '@/content/serviceLandings'

export const ORGANIZATION_ID = 'https://spectrclean.by/#organization'

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': ORGANIZATION_ID,
    name: siteConfig.name,
    url: 'https://spectrclean.by',
    description: siteConfig.description,
    telephone: '+375291869888',
    email: 'info@spectrclean.by',
    sameAs: [siteConfig.Telegram],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Минск',
      addressRegion: 'Минская область',
      addressCountry: 'BY',
    },
    areaServed: { '@type': 'City', name: 'Минск' },
    priceRange: '$$',
    openingHours: 'Mo-Su 00:00-24:00',
    image: 'https://spectrclean.by/images/covers/hero-main.webp',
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
) {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Service',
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
