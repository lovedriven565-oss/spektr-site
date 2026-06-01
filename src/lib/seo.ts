import { siteConfig } from '@/content/site'
import type { Location } from '@/content/locations'
import type { ServiceLanding } from '@/content/serviceLandings'

export function generateLocalBusinessSchema(location: Location) {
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
      addressLocality: location.schemaAddress.city,
      addressRegion: location.schemaAddress.district,
      addressCountry: location.schemaAddress.country,
    },
    areaServed: [
      { '@type': 'City', name: location.schemaAddress.city },
    ],
    priceRange: 'от 1.10 BYN/м²',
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

export function generateServiceSchema(service: ServiceLanding, location?: Location, aggregateRating?: any) {
  const schema: any = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.metaDescription,
    url: `https://spectrclean.by/services/${service.slug}`,
    provider: {
      '@type': 'LocalBusiness',
      name: siteConfig.name,
      url: 'https://spectrclean.by',
    },
  };

  if (location) {
    schema.areaServed = {
      '@type': 'City',
      name: location.name,
    };
  }

  if (aggregateRating) {
    schema.aggregateRating = aggregateRating;
  }
  
  if (service.gallery && service.gallery.length > 0) {
    schema.image = service.gallery.map(image => `https://spectrclean.by${image.src}`);
  } else if (service.beforeAfter && service.beforeAfter.length > 0) {
    schema.image = service.beforeAfter.map(pair => `https://spectrclean.by${pair.after}`);
  }

  return schema;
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
