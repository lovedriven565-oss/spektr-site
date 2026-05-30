
"use client";

import { Check } from 'lucide-react';
import type { ServiceLanding } from '@/content/serviceLandings';
import { motion } from 'framer-motion';

interface ServiceIncludesProps {
  service: ServiceLanding;
}

export default function ServiceIncludes({ service }: ServiceIncludesProps) {
  return (
    <section className="py-16 md:py-24 bg-surface">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
            className="text-center"
           >
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-on-surface">Что входит в услугу «{service.title}»</h2>
                <p className="text-on-surface-variant mb-12">Мы выполняем полный комплекс работ для достижения идеальной чистоты.</p>
            </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {service.includes.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="flex items-center bg-surface-container rounded-xl p-4 border border-border-subtle">
                <Check className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                <span className="text-on-surface">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
