
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Phone } from 'lucide-react';
import type { ServiceLanding } from '@/content/serviceLandings';
import type { Location } from '@/content/locations';
import { contacts, hero } from '@/content/site';
import { motion } from 'framer-motion';

interface ServiceHeroProps {
  service: ServiceLanding;
  location: Location;
}

export default function ServiceHero({ service, location }: ServiceHeroProps) {
  const h1 = `${service.h1} в ${location.name_prepositional}`;

  return (
    <section className="relative h-[70vh] md:h-[80vh] flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
            <Image
                src={`/images/services/${service.slug}.webp`}
                alt={h1}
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6">{h1}</h1>
            <p className="text-lg text-neutral-300 mb-8 max-w-2xl mx-auto">
                {service.offer}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href={hero.cta1.path} className="inline-flex items-center justify-center rounded-full bg-white text-black px-8 py-4 font-semibold hover:bg-neutral-200 transition-colors shadow-lg">
                    {hero.cta1.text}
                </Link>
                <a href={`tel:${contacts.phone}`} className="inline-flex items-center justify-center rounded-full bg-white/10 text-white border border-white/20 px-8 py-4 font-semibold hover:bg-white/20 transition-colors">
                    <Phone className="w-4 h-4 mr-2" /> {contacts.phone}
                </a>
            </div>
             <p className="mt-8 text-3xl font-bold text-white">{service.priceFrom}</p>
        </motion.div>
    </section>
  );
}
