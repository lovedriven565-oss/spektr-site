import type { Metadata } from 'next'
import Link from 'next/link'
import { Phone, Mail, MessageCircle, CheckCircle } from 'lucide-react'
import { contacts, quoteForm, siteConfig } from '@/content/site'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Запросить расчёт стоимости клининга — SPEKTR',
  description: 'Запросите бесплатный расчёт стоимости клининга в Минске. Аудит объекта за 24 ч, коммерческое предложение — бесплатно. Звоните: +375 29 186-98-88.',
  alternates: { canonical: 'https://spektrclean.by/quote' },
  openGraph: {
    title: 'Запросить расчёт клининга — SPEKTR',
    description: 'Бесплатный аудит объекта за 24 часа и точный расчёт стоимости.',
    type: 'website',
    locale: 'ru_BY',
  },
}

export default function QuotePage() {
  const mailHref = `mailto:${contacts.email}?subject=${encodeURIComponent(quoteForm.emailSubject)}&body=${encodeURIComponent(quoteForm.emailBody)}`

  return (
    <div className="bg-white">
      <Breadcrumbs items={[{ label: 'Запросить расчёт' }]} />

      <section className="hero-gradient py-16 md:py-24">
        <div className="container-custom text-center max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold mb-6 gradient-text">
            Запросить расчёт стоимости
          </h1>
          <p className="text-lg text-slate-300 mb-4">
            Бесплатный аудит объекта — менеджер выедет в течение 24 часов, оценит объём работ и подготовит точное коммерческое предложение.
          </p>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">

            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Как связаться</h2>
              <div className="space-y-4">
                <a href={`tel:${contacts.phone.replace(/\s|-/g, '')}`}
                  className="group flex items-center gap-4 p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm hover:border-indigo-200 hover:shadow-indigo-500/10 transition-all">
                  <div className="icon-box flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5">Позвонить</p>
                    <p className="font-semibold text-slate-900 group-hover:text-indigo-600 transition">{contacts.phone}</p>
                    <p className="text-xs text-slate-400">Пн–Вс, круглосуточно</p>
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
                    <p className="text-xs text-slate-400">Быстрый ответ в мессенджере</p>
                  </div>
                </a>

                <a href={mailHref}
                  className="group flex items-center gap-4 p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm hover:border-indigo-200 hover:shadow-indigo-500/10 transition-all">
                  <div className="icon-box flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5">Написать на email</p>
                    <p className="font-semibold text-slate-900 group-hover:text-indigo-600 transition">{contacts.email}</p>
                    <p className="text-xs text-slate-400">Письмо с заполненным шаблоном</p>
                  </div>
                </a>
              </div>

              <div className="mt-8 p-5 rounded-2xl bg-indigo-50 border border-indigo-100">
                <p className="font-semibold text-indigo-900 mb-3">Что нужно сообщить:</p>
                <ul className="space-y-2">
                  {['Тип и адрес объекта', 'Площадь (м²)', 'Нужная услуга', 'Удобный график', 'Контактный телефон'].map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm text-indigo-800">
                      <CheckCircle className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-slate-50/50 rounded-3xl p-8 border border-slate-200/60">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">{quoteForm.title}</h2>
              <p className="text-slate-500 text-sm mb-6">Заполните форму — ответим в течение часа в рабочее время.</p>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Имя</label>
                    <input type="text" placeholder="Иван" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm bg-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Телефон</label>
                    <input type="tel" placeholder="+375 29..." className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm bg-white" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Тип объекта</label>
                  <input type="text" placeholder="Офис, склад, квартира..." className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm bg-white" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Площадь (м²)</label>
                    <input type="text" placeholder="500" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm bg-white" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Услуга</label>
                    <input type="text" placeholder="Контракт, генеральная..." className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm bg-white" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Комментарий</label>
                  <textarea rows={3} placeholder="Адрес, пожелания к срокам, доп. требования..." className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm bg-white resize-none" />
                </div>
                <a href={mailHref} className="btn btn-primary w-full text-center block">
                  Отправить запрос
                </a>
                <p className="text-xs text-slate-400 text-center">Нажимая кнопку, вы соглашаетесь с <Link href="/privacy" className="underline">политикой конфиденциальности</Link></p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
