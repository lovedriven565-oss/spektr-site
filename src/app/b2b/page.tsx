import { Metadata } from 'next'
import Link from 'next/link'
import { Building2, ShieldCheck, FileText, Truck, ArrowRight, Check, Package, Users, BarChart3, Sparkles } from 'lucide-react'
import { serviceLandings } from '@/content/serviceLandings'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Для бизнеса — клининг и профессиональная химия | SPEKTR',
  description: 'Комплексные клининговые решения для бизнеса в Минске: контрактная уборка, профессиональная химия оптом, документы по HACCP. Аудит объекта за 24 часа.',
  alternates: { canonical: '/b2b' },
}

const advantages = [
  { icon: ShieldCheck, title: 'Материальная ответственность', desc: 'Компенсация ущерба по договору.' },
  { icon: FileText, title: 'Полный документооборот', desc: 'Акты, счета, счёт-фактуры, ЭСЧФ. Работаем с НДС.' },
  { icon: BarChart3, title: 'Фото-отчёты и KPI', desc: 'Контроль качества через чек-листы, фото и ежемесячные отчёты.' },
  { icon: Users, title: 'Выделенная бригада', desc: 'Закреплённый персонал, знающий ваш объект. Замена за 2 часа.' },
  { icon: Package, title: 'Профессиональная химия', desc: 'Поставка средств Kärcher, Prosept, Grass по оптовым ценам.' },
  { icon: Truck, title: 'Доставка по Минску', desc: 'Доставка химии и инвентаря на объект в течение 1-2 рабочих дней.' },
]

const topServices = serviceLandings.slice(0, 6)

export default function B2BPage() {
  return (
    <div className="bg-white">
      <Breadcrumbs items={[{ label: 'Для бизнеса' }]} />

      {/* Hero */}
      <section className="hero-gradient py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block text-sm font-semibold text-cyan-400 uppercase tracking-wider mb-4">Для бизнеса</span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
              Клининг и профхимия для вашего объекта
            </h1>
            <p className="text-lg text-slate-300 mb-8">
              Контрактное обслуживание, генеральные уборки, поставка профессиональных средств.
              Аудит объекта за 24 часа — бесплатно.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/quote" className="btn btn-primary text-base px-8 py-3">
                Запросить коммерческое предложение
              </Link>
              <Link href="/services" className="btn btn-outline border-white/30 text-white hover:bg-white/10 text-base px-8 py-3">
                Все услуги
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Advantages */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Почему бизнес выбирает SPEKTR</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Мы берём на себя полный цикл: от аудита объекта до ежемесячных отчётов с фото.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {advantages.map((item, i) => (
              <div key={i} className="card group">
                <div className="icon-box mb-4 group-hover:scale-110">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Services grid */}
      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Услуги для бизнеса</h2>
            <p className="text-slate-500">Контрактная уборка, генеральные, специализированный клининг</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {topServices.map(service => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="card group flex flex-col hover:border-indigo-200 transition"
              >
                <div className="flex items-center mb-3">
                  <Sparkles className="w-5 h-5 text-indigo-500 mr-2" />
                  <h3 className="text-base font-semibold group-hover:text-indigo-600 transition">
                    {service.h1.replace(' в Минске и Минской области', '')}
                  </h3>
                </div>
                <p className="text-sm text-slate-500 mb-3 line-clamp-2">{service.offer}</p>
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-sm font-semibold text-indigo-600">{service.priceFrom}</span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-500 transition" />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link href="/services" className="btn btn-outline text-sm">
              Все услуги <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Documents & compliance */}
      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Документы и сертификаты</h2>
              <p className="text-slate-500">Полный пакет для бухгалтерии и проверяющих органов</p>
            </div>

            <div className="space-y-4">
              {[
                'Договор на оказание клининговых услуг',
                'Акты выполненных работ (ежемесячно)',
                'Счета и счёт-фактуры, ЭСЧФ',
                'Сертификаты на используемые средства',
                'Инструкции по охране труда персонала',
                'Страховой полис гражданской ответственности',
              ].map((doc, i) => (
                <div key={i} className="flex items-center gap-3 bg-white rounded-xl p-4 border border-slate-200/60">
                  <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-sm text-slate-700">{doc}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link href="/documents" className="btn btn-outline text-sm">
                Подробнее о документах <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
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
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Готовы обсудить ваш объект?</h2>
            <p className="text-lg text-white/80 mb-8">
              Бесплатный выезд менеджера, аудит и коммерческое предложение за 24 часа
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/quote" className="btn bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg shadow-black/10">
                Запросить аудит объекта
              </Link>
              <Link href="/contacts" className="btn border-white/30 text-white hover:bg-white/10">
                Контакты
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
