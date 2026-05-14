import type { Metadata } from 'next'
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react'
import { contacts, siteConfig } from '@/content/site'
import Breadcrumbs from '@/components/Breadcrumbs'
import ContactForm from './ContactForm'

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
}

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
  }

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumbs items={[{ label: 'Контакты' }]} />

      <section className="hero-gradient py-14 md:py-20">
        <div className="container-custom text-center max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold mb-6 gradient-text">Свяжитесь с нами</h1>
          <p className="text-lg text-slate-300">
            Работаем круглосуточно. Аудит объекта — бесплатно, выезд в течение 24 часов.
          </p>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-slate-900">Контактная информация</h2>

              <a href={`tel:${contacts.phone.replace(/\s|-/g, '')}`}
                className="group flex items-center gap-4 p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm hover:border-indigo-200 hover:shadow-indigo-500/10 transition-all">
                <div className="icon-box flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-0.5">Телефон</p>
                  <p className="font-semibold text-slate-900 group-hover:text-indigo-600 transition">{contacts.phone}</p>
                  <p className="text-xs text-slate-400">Звонки и WhatsApp / Viber</p>
                </div>
              </a>

              <a href={siteConfig.Telegram} target="_blank" rel="noopener noreferrer"
                className="group flex items-center gap-4 p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm hover:border-indigo-200 hover:shadow-indigo-500/10 transition-all">
                <div className="icon-box flex-shrink-0 group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-0.5">Telegram</p>
                  <p className="font-semibold text-slate-900 group-hover:text-indigo-600 transition">@Spektr_clean</p>
                  <p className="text-xs text-slate-400">Быстрые ответы в мессенджере</p>
                </div>
              </a>

              <a href={`mailto:${contacts.email}`}
                className="group flex items-center gap-4 p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm hover:border-indigo-200 hover:shadow-indigo-500/10 transition-all">
                <div className="icon-box flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-0.5">Email</p>
                  <p className="font-semibold text-slate-900 group-hover:text-indigo-600 transition">{contacts.email}</p>
                  <p className="text-xs text-slate-400">Для коммерческих запросов и документов</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm">
                <div className="icon-box flex-shrink-0">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-0.5">Зона обслуживания</p>
                  <p className="font-semibold text-slate-900">{contacts.location}</p>
                  <p className="text-xs text-slate-400">Другие регионы Беларуси — по согласованию</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm">
                <div className="icon-box flex-shrink-0">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-0.5">Режим работы</p>
                  <p className="font-semibold text-slate-900">Круглосуточно, 7 дней в неделю</p>
                  <p className="text-xs text-slate-400">Ночные смены и выходные — стандартная практика</p>
                </div>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  )
}
