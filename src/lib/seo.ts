import { siteConfig } from '@/content/site'

interface AreaServedInput {
  district?: string
  streetAddress?: string
  postalCode?: string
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
    url: 'https://spectrclean.by',
    description: siteConfig.description,
    telephone: '+375291869888',
    email: 'info@spectrclean.by',
    sameAs: [
      siteConfig.Telegram,
    ],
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

export function generateServiceSchema(service: any) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.metaDescription,
    provider: {
      '@type': 'LocalBusiness',
      name: siteConfig.name,
      url: 'https://spectrclean.by',
    },
    areaServed: {
      '@type': 'City',
      name: 'Минск'
    }
  }
}

export function generateCleaningServiceSchema(service: {
  title: string
  metaDescription: string
  priceRange?: string
  slug?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CleaningService',
    name: service.title,
    description: service.metaDescription,
    url: service.slug ? `https://spectrclean.by/services/${service.slug}` : 'https://spectrclean.by',
    provider: {
      '@type': 'LocalBusiness',
      name: siteConfig.name,
      telephone: '+375291869888',
      url: 'https://spectrclean.by',
    },
    areaServed: {
      '@type': 'City',
      name: 'Минск',
    },
    ...(service.priceRange ? { priceRange: service.priceRange } : {}),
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
