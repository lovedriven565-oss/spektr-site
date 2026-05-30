
"use client";

import type { ServiceLanding } from '@/content/serviceLandings';
import { BentoGrid, BentoGridItem } from '@/components/ui/bento-grid';
import { motion } from 'framer-motion';

interface PriceFactorsProps {
  service: ServiceLanding;
}

export default function PriceFactors({ service }: PriceFactorsProps) {
  return (
    <section className="py-16 md:py-24 bg-surface text-on-surface">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Что влияет на стоимость</h2>
            <p className="text-on-surface-variant mb-12">Мы формируем цену прозрачно, учитывая все особенности вашего объекта.</p>
          </motion.div>
          <BentoGrid className="auto-rows-auto">
            {service.priceFactors.map((f, i) => (
              <BentoGridItem
                key={i}
                title={f}
                icon={<span className="text-2xl font-bold text-primary">{String(i + 1).padStart(2, '0')}</span>}
                className="border border-border-subtle bg-surface-container lg:col-span-1"
              />
            ))}
          </BentoGrid>
           <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-12 p-6 rounded-2xl bg-surface-container border border-border-subtle text-center"
          >
            <p className="text-on-surface-variant">
              Точная стоимость формируется после бесплатного аудита объекта. Менеджер выезжает в течение 24 часов.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
