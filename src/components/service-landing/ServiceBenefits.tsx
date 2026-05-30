
"use client";

import { Shield, Clock, FileText, Camera, Check } from 'lucide-react';
import type { ServiceLanding } from '@/content/serviceLandings';
import type { Location } from '@/content/locations';
import { BentoGrid, BentoGridItem } from '@/components/ui/bento-grid';
import { motion } from 'framer-motion';

interface ServiceBenefitsProps {
  service: ServiceLanding;
  location: Location;
}

export default function ServiceBenefits({ service, location }: ServiceBenefitsProps) {
    const icons = [Shield, Clock, FileText, Camera, Check];

  return (
    <section className="py-16 md:py-24 bg-surface text-on-surface">
      <div className="container-custom">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Почему выбирают SPEKTR в {location.name_prepositional}</h2>
          <p className="text-on-surface-variant mb-12">Наш подход гарантирует качество, надежность и полное соответствие вашим ожиданиям.</p>
        </motion.div>
        <BentoGrid className="auto-rows-auto">
          {service.benefits.map((b, i) => {
            const Icon = icons[i % icons.length];
            return (
              <BentoGridItem
                key={i}
                title={b}
                icon={<Icon className="h-8 w-8 text-primary" />}
                className="border border-border-subtle bg-surface-container lg:col-span-1"
              />
            );
          })}
        </BentoGrid>
      </div>
    </section>
  );
}
