
"use client";

import Link from 'next/link';
import { hero } from '@/content/site';
import type { ServiceLanding } from '@/content/serviceLandings';
import type { Location } from '@/content/locations';
import { motion } from 'framer-motion';
import { ArrowRight, Send } from 'lucide-react';

interface ServicePricingTableProps {
  service: ServiceLanding;
  location: Location;
}

export default function ServicePricingTable({ service, location }: ServicePricingTableProps) {
  if (!service.prices || service.prices.length === 0) return null;

  return (
    <section className="py-16 md:py-24 bg-surface">
      <div className="container-custom">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-on-surface">Стоимость услуги в {location.name_prepositional}</h2>
            <p className="text-on-surface-variant mb-12">Ориентировочные цены в BYN. Точный расчёт — после аудита объекта.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {service.prices.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="p-6 rounded-2xl border border-border-subtle bg-surface-container flex flex-col"
              >
                <h3 className="font-bold text-lg text-on-surface">{p.service}</h3>
                {p.note && <p className="text-sm text-on-surface-variant mt-1">{p.note}</p>}
                <div className="flex items-end justify-between mt-6 flex-grow">
                    <div>
                        <div className="text-3xl font-black text-primary leading-none">{p.price}</div>
                        <div className="text-xs text-on-surface-variant font-bold uppercase mt-1 tracking-tight">{p.unit}</div>
                    </div>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-12 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href={hero.cta1.path} className="inline-flex items-center justify-center rounded-none bg-primary text-on-primary px-8 py-4 font-label-caps text-label-caps uppercase tracking-widest hover:bg-on-primary hover:text-primary smooth-transition shadow-lg">
                {hero.cta1.text} <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link href="/prices" className="inline-flex items-center justify-center rounded-none border border-primary text-primary px-8 py-4 font-label-caps text-label-caps uppercase tracking-widest hover:bg-primary hover:text-on-primary smooth-transition">
                Все цены
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
