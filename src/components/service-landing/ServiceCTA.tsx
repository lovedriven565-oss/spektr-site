
"use client";

import Link from 'next/link';
import { Mail, ArrowRight } from 'lucide-react';
import { hero, contacts } from '@/content/site';
import type { ServiceLanding } from '@/content/serviceLandings';
import type { Location } from '@/content/locations';
import { motion } from 'framer-motion';

interface ServiceCTAProps {
  service: ServiceLanding;
  location: Location;
}

export default function ServiceCTA({ service, location }: ServiceCTAProps) {
  const h1 = `${service.h1} в ${location.name_prepositional}`;
  const mailtoLink = `mailto:${contacts.email}?subject=${encodeURIComponent(`Запрос КП — ${h1}`)}&body=${encodeURIComponent(`Добрый день!\n\nИнтересует услуга: ${h1}\n\nТип объекта: \nАдрес/район: ${location.name}\nПлощадь (м²): \nДополнительная информация: \n\nКонтактные данные:\nИмя: \nТелефон: \n\nС уважением,`)}`;

  return (
    <section className="relative py-20 md:py-32 bg-primary-container text-on-primary-container">
        
        <div className="container-custom relative z-10 text-center max-w-3xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Готовы навести порядок в {location.name_prepositional}?</h2>
                <p className="text-lg text-on-primary-container/80 mb-10">
                    Оставьте заявку, и мы рассчитаем стоимость уборки для вашего объекта.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href={hero.cta1.path} className="inline-flex items-center justify-center rounded-none bg-primary text-on-primary px-8 py-4 font-label-caps text-label-caps uppercase tracking-widest hover:bg-on-primary hover:text-primary smooth-transition shadow-lg">
                        {hero.cta1.text} <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                    <a href={mailtoLink} className="inline-flex items-center justify-center rounded-none bg-on-primary text-primary px-8 py-4 font-label-caps text-label-caps uppercase tracking-widest hover:bg-primary hover:text-on-primary smooth-transition">
                        <Mail className="w-4 h-4 mr-2" /> Написать на email
                    </a>
                </div>
            </motion.div>
        </div>
    </section>
  );
}
