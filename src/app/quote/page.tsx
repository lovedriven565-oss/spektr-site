'use client'

import type { Metadata } from 'next'
import Link from 'next/link'
import { useState } from 'react'
import { Phone, Mail, MessageCircle, CheckCircle, Send } from 'lucide-react'
import { contacts, quoteForm, siteConfig } from '@/content/site'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Запросить расчёт стоимости клининга — Спектр',
  description: 'Запросите бесплатный расчёт стоимости клининга в Минске. Аудит объекта за 24 ч, коммерческое предложение — бесплатно. Звоните: +375 29 186-98-88.',
  alternates: { canonical: 'https://spektrclean.by/quote' },
  openGraph: {
    title: 'Запросить расчёт клининга — Спектр',
    description: 'Бесплатный аудит объекта за 24 часа и точный расчёт стоимости.',
    type: 'website',
    locale: 'ru_BY',
  },
}

export default function QuotePage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    objectType: '',
    area: '',
    service: '',
    comment: ''
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const generateTelegramMessage = () => {
    const message = `📋 Новый запрос на расчёт стоимости:

👤 Имя: ${formData.name || 'Не указано'}
📞 Телефон: ${formData.phone || 'Не указано'}
🏢 Тип объекта: ${formData.objectType || 'Не указано'}
📐 Площадь: ${formData.area || 'Не указано'} м²
🧹 Услуга: ${formData.service || 'Не указано'}
💬 Комментарий: ${formData.comment || 'Нет'}

Отправлено со страницы: spektrclean.by/quote`
    return encodeURIComponent(message)
  }

  const telegramHref = `${siteConfig.Telegram}?text=${generateTelegramMessage()}`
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

                <a href={siteConfig.Telegram} target="_blank" rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-5 rounded-2xl border-2 border-slate-200/60 bg-white shadow-sm hover:border-blue-400 hover:shadow-blue-500/10 transition-all">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg shadow-blue-500/20">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-0.5 font-medium">Написать в Telegram</p>
                    <p className="font-bold text-slate-900 group-hover:text-blue-600 transition">@Spektr_clean</p>
                    <p className="text-xs text-slate-400">Ответ за 15 минут</p>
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
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Иван" 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm bg-white" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Телефон</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+375 29..." 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm bg-white" 
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Тип объекта</label>
                  <input 
                    type="text" 
                    name="objectType"
                    value={formData.objectType}
                    onChange={handleInputChange}
                    placeholder="Офис, склад, квартира..." 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm bg-white" 
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Площадь (м²)</label>
                    <input 
                      type="text" 
                      name="area"
                      value={formData.area}
                      onChange={handleInputChange}
                      placeholder="500" 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm bg-white" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Услуга</label>
                    <input 
                      type="text" 
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      placeholder="Контракт, генеральная..." 
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm bg-white" 
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Комментарий</label>
                  <textarea 
                    rows={3} 
                    name="comment"
                    value={formData.comment}
                    onChange={handleInputChange}
                    placeholder="Адрес, пожелания к срокам, доп. требования..." 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm bg-white resize-none" 
                  />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <a 
                    href={telegramHref} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-3.5 px-6 rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/25 hover:scale-[1.02] transition-all"
                  >
                    <Send className="w-5 h-5" />
                    Отправить в Telegram
                  </a>
                  <a 
                    href={mailHref} 
                    className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white py-3.5 px-6 rounded-xl font-semibold hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/25 hover:scale-[1.02] transition-all"
                  >
                    <Mail className="w-5 h-5" />
                    Отправить на email
                  </a>
                </div>
                
                <p className="text-xs text-slate-400 text-center">Нажимая кнопку, вы соглашаетесь с <Link href="/privacy" className="underline hover:text-indigo-600 transition-colors">политикой конфиденциальности</Link></p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
