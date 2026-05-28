import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { serviceLandings } from '@/content/serviceLandings'
import { locations } from '@/content/locations'
import { generateServiceSchema } from '@/lib/seo'

// New Service Landing Components
import ServiceHero from '@/components/service-landing/ServiceHero'
import ServiceBenefits from '@/components/service-landing/ServiceBenefits'
import ServiceIncludes from '@/components/service-landing/ServiceIncludes'
import PriceFactors from '@/components/service-landing/PriceFactors'
import ServicePricingTable from '@/components/service-landing/ServicePricingTable'
import CostCalculator from '@/components/CostCalculator'
import ServiceCases from '@/components/service-landing/ServiceCases'
import ServiceBeforeAfter from '@/components/service-landing/ServiceBeforeAfter'
import ServiceGallery from '@/components/service-landing/ServiceGallery'
import ServiceFAQ from '@/components/service-landing/ServiceFAQ'
import ReviewsSection from '@/components/ReviewsSection'
import ServiceCrossLinks from '@/components/service-landing/ServiceCrossLinks'
import ServiceCTA from '@/components/service-landing/ServiceCTA'
import Breadcrumbs from '@/components/Breadcrumbs'
import ContentBlockMapper from '@/components/ContentBlockMapper'

const defaultLocation = locations.find(l => l.slug === 'minsk')!

interface Props {
  params: { slug: string }
}

const serviceSlugToPricingId: Record<string, string> = {
  'uborka-ofisov-na-kontrakte': 'contract',
  'generalnaya-uborka': 'general',
  'uborka-posle-stroitelstva': 'post-construction',
  'myte-okon-i-vitrin': 'windows',
  'mehanizirovannaya-uborka-polov': 'floors',
  'uborka-parkingov': 'industrial',
  'uborka-skladov': 'warehouse',
  'moyka-magazinov': 'shops',
  'chistka-basseinov': 'pool',
  'klining-pischevogo-proizvodstva': 'food',
  'himchistka-mebeli-i-kovrov': 'furniture',
  'promyshlennyj-klining': 'industrial',
  'vysotnyj-klining': 'windows',
}

export function generateStaticParams() {
  return serviceLandings.map(s => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = serviceLandings.find(s => s.slug === params.slug)
  if (!service) return {}
  return {
    title: service.title,
    description: service.metaDescription,
    alternates: { canonical: `https://spectrclean.by/services/${service.slug}` },
    openGraph: {
      title: service.title,
      description: service.metaDescription,
      type: 'website',
      locale: 'ru_BY',
      siteName: 'SPEKTR Cleaning',
    },
  }
}

export default function ServicePage({ params }: Props) {
  const service = serviceLandings.find(s => s.slug === params.slug)
  if (!service) notFound()

  const serviceSchema = generateServiceSchema(service, defaultLocation)
  const defaultServiceId = serviceSlugToPricingId[service.slug]

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <Breadcrumbs items={[
        { label: 'Главная', href: '/' },
        { label: 'Услуги', href: `/services` },
        { label: service.title },
      ]} />

      {/* New data-driven renderer */}
      {service.contentBlocks && service.contentBlocks.length > 0 ? (
        <div className="p-4 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <ContentBlockMapper service={service} />
      </div>
      ) : (
        <>
          {/* Fallback to old procedural layout if contentBlocks are not defined */}
          <ServiceHero service={service} location={defaultLocation} />
          <div className="section-divider" />
          <ServiceBenefits service={service} location={defaultLocation} />
          <div className="section-divider" />
          <ServiceIncludes service={service} />
          <div className="section-divider" />
          <PriceFactors service={service} />
          <div className="section-divider" />
          <ServicePricingTable service={service} location={defaultLocation} />
          
          <section className="py-16 md:py-20">
            <div className="container-custom">
              <div className="max-w-3xl mx-auto">
                <div className="text-center mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold mb-3">Расчёт стоимости онлайн</h2>
                  <p className="text-slate-500">Укажите площадь и параметры — получите ориентировочную цену за 10 секунд</p>
                </div>
                <CostCalculator location={defaultLocation} defaultServiceId={defaultServiceId || service.slug} />
              </div>
            </div>
          </section>
          
          <div className="section-divider" />
          <ServiceCases service={service} />
          <div className="section-divider" />
          <ServiceBeforeAfter service={service} />
          <div className="section-divider" />
          <ServiceGallery service={service} />
          <div className="section-divider" />
          <ServiceFAQ service={service} />
          <div className="section-divider" />
          <ReviewsSection 
            locationSlug={defaultLocation.slug} 
            serviceSlug={service.slug} 
            locationName={defaultLocation.name_prepositional} 
          />
          <div className="section-divider" />
          <ServiceCrossLinks location={defaultLocation} currentServiceSlug={service.slug} />
          <div className="section-divider" />
          <ServiceCTA service={service} location={defaultLocation} />
        </>
      )}
    </div>
  )
}
