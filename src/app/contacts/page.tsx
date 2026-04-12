import type { Metadata } from 'next'
import Link from 'next/link'
import { Phone, Mail, MapPin, Clock, ArrowRight, MessageCircle } from 'lucide-react'
import { contacts, siteConfig } from '@/content/site'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Контакты — SPEKTR Cleaning Минск',
  description: 'Контакты клининговой компании SPEKTR в Минске: телефон +375 29 186-98-88, email info@spectrclean.by. Работаем круглосуточно. Аудит объекта за 24 часа.',
  alternates: { canonical: 'https://spektrclean.by/contacts' },
  openGraph: {
    title: 'Контакты SPEKTR Cleaning — Минск, Беларусь',
    description: 'Свяжитесь с нами для расчёта стоимости клининга вашего объекта.',
    type: 'website',
    locale: 'ru_BY',
  },
}

export default function ContactsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'SPEKTR Cleaning',
    url: 'https://spektrclean.by',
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

              <a href={siteConfig.telegram} target="_blank" rel="noopener noreferrer"
                className="group flex items-center gap-4 p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm hover:border-indigo-200 hover:shadow-indigo-500/10 transition-all">
                <div className="icon-box flex-shrink-0 group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-0.5">Telegram</p>
                  <p className="font-semibold text-slate-900 group-hover:text-indigo-600 transition">@spektr_clean</p>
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

            <div className="bg-slate-50/50 rounded-3xl p-8 border border-slate-200/60">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Запросить расчёт</h2>
              <p className="text-slate-500 text-sm mb-6">Опишите ваш объект — ответим в течение часа и бесплатно выедем на аудит.</p>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Тип объекта</label>
                  <input type="text" placeholder="Офис, склад, квартира..." className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Площадь (м²)</label>
                  <input type="text" placeholder="Например: 500" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Ваш телефон или Telegram</label>
                  <input type="text" placeholder="+375 __ ___-__-__" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm" />
                </div>
                <Link href="/quote" className="btn btn-primary w-full text-center block mt-2">
                  Перейти к полной форме <ArrowRight className="inline ml-2 w-4 h-4" />
                </Link>
              </div>
              <p className="text-xs text-slate-400 mt-4 text-center">Или звоните: <a href={`tel:${contacts.phone.replace(/\s|-/g, '')}`} className="text-indigo-600 font-medium">{contacts.phone}</a></p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
