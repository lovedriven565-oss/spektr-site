
import type { Metadata } from 'next';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { contacts, siteConfig } from '@/content/site';
import Breadcrumbs from '@/components/Breadcrumbs';
import ContactFormZen from './ContactFormZen';

import { BentoGrid, BentoCard } from '@/components/ui-zen/BentoGrid';

export const metadata: Metadata = {
  title: 'Контакты — Спектр Клининг Минск',
  description: 'Контакты клининговой компании Спектр в Минске: телефон +375 29 186-98-88, email info@spectrclean.by. Работаем круглосуточно. Аудит объекта за 24 часа.',
  alternates: { canonical: 'https://spectrclean.by/contacts' },
  openGraph: {
    title: 'Контакты Спектр Клининг — Минск, Беларусь',
    description: 'Свяжитесь с нами для расчёта стоимости клининга вашего объекта.',
    type: 'website',
    locale: 'ru_BY',
  },
};

export default function ContactsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Спектр Клининг',
    url: 'https://spectrclean.by',
    telephone: '+375291869888',
    email: 'info@spectrclean.by',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Минск',
      addressRegion: 'Минская область',
      addressCountry: 'BY',
    },
    openingHours: 'Mo-Su 00:00-24:00',
    priceRange: 'от 1.10 BYN/м²',
  };

  const contactItems = [
    {
      title: 'Телефон',
      href: `tel:${contacts.phone.replace(/\s|-/g, '')}`,
      icon: <Phone className="h-6 w-6 text-white" />,
       content: contacts.phone,
       subContent: 'Звонки и WhatsApp / Viber',
     },
    {
      title: 'Telegram',
      href: siteConfig.Telegram,
      icon: <MessageCircle className="h-6 w-6 text-white" />,
      content: '@Spektr_clean',
       subContent: 'Быстрые ответы в мессенджере',
     },
    {
        title: 'Email',
        href: `mailto:${contacts.email}`,
        icon: <Mail className="h-6 w-6 text-white" />,
        content: contacts.email,
        subContent: 'Для коммерческих запросов и документов',
      },
      {
        title: 'Зона обслуживания',
        icon: <MapPin className="h-6 w-6 text-white" />,
        content: contacts.location,
        subContent: 'Другие регионы — по согласованию',
      },
      {
        title: 'Режим работы',
        icon: <Clock className="h-6 w-6 text-white" />,
        content: 'Круглосуточно, 7 дней в неделю',
        subContent: 'Ночные смены и выходные — стандартная практика',
      },
    ];
  
    return (
      <div className="bg-black text-white">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <div className="container-custom py-10 md:py-20">
          <Breadcrumbs
            items={[{ label: 'Контакты' }]}
            className="mb-8"
          />
          <BentoGrid className="mt-12">
            {contactItems.map((item, i) => (
              <BentoCard
                key={i}
                title={item.title}
                description={item.subContent}
                href={item.href}
                icon={item.icon}
                header={<div className="font-sans font-normal text-neutral-400 text-sm">{item.content}</div>}
              />
            ))}
            <BentoCard
              className="md:col-span-3"
              header={<ContactFormZen />}
            />
          </BentoGrid>
        </div>
      </div>
    );
  }
