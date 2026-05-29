"use client";

import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { portfolio, testimonials, siteConfig } from '@/content/site';
import Breadcrumbs from '@/components/Breadcrumbs';
import { BentoGrid, BentoGridItem } from '@/components/ui/bento-grid';
import { motion } from 'framer-motion';

export default function PortfolioPageClient() {
    return (
        <div className="bg-black text-white">
            <div className="container-custom py-10 md:py-20">
                <Breadcrumbs items={[{ label: 'Примеры работ' }]} className="mb-8" />
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">Примеры наших работ</h1>
                    <p className="text-lg text-neutral-400 max-w-3xl">
                        Фотографии реальных объектов до и после уборки. Офисы, торговые центры, склады, паркинги, квартиры.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-neutral-400">
                        <span>✓ {siteConfig.stats.area} м² в обслуживании</span>
                        <span>✓ {siteConfig.stats.clients}+ клиентов</span>
                        <span>✓ {siteConfig.stats.experience} лет опыта</span>
                    </div>
                </motion.div>

                <BentoGrid className="mt-12 md:mt-16 auto-rows-[24rem]">
                    {portfolio.map((item, i) => (
                        <BentoGridItem
                            key={i}
                            title={item.title}
                            description={item.description}
                            className={`border border-white/10 bg-white/5 backdrop-blur-sm ${i === 0 || i === 5 ? 'lg:col-span-2' : ''}`}
                            header={
                                <div className="grid grid-cols-2 h-full gap-1">
                                    <div className="relative h-full w-full">
                                        <Image
                                            src={item.before}
                                            alt={`${item.title} — до уборки`}
                                            fill
                                            className="object-cover rounded-l-lg"
                                            sizes="(max-width: 768px) 50vw, 33vw"
                                            loading="lazy"
                                        />
                                        <span className="absolute top-2 left-2 z-10 text-xs font-semibold bg-black/50 text-white px-2 py-1 rounded-full backdrop-blur-sm">До</span>
                                    </div>
                                    <div className="relative h-full w-full">
                                        <Image
                                            src={item.after}
                                            alt={`${item.title} — после уборки`}
                                            fill
                                            className="object-cover rounded-r-lg"
                                            sizes="(max-width: 768px) 50vw, 33vw"
                                            loading="lazy"
                                        />
                                        <span className="absolute top-2 left-2 z-10 text-xs font-semibold bg-emerald-500/80 text-white px-2 py-1 rounded-full backdrop-blur-sm">После</span>
                                    </div>
                                </div>
                            }
                        />
                    ))}
                </BentoGrid>
            </div>

            <div className="bg-white/5 py-16 md:py-24">
                <div className="container-custom">
                    <motion.div
                         initial={{ opacity: 0, y: 20 }}
                         whileInView={{ opacity: 1, y: 0 }}
                         viewport={{ once: true, amount: 0.5 }}
                         transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">Отзывы наших клиентов</h2>
                    </motion.div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {testimonials.slice(0, 6).map((t, i) => (
                             <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.5 }}
                                transition={{ duration: 0.5, delay: i * 0.1 + 0.3 }}
                                className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm flex flex-col h-full"
                            >
                                <div className="flex gap-1 mb-3">
                                    {Array.from({ length: 5 }).map((_, s) => (
                                        <span key={s} className="text-yellow-400 text-sm">★</span>
                                    ))}
                                </div>
                                <p className="text-neutral-300 mb-4 flex-grow">&ldquo;{t.text}&rdquo;</p>
                                <div className="border-t border-white/10 pt-4 mt-auto">
                                    <p className="font-semibold text-white text-sm">{t.name}</p>
                                    <p className="text-xs text-neutral-400">{t.role}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="relative py-20 md:py-32 border-t border-white/10">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-transparent backdrop-blur-sm"/>
                <div className="container-custom relative z-10 text-center max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">Ваш объект — следующий?</h2>
                        <p className="text-lg text-neutral-300 mb-10">Запросите бесплатный аудит — покажем, что можем сделать именно для вас.</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/quote" className="inline-flex items-center justify-center rounded-full bg-white text-black px-8 py-4 font-semibold hover:bg-neutral-200 transition-colors shadow-lg">
                                Запросить аудит <ArrowRight className="ml-2 w-5 h-5" />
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
