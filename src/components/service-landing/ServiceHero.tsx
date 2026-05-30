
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
    <section className="relative py-20 md:py-32 text-center">
        
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 container-custom max-w-4xl mx-auto"
        >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-on-surface">{h1}</h1>
            <p className="text-lg text-on-surface-variant mb-8 max-w-2xl mx-auto">
                {service.offer}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href={hero.cta1.path} className="inline-flex items-center justify-center rounded-none bg-primary text-on-primary px-8 py-4 font-label-caps text-label-caps uppercase tracking-widest hover:bg-on-primary hover:text-primary smooth-transition shadow-lg">
                    {hero.cta1.text}
                </Link>
                <a href={`tel:${contacts.phone}`} className="inline-flex items-center justify-center rounded-none border border-primary text-primary px-8 py-4 font-label-caps text-label-caps uppercase tracking-widest hover:bg-primary hover:text-on-primary smooth-transition">
                    <Phone className="w-4 h-4 mr-2" /> {contacts.phone}
                </a>
            </div>
             <p className="mt-8 text-3xl font-bold text-primary">{service.priceFrom}</p>
        </motion.div>
    </section>
  );
}
