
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
