import { siteConfig } from '@/content/site'

export function generateLocalBusinessSchema() {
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
    },
    areaServed: [
      { '@type': 'City', name: 'Минск' },
      { '@type': 'AdministrativeArea', name: 'Минская область' },
    ],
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
