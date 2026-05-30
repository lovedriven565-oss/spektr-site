
"use client";

import type { ServiceLanding } from '@/content/serviceLandings';
import { BentoGrid, BentoGridItem } from '@/components/ui/bento-grid';
import { motion } from 'framer-motion';

interface ServiceCasesProps {
  service: ServiceLanding;
}

export default function ServiceCases({ service }: ServiceCasesProps) {
  return (
    <section className="py-16 md:py-24 bg-surface text-on-surface">
      <div className="container-custom">
        <div className="max-w-5xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5 }}
                className="text-center"
            >
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Примеры выполненных работ</h2>
                <p className="text-on-surface-variant mb-12">Кейсы, демонстрирующие наш подход и результаты.</p>
            </motion.div>
            <BentoGrid className="auto-rows-auto">
                {service.cases.map((c, i) => (
                <BentoGridItem
                    key={i}
                    title={`Кейс #${i + 1}`}
                    description={c.result}
                    className="border border-border-subtle bg-surface-container backdrop-blur-sm lg:col-span-1"
                    footer={
                        <div className="grid grid-cols-3 gap-4 text-xs mt-4 pt-4 border-t border-border-subtle">
                            <div>
                                <p className="text-on-surface-variant uppercase tracking-wider">Объект</p>
                                <p className="font-semibold text-on-surface">{c.area}</p>
                            </div>
                             <div>
                                <p className="text-on-surface-variant uppercase tracking-wider">Сроки</p>
                                <p className="font-semibold text-on-surface">{c.time}</p>
                            </div>
                             <div>
                                <p className="text-on-surface-variant uppercase tracking-wider">Бригада</p>
                                <p className="font-semibold text-on-surface">{c.team}</p>
                            </div>
                        </div>
                    }
                />
                ))}
          </BentoGrid>
        </div>
      </div>
    </section>
  );
}
