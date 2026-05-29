
'use client'

import { useState } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle, Factory, Utensils, Server } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { BentoGrid, BentoGridItem } from '@/components/ui/bento-grid';
import { motion, AnimatePresence } from 'framer-motion';

// Metadata would be exported from a parent Server Component

const specDetails = [
  {
    id: 'food',
    title: 'Клининг пищевого производства',
    badge: 'Пищевая промышленность',
    forWho: 'Кондитерские цеха, молочные заводы, мясопереработка, пекарни, кафе и рестораны.',
    description: 'Полное соответствие санитарным нормам и стандартам HACCP. Используем сертифицированную химию с пищевым допуском и применяем цветовую кодировку инвентаря для предотвращения перекрестного загрязнения.',
    features: [
      'Химия с пищевым допуском',
      'Цветовая кодировка инвентаря',
      'Работа по HACCP-протоколу',
      'Акты дезинфекции для СЭС',
      'Персонал с допусками',
    ],
    icon: Utensils,
    serviceSlug: 'klining-pischevogo-proizvodstva',
  },
  {
    id: 'server',
    title: 'Клининг серверных и ЦОД',
    badge: 'ИТ-инфраструктура',
    forWho: 'ЦОД, серверные комнаты, аппаратные, телекоммуникационные узлы.',
    description: 'Антистатическая уборка для чувствительного оборудования. Применяем HEPA-фильтрацию (до H14) для контроля мелкодисперсной пыли и работаем по внутренним регламентам клиента, включая NDA.',
    features: [
      'Антистатическое оборудование',
      'HEPA-фильтрация до H14',
      'Работа без остановки оборудования',
      'Документирование по регламенту',
      'Персонал с NDA и допуском',
    ],
    icon: Server,
    serviceSlug: null,
  },
  {
    id: 'industrial',
    title: 'Промышленный клининг',
    badge: 'Промышленные объекты',
    forWho: 'Склады, логистические центры, производственные цеха, ангары.',
    description: 'Комплексный клининг промышленных объектов. Используем мощную спецтехнику, промышленных альпинистов для высотных работ и работаем в ночные смены, чтобы не мешать производственному процессу.',
    features: [
      'Комплексный аудит загрязнений',
      'Промышленное оборудование',
      'Промышленный альпинизм',
      'Работа в ночные смены',
      'Мойка полов спецтехникой',
    ],
    icon: Factory,
    serviceSlug: 'promyshlennyj-klining',
  },
];

export default function SpecializationPage() {
  const [activeSpec, setActiveSpec] = useState(specDetails[0]);

  return (
    <div className="bg-black text-white">
      <div className="container-custom py-10 md:py-20">
        <Breadcrumbs items={[{ label: 'Отраслевые решения' }]} className="mb-8" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Отраслевые решения</h1>
          <p className="text-lg text-neutral-400 max-w-3xl">
            Узкоспециализированный клининг для объектов с особыми требованиями: пищевые производства, серверные, промышленные цеха.
          </p>
        </motion.div>

        <div className="flex flex-wrap gap-4 my-12">
          {specDetails.map((spec) => (
            <motion.button
              key={spec.id}
              onClick={() => setActiveSpec(spec)}
              className={`flex items-center gap-3 px-5 py-3 rounded-full text-base font-semibold transition-all border ${activeSpec.id === spec.id ? 'bg-white text-black border-white' : 'bg-transparent text-white border-white/20 hover:bg-white/10'}`}
            >
              <spec.icon className={`w-5 h-5 ${activeSpec.id === spec.id ? 'text-emerald-400' : ''}`} />
              {spec.title}
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeSpec.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              <div className="lg:col-span-1 p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
                <h2 className="text-2xl font-bold mb-3">{activeSpec.title}</h2>
                <p className="text-neutral-400 mb-6">{activeSpec.description}</p>
                <p className="text-sm text-neutral-500 uppercase tracking-wider mb-2">Для кого</p>
                <p className="font-semibold text-neutral-300 mb-8">{activeSpec.forWho}</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link href="/quote" className="inline-flex items-center justify-center rounded-full bg-white text-black px-6 py-3 font-semibold hover:bg-neutral-200 transition-colors whitespace-nowrap">
                    Запросить КП
                  </Link>
                  {activeSpec.serviceSlug && (
                    <Link href={`/services/${activeSpec.serviceSlug}`} className="inline-flex items-center justify-center rounded-full bg-white/10 text-white border border-white/20 px-6 py-3 font-semibold hover:bg-white/20 transition-colors whitespace-nowrap">
                      Подробнее об услуге
                    </Link>
                  )}
                </div>
              </div>
              <div className="lg:col-span-2">
                <BentoGrid className="auto-rows-auto">
                  {activeSpec.features.map((feature, i) => (
                    <BentoGridItem
                      key={i}
                      title={feature}
                      className="border border-white/10 bg-white/5 backdrop-blur-sm min-h-[8rem] flex items-center justify-center p-4"
                      icon={<CheckCircle className="w-6 h-6 text-green-400" />}
                    />
                  ))}
                </BentoGrid>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="bg-white/5 py-16 md:py-24">
        <div className="container-custom">
           <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Почему это важно?</h2>
                <p className="text-neutral-400 max-w-2xl mx-auto">Стандартная уборка не удовлетворяет требованиям регуляторов и не устраняет отраслевые риски. Наш подход — это безопасность и соответствие стандартам.</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                {[
                  { title: 'Специализированная химия', text: 'Составы для пищевых поверхностей, антистатики для электроники, промышленные деграссеры для оборудования.' },
                  { title: 'Обученный персонал', text: 'HACCP для пищевого производства, ESD-методики для серверных, работа в СИЗОД для промышленных объектов.' },
                  { title: 'Регуляторная документация', text: 'Карты HACCP, акты дезинфекции, журналы уборки, допуски персонала — всё, что требует СЭС, Госстандарт или внутренние регламенты.' },
                ].map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
                      className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm"
                    >
                        <h3 className="font-semibold text-lg text-white mb-2">{item.title}</h3>
                        <p className="text-sm text-neutral-400">{item.text}</p>
                    </motion.div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
}
