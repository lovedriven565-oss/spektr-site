
"use client";

import type { ServiceLanding } from '@/content/serviceLandings';
import { BentoGrid, BentoGridItem } from '@/components/ui/bento-grid';
import { motion } from 'framer-motion';

interface PriceFactorsProps {
  service: ServiceLanding;
}

export default function PriceFactors({ service }: PriceFactorsProps) {
  return (
    <section className="py-16 md:py-24 bg-black text-white">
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
            <p className="text-neutral-400 mb-12">Мы формируем цену прозрачно, учитывая все особенности вашего объекта.</p>
          </motion.div>
          <BentoGrid className="auto-rows-auto">
            {service.priceFactors.map((f, i) => (
              <BentoGridItem
                key={i}
                title={f}
                icon={<span className="text-2xl font-bold text-emerald-400">{String(i + 1).padStart(2, '0')}</span>}
                className="border border-white/10 bg-white/5 backdrop-blur-sm lg:col-span-1"
              />
            ))}
          </BentoGrid>
           <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-12 p-6 rounded-2xl bg-white/5 border border-white/10 text-center"
          >
            <p className="text-neutral-300">
              Точная стоимость формируется после бесплатного аудита объекта. Менеджер выезжает в течение 24 часов.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
