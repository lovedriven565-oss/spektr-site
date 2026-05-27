
import { contacts, siteConfig } from '@/content/site'
import type { Location } from '@/content/locations'
import type { ServiceLanding } from '@/content/serviceLandings'

/**
 * SEO Engine v2.0 - Динамическая генерация JSON-LD для мульти-региональной архитектуры
 */

/**
 * Генерирует JSON-LD для LocalBusiness.
 * Для каждого города создается своя уникальная сущность LocalBusiness.
 * @param location - Объект текущей локации
 */
export function generateLocalBusinessJsonLd(location: Location) {
  const address = {
    '@type': 'PostalAddress',
    addressLocality: location.schemaAddress.city,
    addressCountry: 'BY',
    ...(location.schemaAddress.district && { streetAddress: location.schemaAddress.district }),
  }

  const areaServed = [
    {
      '@type': 'City',
      name: location.name,
    },
    {
      '@type': 'AdministrativeArea',
      name: `${location.name}ская область`,
    },
  ]

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService', // Более точный тип, чем LocalBusiness
    '@id': `${siteConfig.url}/${location.slug}`,
    name: `${siteConfig.name} в ${location.name_prepositional}`,
    url: `${siteConfig.url}/${location.slug}`,
    telephone: contacts.phone,
    email: contacts.email,
    address,
    areaServed,
    image: `${siteConfig.url}/images/covers/hero-main.webp`,
    priceRange: 'BYN',
    openingHours: 'Mo-Su 00:00-24:00',
  }
}

/**
 * Генерирует JSON-LD для конкретной услуги (Service).
 * @param service - Объект услуги
 * @param location - Объект локации
 * @param aggregateRating - Объект AggregateRating из компонента отзывов
 */
export function generateServiceJsonLd(
  service: ServiceLanding,
  location: Location,
  aggregateRating?: { '@type': 'AggregateRating', ratingValue: string, reviewCount: number }
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CleaningService', // Максимально точный тип
    serviceType: service.title,
    name: `${service.title} в ${location.name_prepositional}`,
    description: service.metaDescription,
    url: `${siteConfig.url}/${location.slug}/${service.slug}`,
    provider: {
      '@type': 'ProfessionalService',
      '@id': `${siteConfig.url}/${location.slug}`,
      name: `${siteConfig.name} в ${location.name_prepositional}`,
    },
    areaServed: {
      '@type': 'City',
      name: location.name,
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'BYN',
      price: service.priceFrom.replace(/[^0-9.]/g, ''), // Извлекаем число из строки "от X BYN/м²"
      url: `${siteConfig.url}/${location.slug}/${service.slug}`,
    },
    ...(aggregateRating && { aggregateRating }),
  }
}

/**
 * Генерирует JSON-LD для навигационной цепочки (хлебных крошек).
 * @param items - Массив элементов для крошек
 */
export function generateBreadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.url}`,
    })),
  }
}

/* ────────────────────────────────────────────────────────────────
   Обратная совместимость — старые функции, которые используют
   существующие страницы (/, /location/*, /services/*)
   ──────────────────────────────────────────────────────────────── */

interface AreaServedInput {
  district?: string
}

export function generateLocalBusinessSchema(override?: { areaServed?: AreaServedInput }) {
  const areaOverride = override?.areaServed
  const areaServedValue = areaOverride
    ? [
        {
          '@type': 'City',
          name: 'Минск',
          ...(areaOverride.district ? { containsPlace: { '@type': 'District', name: areaOverride.district } } : {}),
        },
        { '@type': 'AdministrativeArea', name: 'Минская область' },
      ]
    : [
        { '@type': 'City', name: 'Минск' },
        { '@type': 'AdministrativeArea', name: 'Минская область' },
      ]

  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    telephone: contacts.phone,
    email: contacts.email,
    sameAs: [siteConfig.Telegram],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Минск',
      addressRegion: 'Минская область',
      addressCountry: 'BY',
      ...(areaOverride?.district ? { addressLocality: areaOverride.district } : {}),
    },
    areaServed: areaServedValue,
    priceRange: 'от 1.10 BYN/м²',
    openingHours: 'Mo-Su 00:00-24:00',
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

export function generateServiceSchema(service: ServiceLanding) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.metaDescription,
    url: `${siteConfig.url}/services/${service.slug}`,
    provider: {
      '@type': 'LocalBusiness',
      name: siteConfig.name,
      url: siteConfig.url,
      telephone: contacts.phone,
    },
    areaServed: {
      '@type': 'City',
      name: 'Минск',
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'BYN',
      url: `${siteConfig.url}/services/${service.slug}`,
    },
  }
}

export function generateCleaningServiceSchema({
  title,
  metaDescription,
  slug,
  priceRange,
}: {
  title: string
  metaDescription: string
  slug: string
  priceRange: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CleaningService',
    name: title,
    description: metaDescription,
    url: `${siteConfig.url}/services/${slug}`,
    provider: {
      '@type': 'LocalBusiness',
      name: siteConfig.name,
      url: siteConfig.url,
      telephone: contacts.phone,
    },
    areaServed: {
      '@type': 'City',
      name: 'Минск',
    },
    priceRange,
  }
}
