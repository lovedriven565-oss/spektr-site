import { serviceLandings } from '@/content/serviceLandings';
import { locations } from '@/content/locations';
import { getReviewsForPage } from '@/content/reviews';
import { generateLocalBusinessSchema, generateServiceSchema } from '@/lib/seo';
import { notFound } from 'next/navigation';
import ServiceHero from '@/components/service-landing/ServiceHero';
import ServiceBenefits from '@/components/service-landing/ServiceBenefits';
import ServiceIncludes from '@/components/service-landing/ServiceIncludes';
import PriceFactors from '@/components/service-landing/PriceFactors';
import ServicePricingTable from '@/components/service-landing/ServicePricingTable';
import ServiceCases from '@/components/service-landing/ServiceCases';
import ServiceFAQ from '@/components/service-landing/ServiceFAQ';
import ServiceCrossLinks from '@/components/service-landing/ServiceCrossLinks';
import ServiceCTA from '@/components/service-landing/ServiceCTA';
import ServiceBeforeAfter from '@/components/service-landing/ServiceBeforeAfter';
import ServiceGallery from '@/components/service-landing/ServiceGallery';

export async function generateStaticParams() {
  const paths: { city: string; service: string }[] = [];
  for (const location of locations) {
    if (location.type === 'city') {
      for (const service of serviceLandings) {
        paths.push({ city: location.slug, service: service.slug });
      }
    }
  }
  return paths;
}

export async function generateMetadata({ params }: { params: { city: string; service: string } }) {
  const location = locations.find((l) => l.slug === params.city);
  const service = serviceLandings.find((s) => s.slug === params.service);

  if (!location || !service) {
    return { title: 'Страница не найдена', description: 'Запрошенная страница не существует.' };
  }

  const title = `${service.title} в ${location.name_prepositional} — Услуги SPEKTR`;
  const description = `Профессиональные услуги по ${service.title_genitive.toLowerCase()} в ${
    location.name_prepositional
  }. ${service.metaDescription}`;
  const url = `https://spectrclean.by/${params.city}/${params.service}`;

  const reviews = getReviewsForPage(location.slug, service.slug);
  let aggregateRatingJson;
  if (reviews.length > 0) {
    const totalRating = reviews.reduce((acc, review) => acc + review.ratingValue, 0);
    const averageRating = (totalRating / reviews.length).toFixed(1);
    aggregateRatingJson = {
      '@type': 'AggregateRating',
      ratingValue: averageRating,
      reviewCount: reviews.length,
    };
  }

  const localBusinessJsonLd = generateLocalBusinessSchema(location);
  const serviceJsonLd = generateServiceSchema(service, location, aggregateRatingJson);

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'SPEKTR',
      images: [
        {
          url: 'https://spectrclean.by/images/og-image.png',
          width: 1200,
          height: 630,
          alt: 'SPEKTR Cleaning Services',
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['https://spectrclean.by/images/og-image.png'],
    },
    'script:ld+json': [localBusinessJsonLd, serviceJsonLd],
  };
}

const CityServicePage = ({ params }: { params: { city: string; service: string } }) => {
  const { city, service } = params;

  const serviceData = serviceLandings.find((s) => s.slug === service);
  const locationData = locations.find((l) => l.slug === city);

  if (!serviceData || !locationData || locationData.type !== 'city') {
    return notFound();
  }

  return (
    <div>
      <ServiceHero service={serviceData} location={locationData} />
      <ServiceBenefits service={serviceData} location={locationData} />
      <ServiceIncludes service={serviceData} />
      <PriceFactors service={serviceData} />
      {serviceData.prices && <ServicePricingTable service={serviceData} location={locationData} />}
      <ServiceCases service={serviceData} />
      {serviceData.beforeAfter && <ServiceBeforeAfter service={serviceData} />}
      {serviceData.gallery && <ServiceGallery service={serviceData} />}
      <ServiceFAQ service={serviceData} />
      <ServiceCrossLinks location={locationData} currentServiceSlug={serviceData.slug} />
      <ServiceCTA service={serviceData} location={locationData} />
    </div>
  );
};

export default CityServicePage;