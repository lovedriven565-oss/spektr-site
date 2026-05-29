
"use client";

import { locations } from '@/content/locations';
import { serviceLandings } from '@/content/serviceLandings';
import { generateLocalBusinessSchema } from '@/lib/seo';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, MapPin } from 'lucide-react';
import { BentoGrid, BentoGridItem } from '@/components/ui/bento-grid';
import { motion } from 'framer-motion';

const CityHubPageClient = ({ params }: { params: { city: string } }) => {
  const locationData = locations.find((l) => l.slug === params.city && l.type === 'city');

  if (!locationData) {
    return notFound();
  }

  const localBusinessJsonLd = generateLocalBusinessSchema(locationData);

  const popularServices = locationData.popularServices
    .map((slug) => serviceLandings.find((s) => s.slug === slug))
    .filter(Boolean) as typeof serviceLandings;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <div className="bg-black text-white">
        <div className="relative h-[60vh] md:h-[70vh] flex items-center justify-center text-center overflow-hidden">
            <div className="absolute inset-0 z-0">
                <Image
                    src={`/images/cities/${locationData.slug}.webp`}
                    alt={`Клининг в ${locationData.name_prepositional}`}
                    fill
                    priority
                    className="object-cover object-center opacity-30"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
            </div>
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 container-custom max-w-4xl mx-auto"
            >
                <MapPin className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
                <h1 className="text-4xl md:text-6xl font-bold mb-6">{locationData.h1}</h1>
                <p className="text-lg text-neutral-300 mb-8 max-w-2xl mx-auto">
                    {locationData.shortDescription}
                </p>
                <Link href="/quote" className="inline-flex items-center justify-center rounded-full bg-white text-black px-8 py-4 font-semibold hover:bg-neutral-200 transition-colors shadow-lg">
                    Рассчитать стоимость
                </Link>
            </motion.div>
        </div>

        <div className="container-custom py-16 md:py-24">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
                    Популярные услуги в {locationData.name_prepositional}
                </h2>
                <p className="text-neutral-400 text-center mb-12 max-w-2xl mx-auto">Мы предлагаем полный спектр клининговых услуг для частных и корпоративных клиентов.</p>
            </motion.div>
            <BentoGrid className="auto-rows-auto">
                {popularServices.map((service, i) => (
                    <BentoGridItem
                        key={service.slug}
                        title={service.h1}
                        description={service.offer}
                        className={`border border-white/10 bg-white/5 backdrop-blur-sm ${i < 2 ? 'lg:col-span-2' : 'lg:col-span-1'}`}
                        footer={
                            <Link href={`/${locationData.slug}/${service.slug}`} className="text-emerald-400 font-semibold flex items-center gap-1.5 mt-4">
                                Подробнее <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                        }
                    />
                ))}
            </BentoGrid>
        </div>

        <div className="bg-white/5 py-16 md:py-24">
            <div className="container-custom max-w-3xl mx-auto text-center">
                 <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Работаем в {locationData.name_prepositional}</h2>
                    <div className="prose prose-invert text-neutral-300 mx-auto">
                        <p>{locationData.fullDescription}</p>
                    </div>
                </motion.div>
            </div>
        </div>
      </div>
    </>
  );
};

export default CityHubPageClient;
