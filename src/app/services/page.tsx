import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle, Sparkles, Tag } from 'lucide-react'
import { serviceLandings } from '@/content/serviceLandings'
import Breadcrumbs from '@/components/Breadcrumbs'
import AnimateOnScroll from '@/components/AnimateOnScroll'
import CostCalculator from '@/components/CostCalculator'

export const metadata: Metadata = {
  title: 'Услуги профессионального клининга в Минске — Спектр',
  description: 'Полный каталог клининговых услуг в Минске и Беларуси: контрактное обслуживание, генеральная и послестроительная уборка, мойка окон, химчистка, уборка складов и паркингов.',
  alternates: { canonical: 'https://spectrclean.by/services' },
  openGraph: {
    title: 'Услуги профессионального клининга в Минске — Спектр',
    description: 'Полный каталог клининговых услуг в Минске и Беларуси.',
    type: 'website',
    locale: 'ru_BY',
  },
}

const serviceGroups = [
  {
    label: 'Регулярное обслуживание',
    slugs: ['uborka-ofisov-na-kontrakte', 'moyka-magazinov'],
  },
  {
    label: 'Разовые проекты',
    slugs: ['uborka-posle-stroitelstva', 'generalnaya-uborka', 'myte-okon-i-vitrin', 'himchistka-mebeli-i-kovrov'],
  },
  {
    label: 'Промышленные и спец. объекты',
    slugs: ['promyshlennyj-klining', 'uborka-parkingov', 'uborka-skladov', 'vysotnyj-klining', 'mehanizirovannaya-uborka-polov'],
  },
  {
    label: 'Специализированный клининг',
    slugs: ['klining-pischevogo-proizvodstva', 'chistka-basseinov'],
  },
]

export default function ServicesPage() {
  return (
    <div className="bg-white">
      <Breadcrumbs items={[{ label: 'Услуги' }]} />

      <section className="hero-gradient py-16 md:py-24">
        <div className="container-custom text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-6 gradient-text">
            Профессиональный клининг в Минске
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-8">
            13 направлений клининга для коммерческой и жилой недвижимости. Работаем по всей Беларуси — Минск, Минская область, регионы по согласованию.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="btn btn-primary">Получить расчёт бесплатно</Link>
            <Link href="/prices" className="btn bg-white/10 text-white border border-white/20 hover:bg-white/20">Смотреть цены</Link>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Калькулятор стоимости */}
      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold mb-3">Расчёт стоимости онлайн</h2>
              <p className="text-slate-500">Выберите услугу, тип объекта и площадь — получите ориентировочную цену</p>
            </div>
            <CostCalculator />
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {serviceGroups.map((group) => {
        const items = group.slugs
          .map(slug => serviceLandings.find(s => s.slug === slug))
          .filter(Boolean) as typeof serviceLandings

        return (
          <section key={group.label} className="py-12 md:py-16">
            <div className="container-custom">
              <h2 className="text-2xl md:text-3xl font-bold mb-8 text-slate-900">{group.label}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((service, i) => (
                  <AnimateOnScroll key={service.slug} delay={i * 0.05}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="group flex flex-col h-full bg-white rounded-2xl border border-slate-200/60 p-5 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-300"
                    >
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <h3 className="text-lg font-semibold text-slate-900 group-hover:text-indigo-600 transition leading-tight">
                          {service.h1.replace(' в Минске и Минской области', '')}
                        </h3>
                      </div>
                      <p className="text-sm text-slate-600 mb-4 flex-grow leading-relaxed">{service.offer}</p>
                      <div className="mt-auto pt-4 border-t border-slate-100">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <Tag className="w-4 h-4 text-indigo-500" />
                            <span className="text-indigo-600 font-bold text-lg">{service.priceFrom.replace('от ', '')}</span>
                          </div>
                          <span className="inline-flex items-center gap-1 text-sm font-medium text-indigo-500 group-hover:text-indigo-700 transition-colors">
                            Подробнее
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </AnimateOnScroll>
                ))}
              </div>
            </div>
            <div className="section-divider mt-12" />
          </section>
        )
      })}

      <section className="py-16 bg-slate-50/50">
        <div className="container-custom max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Почему SPEKTR</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              'Аудит объекта за 24 часа — бесплатно',
              'Договор с материальной ответственностью',
              'Фото-отчёт и чек-лист по каждому выезду',
              'Реакция на замечания в течение 24 часов по договору',
              'Профессиональная химия и оборудование Kärcher',
              'Работаем ночью и в выходные без доплат',
              'Цветовая кодировка инвентаря по зонам',
              'Опыт 7+ лет, 350+ довольных клиентов',
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 bg-white rounded-xl p-4 border border-slate-200/60 shadow-sm">
                <CheckCircle className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                <span className="text-slate-700 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-16 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white">
        <div className="container-custom text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-white">Нужна консультация?</h2>
          <p className="text-white/80 mb-8">Расскажите о вашем объекте — рассчитаем стоимость и ответим на все вопросы в течение часа.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="btn bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg shadow-black/10">
              Запросить аудит объекта <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            <Link href="/contacts" className="btn bg-white/10 text-white border border-white/20 hover:bg-white/20">
              Контакты
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
