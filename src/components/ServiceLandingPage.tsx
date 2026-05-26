'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check, ChevronDown, ChevronUp, Phone, Mail, ArrowRight, Shield, Clock, FileText, Camera } from 'lucide-react'
import { contacts, hero } from '@/content/site'
import { serviceLandings } from '@/content/serviceLandings'
import type { ServiceLanding } from '@/content/serviceLandings'
import type { Location } from '@/content/locations'
import Breadcrumbs from '@/components/Breadcrumbs'
import BeforeAfterSlider from '@/components/BeforeAfterSlider'
import CostCalculator from '@/components/CostCalculator'
import ReviewsSection from '@/components/ReviewsSection'

export default function ServiceLandingPage({ service, location, defaultServiceId }: { service: ServiceLanding; location: Location; defaultServiceId?: string }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const h1 = `${service.h1} в ${location.name_prepositional}`

  const mailtoLink = `mailto:${contacts.email}?subject=${encodeURIComponent(`Запрос КП — ${h1}`)}&body=${encodeURIComponent(`Добрый день!\n\nИнтересует услуга: ${h1}\n\nТип объекта: \nАдрес/район: ${location.name}\nПлощадь (м²): \nДополнительная информация: \n\nКонтактные данные:\nИмя: \nТелефон: \n\nС уважением,`)}`

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faq.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Breadcrumbs items={[
        { label: 'Главная', href: '/' },
        { label: location.name, href: `/${location.slug}` },
        { label: service.title },
      ]} />
      {/* Hero */}
      <section className="hero-gradient py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-6 gradient-text">{h1}</h1>
            <p className="text-lg text-slate-300 mb-8">{service.offer}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href={hero.cta1.path} className="btn btn-primary">
                {hero.cta1.text}
              </Link>
              <a href={`tel:${contacts.phone}`} className="btn bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 border border-white/20">
                <Phone className="w-4 h-4 mr-2" /> {contacts.phone}
              </a>
            </div>
            <p className="mt-6 text-2xl font-bold gradient-text">{service.priceFrom}</p>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Преимущества */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center">Почему выбирают SPEKTR в {location.name_prepositional}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.benefits.map((b, i) => {
                const icons = [Shield, Clock, FileText, Camera, Check]
                const Icon = icons[i % icons.length]
                return (
                  <div key={i} className="card flex items-start gap-4">
                    <div className="icon-box flex-shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-slate-700 text-sm">{b}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Что входит */}
      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center">Что входит в услугу «{service.title}»</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.includes.map((item, i) => (
                <div key={i} className="flex items-center bg-white rounded-xl p-4 border border-slate-200/60 shadow-sm">
                  <Check className="w-5 h-5 text-indigo-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Что влияет на цену */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center">Что влияет на стоимость</h2>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-8 shadow-lg shadow-indigo-500/5">
              <ul className="space-y-4">
                {service.priceFactors.map((f, i) => (
                  <li key={i} className="flex items-start">
                    <span className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-600 to-cyan-500 text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mr-4 mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-slate-700">{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 p-4 rounded-xl bg-indigo-50 border border-indigo-100">
                <p className="text-sm text-indigo-700">
                  Точная стоимость формируется после бесплатного аудита объекта. Менеджер выезжает в течение 24 часов.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Цены */}
      {service.prices && service.prices.length > 0 && (
        <>
          <section className="py-16 md:py-20 bg-slate-50/50">
            <div className="container-custom">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center">Стоимость услуги в {location.name_prepositional}</h2>
                <p className="text-slate-500 text-center mb-10">Ориентировочные цены в BYN. Точный расчёт — после аудита объекта.</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-200">
                        <th className="text-left py-3 px-4 font-semibold text-slate-700">Услуга</th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-700">Ед.</th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-700">Цена, BYN</th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-700 hidden sm:table-cell">Примечание</th>
                      </tr>
                    </thead>
                    <tbody>
                      {service.prices.map((p, i) => (
                        <tr key={i} className="border-b border-slate-100 hover:bg-indigo-50/30 transition">
                          <td className="py-3 px-4 text-slate-800">{p.service}</td>
                          <td className="py-3 px-4 text-slate-500">{p.unit}</td>
                          <td className="py-3 px-4 font-semibold text-indigo-600">{p.price}</td>
                          <td className="py-3 px-4 text-slate-400 text-xs hidden sm:table-cell">{p.note || '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href={hero.cta1.path} className="btn btn-primary text-sm">
                    {hero.cta1.text}
                  </Link>
                  <Link href="/prices" className="btn btn-outline text-sm">
                    Все цены
                  </Link>
                </div>
              </div>
            </div>
          </section>
          <div className="section-divider" />
        </>
      )}

      {/* Калькулятор стоимости */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold mb-3">Расчёт стоимости онлайн</h2>
              <p className="text-slate-500">Укажите площадь и параметры — получите ориентировочную цену за 10 секунд</p>
            </div>
            <CostCalculator location={location} defaultServiceId={defaultServiceId || service.slug} />
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Кейсы */}
      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center">Примеры выполненных работ</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {service.cases.map((c, i) => (
                <div key={i} className="card">
                  <div className="text-xs font-medium text-indigo-500 mb-3">Кейс #{i + 1}</div>
                  <div className="space-y-3">
                    <div>
                      <span className="text-xs text-slate-500 uppercase tracking-wider">Объект</span>
                      <p className="font-semibold text-slate-800">{c.area}</p>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 uppercase tracking-wider">Сроки</span>
                      <p className="text-slate-700">{c.time}</p>
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 uppercase tracking-wider">Бригада</span>
                      <p className="text-slate-700">{c.team}</p>
                    </div>
                    <div className="pt-2 border-t border-slate-100">
                      <span className="text-xs text-slate-500 uppercase tracking-wider">Результат</span>
                      <p className="text-indigo-700 font-medium">{c.result}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Before / After */}
      {service.beforeAfter && service.beforeAfter.length > 0 && (
        <>
          <section className="py-16 md:py-20 bg-slate-50/50">
            <div className="container-custom">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center">Результаты работ</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {service.beforeAfter.map((item, i) => (
                    <BeforeAfterSlider
                      key={i}
                      before={item.before}
                      after={item.after}
                      title={item.alt}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>
          <div className="section-divider" />
        </>
      )}

      {/* Gallery */}
      {service.gallery && service.gallery.length > 0 && (
        <>
          <section className="py-16 md:py-20">
            <div className="container-custom">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center">Галерея</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {service.gallery.map((img, i) => (
                    <div key={i} className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-md">
                      <img src={img.src} alt={img.alt} className="w-full h-full object-cover" loading="lazy" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
          <div className="section-divider" />
        </>
      )}

      {/* FAQ */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center">Часто задаваемые вопросы</h2>
            <div className="space-y-3">
              {service.faq.map((item, i) => (
                <div key={i} className="bg-white rounded-xl border border-slate-200/60 overflow-hidden shadow-sm">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50/50 transition"
                  >
                    <span className="font-medium text-slate-800 pr-4">{item.q}</span>
                    {openFaq === i
                      ? <ChevronUp className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                      : <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
                    }
                  </button>
                  {openFaq === i && (
                    <div className="px-5 pb-5 text-slate-600 border-t border-slate-100 pt-4">
                      {item.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <ReviewsSection 
        locationSlug={location.slug} 
        serviceSlug={service.slug} 
        locationName={location.name_prepositional} 
      />

      {/* Другие услуги (Перелинковка для SEO) */}
      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center text-slate-900">Другие наши услуги в {location.name_prepositional}</h2>
            <p className="text-slate-500 text-center mb-10">Профессиональные клининговые решения для коммерческих и частных объектов любой сложности.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {serviceLandings
                .filter((s) => s.slug !== service.slug)
                .slice(0, 3)
                .map((s) => (
                  <div key={s.slug} className="group relative bg-white rounded-2xl border border-slate-200/60 p-6 hover:shadow-xl hover:border-indigo-300 transition duration-300 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition mb-3">
                        {s.title}
                      </h3>
                      <p className="text-slate-600 text-sm mb-4 line-clamp-3">{s.metaDescription}</p>
                    </div>
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                      <span className="text-sm font-semibold text-indigo-600">{s.priceFrom}</span>
                      <Link href={`/${location.slug}/${s.slug}`} className="text-indigo-600 hover:text-indigo-800 text-sm font-bold flex items-center gap-1">
                        Подробнее <ArrowRight className="w-4 h-4 transition group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* CTA */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Готовы навести порядок в {location.name_prepositional}?</h2>
            <p className="text-lg text-white/80 mb-8">
              Оставьте заявку, и мы рассчитаем стоимость уборки для вашего объекта.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href={hero.cta1.path} className="btn bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg shadow-black/10">
                {hero.cta1.text} <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <a href={mailtoLink} className="btn bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 border border-white/20">
                <Mail className="w-4 h-4 mr-2" /> Написать на email
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-4 justify-center text-sm text-white/70">
              <span>✓ Аудит бесплатно</span>
              <span>✓ Расчёт за 24 часа</span>
              <span>✓ {service.slug.includes('private') || service.slug.includes('general') || service.slug.includes('remont') ? 'Гарантия 24 часа' : 'Договор с мат. ответственностью'}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
