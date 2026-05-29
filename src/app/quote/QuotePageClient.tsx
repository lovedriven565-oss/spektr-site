"use client";

import type { Metadata } from 'next';
import { Phone, Mail, MessageCircle, CheckCircle } from 'lucide-react';
import { contacts, quoteForm, siteConfig } from '@/content/site';
import Breadcrumbs from '@/components/Breadcrumbs';
import QuoteForm from './QuoteForm';
import { BentoGrid, BentoGridItem } from '@/components/ui/bento-grid';
import { motion } from 'framer-motion';

export default function QuotePageClient() {
    const mailHref = `mailto:${contacts.email}?subject=${encodeURIComponent(quoteForm.emailSubject)}&body=${encodeURIComponent(quoteForm.emailBody)}`;

    const contactItems = [
        {
            title: 'Позвонить',
            href: `tel:${contacts.phone.replace(/\s|-/g, '')}`,
            icon: <Phone className="h-6 w-6 text-white" />,
            content: contacts.phone,
            subContent: 'Пн–Вс, круглосуточно',
        },
        {
            title: 'Написать в Telegram',
            href: siteConfig.Telegram,
            icon: <MessageCircle className="h-6 w-6 text-white" />,
            content: '@Spektr_clean',
            subContent: 'Ответ за 15 минут',
        },
        {
            title: 'Написать на email',
            href: mailHref,
            icon: <Mail className="h-6 w-6 text-white" />,
            content: contacts.email,
            subContent: 'Письмо с заполненным шаблоном',
        },
    ];

    return (
        <div className="bg-black text-white">
            <div className="container-custom py-10 md:py-20">
                <Breadcrumbs items={[{ label: 'Запросить расчёт' }]} className="mb-8" />
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center max-w-3xl mx-auto"
                >
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">{quoteForm.title}</h1>
                    <p className="text-lg text-neutral-400">
                        Бесплатный выезд менеджера: оценим объем работ и назовем фиксированную цену за 15 минут.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mt-12 md:mt-16">
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="lg:col-span-3"
                    >
                        <div className="p-6 md:p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
                            <h2 className="text-2xl font-bold mb-6">Заполните форму</h2>
                            <QuoteForm />
                        </div>
                    </motion.div>
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="lg:col-span-2"
                    >
                        <div className="space-y-4">
                             <h2 className="text-2xl font-bold mb-2">Или свяжитесь напрямую</h2>
                            {contactItems.map((item, i) => (
                                <a key={i} href={item.href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-emerald-400/50 hover:bg-white/10 transition-all">
                                    <div className="flex-shrink-0 rounded-lg bg-white/10 p-3">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <p className="text-xs text-neutral-400 mb-0.5">{item.title}</p>
                                        <p className="font-semibold text-white group-hover:text-emerald-400 transition">{item.content}</p>
                                        <p className="text-xs text-neutral-500">{item.subContent}</p>
                                    </div>
                                </a>
                            ))}
                             <div className="mt-8 p-5 rounded-2xl bg-white/5 border border-white/10">
                                <p className="font-semibold text-white mb-3">Что нужно сообщить:</p>
                                <ul className="space-y-2">
                                    {['Тип и адрес объекта', 'Площадь (м²)', 'Нужная услуга', 'Удобный график', 'Контактный телефон'].map(item => (
                                        <li key={item} className="flex items-center gap-2 text-sm text-neutral-300">
                                            <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
