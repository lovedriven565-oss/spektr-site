"use client";

import type { Metadata } from 'next';
import Link from 'next/link';
import { FileText, Download, ArrowRight, Shield } from 'lucide-react';
import { BentoGrid, BentoGridItem } from '@/components/ui/bento-grid';
import Breadcrumbs from '@/components/Breadcrumbs';
import { motion } from 'framer-motion';

const docItems = [
    {
        title: 'Реквизиты компании (PDF)',
        description: 'Актуальные реквизиты Спектр для договорного и платёжного контура.',
        icon: <FileText className="h-6 w-6 text-white" />,
        className: 'lg:col-span-1',
    },
    {
        title: 'Типовой договор с гарантией',
        description: 'Стандартный договор с зонами ответственности, чёткими сроками и реакцией на замечания.',
        icon: <Shield className="h-6 w-6 text-white" />,
        className: 'lg:col-span-2',
    },
    {
        title: 'Технологические карты (пример)',
        description: 'Образец маршрутизации клининговых процессов для разных зон объекта.',
        icon: <FileText className="h-6 w-6 text-white" />,
        className: 'lg:col-span-2',
    },
    {
        title: 'Политика контроля качества',
        description: 'Регламент контроля качества и формат отчётности по объекту (по запросу).',
        icon: <Shield className="h-6 w-6 text-white" />,
        className: 'lg:col-span-1',
    },
];

export default function DocumentsPageClient() {
    return (
        <div className="bg-black text-white">
            <div className="container-custom py-10 md:py-20">
                <Breadcrumbs items={[{ label: 'Документы' }]} className="mb-8" />
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">Документы для бизнеса</h1>
                    <p className="text-lg text-neutral-400 max-w-2xl">
                        Всё необходимое для включения SPEKTR в реестр поставщиков, проведения тендера или подписания договора.
                    </p>
                </motion.div>

                <BentoGrid className="mt-12">
                    {docItems.map((item, i) => (
                        <BentoGridItem
                            key={i}
                            title={item.title}
                            description={item.description}
                            header={<div className="flex-shrink-0 rounded-lg bg-white/10 p-3">{item.icon}</div>}
                            className={`border border-white/10 bg-white/5 backdrop-blur-sm ${item.className}`}>
                            <button className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400 hover:text-emerald-300 transition">
                                <Download className="w-4 h-4" /> Запросить документ
                            </button>
                        </BentoGridItem>
                    ))}
                </BentoGrid>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mt-12 md:mt-20"
                >
                     <div className="relative p-8 rounded-3xl bg-gradient-to-r from-emerald-500/10 to-transparent border border-white/10 overflow-hidden">
                        <div className="relative z-10">
                            <h2 className="text-2xl md:text-3xl font-bold mb-3">Нужен пакет для тендера?</h2>
                            <p className="text-neutral-300 max-w-xl mb-6">
                                Подготовим полный пакет документов под требования вашей организации: коммерческое предложение, технические характеристики, паспорта безопасности химии, допуски персонала.
                            </p>
                            <Link href="/quote" className="inline-flex items-center justify-center rounded-full bg-white text-black px-6 py-3 font-semibold hover:bg-neutral-200 transition-colors">
                                Запросить пакет документов <ArrowRight className="ml-2 w-5 h-5" />
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
