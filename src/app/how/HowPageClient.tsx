"use client";

import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { workProcess } from '@/content/site';
import Breadcrumbs from '@/components/Breadcrumbs';
import { BentoGrid, BentoGridItem } from '@/components/ui/bento-grid';
import { motion } from 'framer-motion';

const qualityTools = [
    { title: 'Цифровые чек-листы', text: 'Каждый сотрудник проверяет зоны по стандартизированному чек-листу. Результат фиксируется в CRM.', className: 'lg:col-span-1' },
    { title: 'Фото-отчётность', text: 'После каждого выезда вы получаете фотографии ключевых зон — до и после уборки.', className: 'lg:col-span-1' },
    { title: 'Быстрая реакция', text: 'Если обнаружен дефект — мы реагируем в оговорённое время по договору. Контакт менеджера объекта доступен 24/7.', className: 'lg:col-span-1' },
];

export default function HowPageClient() {
    return (
        <div className="bg-black text-white">
            <div className="container-custom py-10 md:py-20">
                <Breadcrumbs items={[{ label: 'Как мы работаем' }]} className="mb-8" />
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">Как мы работаем</h1>
                    <p className="text-lg text-neutral-400 max-w-3xl">
                        {workProcess.intro}
                    </p>
                </motion.div>

                <div className="mt-16 md:mt-24">
                    <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Этапы работы</h2>
                    <div className="relative">
                        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-white/10" aria-hidden="true" />
                        {workProcess.steps.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.5 }}
                                transition={{ duration: 0.5, delay: i * 0.2 }}
                                className="relative flex items-start gap-8 my-8"
                            >
                                <div className="flex-shrink-0 w-24 text-right">
                                    <span className="text-5xl font-bold text-emerald-400">{String(i + 1).padStart(2, '0')}</span>
                                </div>
                                <div className="pl-8 border-l-2 border-emerald-400 py-2">
                                    <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                                    <p className="text-neutral-400">{step.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-white/5">
                <div className="container-custom py-16 md:py-24">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">{workProcess.techCardExample.title}</h2>
                        <p className="text-neutral-400 text-center mb-10 max-w-2xl mx-auto">Пример того, как мы документируем работу на каждом объекте для полной прозрачности.</p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="max-w-3xl mx-auto p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm"
                    >
                        <ul className="space-y-4">
                            {workProcess.techCardExample.lines.map((line, i) => (
                                <li key={i} className="flex items-start gap-4">
                                    <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-1" />
                                    <span className="text-neutral-300">{line}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </div>
            
            <div className="container-custom py-16 md:py-24">
                 <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Инструменты контроля качества</h2>
                </motion.div>
                <BentoGrid>
                    {qualityTools.map((item, i) => (
                        <BentoGridItem
                            key={i}
                            title={item.title}
                            description={item.text}
                            icon={<CheckCircle className="h-6 w-6 text-white" />}
                            className={`border border-white/10 bg-white/5 backdrop-blur-sm ${item.className}`}
                        />
                    ))}
                </BentoGrid>
            </div>

            <div className="relative py-20 md:py-32 border-t border-white/10">
                 <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-transparent backdrop-blur-sm"/>
                <div className="container-custom relative z-10 text-center max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">Готовы навести порядок?</h2>
                        <p className="text-lg text-neutral-300 mb-10">Оставьте заявку, и мы рассчитаем стоимость уборки для вашего объекта.</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href={workProcess.cta.path} className="inline-flex items-center justify-center rounded-full bg-white text-black px-8 py-4 font-semibold hover:bg-neutral-200 transition-colors shadow-lg">
                                {workProcess.cta.text} <ArrowRight className="ml-2 w-5 h-5" />
                            </Link>
                            <Link href="/services" className="inline-flex items-center justify-center rounded-full bg-white/10 text-white border border-white/20 px-8 py-4 font-semibold hover:bg-white/20 transition-colors">
                                Все услуги
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
