
"use client";

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { serviceLandings } from '@/content/serviceLandings';
import type { Location } from '@/content/locations';
import { motion } from 'framer-motion';

interface ServiceCrossLinksProps {
  location: Location;
  currentServiceSlug: string;
}

export default function ServiceCrossLinks({ location, currentServiceSlug }: ServiceCrossLinksProps) {
  const relatedServices = serviceLandings
    .filter((s) => s.slug !== currentServiceSlug)
    .sort(() => 0.5 - Math.random()) // shuffle
    .slice(0, 3);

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
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-on-surface">Другие наши услуги в {location.name_prepositional}</h2>
            <p className="text-on-surface-variant mb-12">Профессиональные клининговые решения для коммерческих и частных объектов любой сложности.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((s, i) => (
              <motion.div 
                key={s.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link href={`/${location.slug}/${s.slug}`} className="group block p-6 rounded-2xl border border-border-subtle bg-surface-container hover:border-primary-container transition-all h-full">
                    <h3 className="text-lg font-bold text-on-surface group-hover:text-primary-container transition mb-3">
                      {s.title}
                    </h3>
                    <p className="text-on-surface-variant text-sm mb-4 line-clamp-3 flex-grow">{s.metaDescription}</p>
                    <div className="pt-4 border-t border-border-subtle flex items-center justify-between mt-auto">
                        <span className="text-sm font-semibold text-on-surface">{s.priceFrom}</span>
                        <span className="text-primary font-semibold flex items-center gap-1.5 text-sm">
                            Подробнее <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </span>
                    </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
