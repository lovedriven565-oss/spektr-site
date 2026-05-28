
import { locations } from '@/content/locations';
import { serviceLandings } from '@/content/serviceLandings';
import { generateLocalBusinessSchema } from '@/lib/seo';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import AnimateOnScroll from '@/components/AnimateOnScroll';
import { motion } from 'framer-motion';

export async function generateStaticParams() {
  return locations.filter((l) => l.type === 'city').map((location) => ({ city: location.slug }));
}

export async function generateMetadata({ params }: { params: { city: string } }) {
  const location = locations.find((l) => l.slug === params.city && l.type === 'city');
  if (!location) {
    return { title: 'Регион не найден' };
  }
  return {
    title: location.metaTitle,
    description: location.metaDescription,
    alternates: {
      canonical: `https://spectrclean.by/${location.slug}`,
    },
  };
}

const CityHubPage = ({ params }: { params: { city: string } }) => {
  const locationData = locations.find((l) => l.slug === params.city && l.type === 'city');

  if (!locationData) {
    return notFound();
  }

  const localBusinessJsonLd = generateLocalBusinessSchema(locationData);

  const popularServices = locationData.popularServices
    .map((slug) => serviceLandings.find((s) => s.slug === slug))
    .filter(Boolean) as typeof serviceLandings;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <div className="bg-white">
        {/* Hero Section */}
        <section className="hero-gradient py-16 md:py-24">
          <div className="container-custom text-center">
            <AnimateOnScroll>
              <MapPin className="w-12 h-12 text-white/50 mx-auto mb-4" />
              <h1 className="text-3xl md:text-5xl font-bold mb-6 gradient-text tracking-widest">{locationData.h1}</h1>
              <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-8">
                {locationData.shortDescription}
              </p>
            </AnimateOnScroll>
          </div>
        </section>

        <div className="section-divider" />

        {/* Popular Services Section */}
        <section className="py-16 md:py-20">
          <AnimateOnScroll>
            <div className="container-custom">
              <h2 className="text-2xl md:text-3xl font-bold mb-8 text-slate-900 text-center">
                Популярные услуги в {locationData.name_prepositional}
              </h2>
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {popularServices.map((service) => (
                  <motion.div key={service.slug} variants={itemVariants}>
                    <Link
                      href={`/${locationData.slug}/${service.slug}`}
                      className="group flex flex-col h-full bg-white rounded-2xl border border-slate-200/60 p-6 hover:border-primary-dark/20 hover:shadow-md hover:shadow-primary-dark/10 transition-all duration-300"
                    >
                      <h3 className="text-lg font-semibold text-slate-900 group-hover:text-primary-dark transition leading-tight mb-2">
                        {service.h1}
                      </h3>
                      <p className="text-sm text-slate-600 mb-4 flex-grow leading-relaxed">{service.offer}</p>
                      <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-primary font-bold text-lg">{service.priceFrom}</span>
                        <span className="inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:text-primary-dark transition-colors">
                          Подробнее
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </AnimateOnScroll>
        </section>

        <div className="section-divider" />

        {/* About Section */}
        <section className="py-16 md:py-20 bg-slate-50/50">
          <AnimateOnScroll>
            <div className="container-custom max-w-3xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Работаем в {locationData.name_prepositional}</h2>
              <p className="text-slate-600 leading-relaxed">{locationData.fullDescription}</p>
            </div>
          </AnimateOnScroll>
        </section>
      </div>
    </>
  );
};

export default CityHubPage;
