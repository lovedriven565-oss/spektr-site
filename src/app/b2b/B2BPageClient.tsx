"use client";

import Image from 'next/image';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle, FileText, Shield, Clock, BarChart } from 'lucide-react';
import { services, specializations, clients, testimonials } from '@/content/site';
import Breadcrumbs from '@/components/Breadcrumbs';
import { BentoGrid, BentoGridItem } from '@/components/ui/bento-grid';
import CostCalculator from '@/components/CostCalculator';
import { motion } from 'framer-motion';

const b2bBenefits = [
    { icon: <Shield />, title: 'Договор с гарантией', text: 'Юридически обязывающий документ с материальной ответственностью.', className: 'lg:col-span-2' },
    { icon: <FileText />, title: 'Полная документация', text: 'Закрывающие документы, акты, технологические карты, паспорта безопасности.', className: 'lg:col-span-1' },
    { icon: <Clock />, title: 'Аудит за 24 часа', text: 'Бесплатный выезд менеджера на объект для точного расчета.', className: 'lg:col-span-1' },
    { icon: <BarChart />, title: 'Цифровой контроль', text: 'CRM, чек-листы и фото-отчётность в реальном времени.', className: 'lg:col-span-2' },
];

const objectTypes = [
    { name: 'Офисы и БЦ', href: '/services/uborka-ofisov-na-kontrakte' },
    { name: 'ТЦ и магазины', href: '/services/moyka-magazinov' },
    { name: 'Склады', href: '/services/uborka-skladov' },
    { name: 'Паркинги', href: '/services/uborka-parkingov' },
    { name: 'Производства', href: '/services/promyshlennyj-klining' },
    { name: 'Пищевые цеха', href: '/services/klining-pischevogo-proizvodstva' },
    { name: 'Высотные объекты', href: '/services/vysotnyj-klining' },
    { name: 'Бассейны', href: '/services/chistka-basseinov' },
];

export default function B2BPageClient() {
    return (
        <div className="bg-black text-white">
            <div className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/covers/b2b-header.webp"
                        alt="Клининг для бизнеса в Минске"
                        fill
                        priority
                        className="object-cover object-center opacity-30"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
                </div>
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative z-10 container-custom max-w-4xl mx-auto"
                >
                    <p className="text-emerald-400 text-sm font-medium uppercase tracking-widest mb-4">Для бизнеса / B2B</p>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        Контрактный клининг для вашего бизнеса
                    </h1>
                    <p className="text-lg text-neutral-300 mb-8">
                        Надежное обслуживание коммерческой недвижимости с полной материальной ответственностью и цифровым контролем качества.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/quote" className="inline-flex items-center justify-center rounded-full bg-white text-black px-8 py-4 font-semibold hover:bg-neutral-200 transition-colors shadow-lg">
                            Запросить аудит объекта
                        </Link>
                        <Link href="/documents" className="inline-flex items-center justify-center rounded-full bg-white/10 text-white border border-white/20 px-8 py-4 font-semibold hover:bg-white/20 transition-colors">
                            <FileText className="w-4 h-4 mr-2" /> Документы
                        </Link>
                    </div>
                </motion.div>
            </div>

            <div className="container-custom py-16 md:py-24">
                <motion.div
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Что получает бизнес, работая с нами</h2>
                    <p className="text-neutral-400 text-center mb-12 max-w-2xl mx-auto">Мы предоставляем комплексное решение, которое экономит ваше время и ресурсы, гарантируя безупречную чистоту.</p>
                </motion.div>
                <BentoGrid className="auto-rows-[20rem]">
                    {b2bBenefits.map((item, i) => (
                        <BentoGridItem
                            key={i}
                            title={item.title}
                            description={item.text}
                            header={<div className="flex-shrink-0 rounded-lg bg-white/10 p-4 text-white">{item.icon}</div>}
                            className={`border border-white/10 bg-white/5 backdrop-blur-sm ${item.className}`}
                        />
                    ))}
                </BentoGrid>
            </div>

            <div className="container-custom py-16 md:py-24">
                 <motion.div
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ duration: 0.5, delay: 0.4 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Обслуживаем все типы объектов</h2>
                    <p className="text-neutral-400 text-center mb-12 max-w-2xl mx-auto">Разрабатываем индивидуальные технологические карты для каждого типа недвижимости, учитывая специфику и график работы.</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {objectTypes.map((obj) => (
                            <Link key={obj.name} href={obj.href} className="group block p-5 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all text-center">
                                <p className="font-semibold text-white transition">{obj.name}</p>
                                <span className="inline-flex items-center text-xs text-emerald-400 mt-2 font-medium">
                                    Подробнее <ArrowRight className="w-3 h-3 ml-1" />
                                </span>
                            </Link>
                        ))}
                    </div>
                </motion.div>
            </div>
            
            <div className="container-custom py-16 md:py-24">
                <div className="max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="text-center mb-10"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-3">Калькулятор стоимости</h2>
                        <p className="text-neutral-400">Получите мгновенный ориентировочный расчет стоимости контрактного клининга для вашего объекта.</p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                    >
                        <CostCalculator defaultServiceId="contract" defaultObjectTypeId="office" />
                    </motion.div>
                </div>
            </div>

             <div className="relative py-20 md:py-32">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-transparent border-t border-b border-white/10 backdrop-blur-sm"/>
                <div className="container-custom relative z-10 text-center max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">Готовы начать сотрудничество?</h2>
                        <p className="text-lg text-neutral-300 mb-10">Запросите бесплатный аудит. Наш менеджер приедет, оценит объем работ и подготовит коммерческое предложение в течение 24 часов.</p>
                        <Link href="/quote" className="inline-flex items-center justify-center rounded-full bg-white text-black px-8 py-4 font-semibold hover:bg-neutral-200 transition-colors shadow-lg">
                            Запросить бесплатный аудит <ArrowRight className="ml-2 w-5 h-5" />
                        </Link>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
