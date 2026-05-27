'use client'

import Link from 'next/link'
import {
  MapPin, Train, Building2, Phone, ArrowRight, CheckCircle, HelpCircle,
} from 'lucide-react'
import type { Location } from '@/content/locations'
import CostCalculator from '@/components/CostCalculator'
import { serviceLandings } from '@/content/serviceLandings'

export default function LocationLandingPage({ data }: { data: Location }) {
  const popularServices = serviceLandings.filter(s => data.popularServices.includes(s.slug))

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 md:py-28 hero-gradient overflow-hidden">
        <div className="container-custom relative z-10">
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="px-3 py-1 rounded-full bg-white/10 text-white/90 text-sm border border-white/10 backdrop-blur-sm">
              {data.type === 'district' ? 'Район Минска' : data.type === 'building' ? 'Жилой комплекс' : 'Микрорайон'}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 text-white/90 text-sm border border-white/10 backdrop-blur-sm">
              Выезд от 20 мин
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white max-w-3xl leading-tight">
            {data.h1}
          </h1>
          <p className="mt-6 text-lg text-slate-200 max-w-2xl leading-relaxed">
            {data.shortDescription}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/quote" className="btn bg-white text-indigo-700 hover:bg-slate-100 font-semibold">
              Рассчитать стоимость <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            <a href="tel:+375291869888" className="btn border border-white/30 text-white hover:bg-white/10">
              <Phone className="mr-2 w-4 h-4" /> +375 29 186-98-88
            </a>
          </div>
        </div>
      </section>

      {/* Description + Calculator */}
      <section className="section container-custom">
        <div className="grid lg:grid-cols-5 gap-12 items-start">
          <div className="lg:col-span-3 space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">Особенности работы в {data.type === 'district' ? 'этом районе' : data.title.split('—')[0].trim()}</h2>
              <p className="text-slate-600 leading-relaxed">{data.fullDescription}</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="card">
                <div className="flex items-center gap-3 mb-3">
                  <MapPin className="w-5 h-5 text-indigo-600" />
                  <h3 className="font-semibold">Ориентиры</h3>
                </div>
                <ul className="space-y-2">
                  {data.landmarks?.map((l, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card">
                <div className="flex items-center gap-3 mb-3">
                  <Train className="w-5 h-5 text-indigo-600" />
                  <h3 className="font-semibold">Транспорт</h3>
                </div>
                <ul className="space-y-2">
                  {data.transport?.map((t, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center gap-3 mb-4">
                <Building2 className="w-5 h-5 text-indigo-600" />
                <h3 className="font-semibold">Типы объектов, которые убираем</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {data.objects.map((o, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-sm font-medium">
                    {o}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 sticky top-24">
            <CostCalculator />
          </div>
        </div>
      </section>

      {/* Popular Services */}
      <section className="section bg-slate-50/50">
        <div className="container-custom">
          <h2 className="text-2xl font-bold mb-8">Популярные услуги в {data.type === 'district' ? 'этом районе' : 'этом районе'}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularServices.map(service => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="card group"
              >
                <h3 className="font-semibold text-slate-800 mb-2 group-hover:text-indigo-600 transition">{service.title.replace(' в Минске — SPEKTR', '').replace(' в Минске и Минской области', '')}</h3>
                <p className="text-sm text-slate-500 mb-4 line-clamp-3">{service.metaDescription}</p>
                <span className="inline-flex items-center text-sm font-medium text-indigo-600 group-hover:text-indigo-800">
                  Подробнее <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section container-custom">
        <h2 className="text-2xl font-bold mb-8">Часто спрашивают</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {data.faq.map((item, i) => (
            <div key={i} className="card">
              <div className="flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-slate-800 mb-2">{item.q}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section container-custom">
        <div className="relative rounded-3xl bg-gradient-to-br from-indigo-600 to-cyan-600 p-8 md:p-12 text-white text-center overflow-hidden">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 relative z-10">Нужен клининг в {data.title.split('—')[0].trim()}?</h2>
          <p className="text-indigo-100 max-w-xl mx-auto mb-8 relative z-10">
            Получите бесплатный расчёт стоимости за 2 минуты. Выезд менеджера — бесплатно.
          </p>
          <div className="flex flex-wrap justify-center gap-4 relative z-10">
            <Link href="/quote" className="btn bg-white text-indigo-700 hover:bg-slate-100 font-semibold">
              Рассчитать стоимость <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            <a href="tel:+375291869888" className="btn border border-white/30 text-white hover:bg-white/10">
              <Phone className="mr-2 w-4 h-4" /> Позвонить
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
