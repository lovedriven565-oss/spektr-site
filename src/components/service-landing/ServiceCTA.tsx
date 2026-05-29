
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
    <section className="relative py-20 md:py-32 border-t border-white/10">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-transparent backdrop-blur-sm"/>
        <div className="container-custom relative z-10 text-center max-w-3xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Готовы навести порядок в {location.name_prepositional}?</h2>
                <p className="text-lg text-neutral-300 mb-10">
                    Оставьте заявку, и мы рассчитаем стоимость уборки для вашего объекта.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href={hero.cta1.path} className="inline-flex items-center justify-center rounded-full bg-white text-black px-8 py-4 font-semibold hover:bg-neutral-200 transition-colors shadow-lg">
                        {hero.cta1.text} <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                    <a href={mailtoLink} className="inline-flex items-center justify-center rounded-full bg-white/10 text-white border border-white/20 px-8 py-4 font-semibold hover:bg-white/20 transition-colors">
                        <Mail className="w-4 h-4 mr-2" /> Написать на email
                    </a>
                </div>
            </motion.div>
        </div>
    </section>
  );
}
