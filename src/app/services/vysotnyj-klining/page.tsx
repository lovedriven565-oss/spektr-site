import { Metadata } from 'next'
import Link from 'next/link'
import { serviceLandings } from '@/content/serviceLandings'
import { contacts } from '@/content/site'
import { Check, Mountain, Building2, Lightbulb, PanelTop, Droplets, ShieldCheck, ChevronDown, ArrowRight } from 'lucide-react'

const data = serviceLandings.find(s => s.slug === 'vysotnyj-klining')!

export const metadata: Metadata = {
  title: data.title,
  description: data.metaDescription,
  alternates: { canonical: `/services/${data.slug}` },
  openGraph: {
    title: data.title,
    description: data.metaDescription,
    type: 'website',
    locale: 'ru_BY',
    siteName: 'SPEKTR Cleaning',
  },
}

const services = [
  { icon: Building2, name: 'Мойка фасадов', desc: 'Стекло, композит, керамогранит, штукатурка — до 20 этажей' },
  { icon: PanelTop, name: 'Панорамное остекление', desc: 'Мойка с двух сторон без автовышки, верёвочный доступ' },
  { icon: Lightbulb, name: 'Вывески и реклама', desc: 'Световые короба, баннеры, рекламные конструкции' },
  { icon: Droplets, name: 'Удаление высолов', desc: 'Очистка кирпича, бетона и камня от солевых отложений' },
  { icon: Mountain, name: 'Внутренние высотные работы', desc: 'Атриумы, потолки ТЦ, высотные светильники' },
  { icon: ShieldCheck, name: 'Герметизация швов', desc: 'Заделка и восстановление межпанельных швов' },
]

export default function VysotnyjKliningPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-900 py-20 md:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.15),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(6,182,212,0.1),transparent_60%)]" />
        <div className="container-custom relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-medium mb-6">
              <Mountain className="w-3.5 h-3.5" />
              Промышленный альпинизм + автовышка
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Высотный клининг<br />
              <span className="gradient-text">от 8.00 BYN/м²</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl">
              {data.offer}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/quote" className="btn btn-primary text-base px-8 py-3.5">
                Рассчитать стоимость
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <a href={`tel:${contacts.phone}`} className="btn btn-outline border-slate-600 text-white hover:bg-slate-800 text-base px-8 py-3.5">
                {contacts.phone}
              </a>
            </div>
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-slate-800">
              <div>
                <p className="text-2xl md:text-3xl font-bold gradient-text">до 60 м</p>
                <p className="text-sm text-slate-400 mt-1">высота работ</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold gradient-text">2 метода</p>
                <p className="text-sm text-slate-400 mt-1">альпинизм + автовышка</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold gradient-text">24 ч</p>
                <p className="text-sm text-slate-400 mt-1">выезд на осмотр</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Виды работ */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Виды высотных работ</h2>
          <p className="text-slate-500 text-center mb-12 max-w-2xl mx-auto">
            Полный спектр работ на высоте — от мойки фасадов до герметизации швов
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <div key={i} className="group relative p-6 rounded-2xl border border-slate-200/60 bg-white hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/5 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <svc.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-slate-800 mb-1">{svc.name}</h3>
                <p className="text-sm text-slate-500">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Цены */}
      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Стоимость высотного клининга</h2>
            <p className="text-slate-500 text-center mb-12 max-w-2xl mx-auto">
              Цены в BYN. Точный расчёт — после осмотра объекта.
            </p>
            <div className="bg-white rounded-2xl border border-slate-200/60 shadow-lg shadow-indigo-500/5 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="text-left py-4 px-6 font-semibold text-slate-700">Услуга</th>
                      <th className="text-left py-4 px-6 font-semibold text-slate-700">Ед. изм.</th>
                      <th className="text-left py-4 px-6 font-semibold text-slate-700">Цена, BYN</th>
                      <th className="text-left py-4 px-6 font-semibold text-slate-700 hidden sm:table-cell">Примечание</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.prices!.map((p, i) => (
                      <tr key={i} className="border-b border-slate-100 last:border-0 hover:bg-indigo-50/30 transition">
                        <td className="py-4 px-6 text-slate-800 font-medium">{p.service}</td>
                        <td className="py-4 px-6 text-slate-500">{p.unit}</td>
                        <td className="py-4 px-6">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-semibold text-sm">
                            {p.price}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-slate-400 text-xs hidden sm:table-cell">{p.note || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/quote" className="btn btn-primary">
                Рассчитать стоимость для моего объекта
              </Link>
              <Link href="/prices" className="btn btn-outline">
                Полный прайс-лист
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Преимущества */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Почему выбирают SPEKTR</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {data.benefits.map((b, i) => (
                <div key={i} className="flex items-start gap-4 p-5 rounded-xl bg-white border border-slate-200/60 hover:border-indigo-200 hover:shadow-md transition-all">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-cyan-500 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-slate-700">{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Что входит */}
      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Что входит в высотный клининг</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.includes.map((item, i) => (
                <div key={i} className="flex items-center gap-3 py-3 px-5 rounded-xl bg-white border border-slate-200/60">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-600 to-cyan-500 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </div>
                  <span className="text-sm text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Кейсы */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Примеры выполненных работ</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {data.cases.map((c, i) => (
                <div key={i} className="bg-white rounded-2xl border border-slate-200/60 p-8 shadow-lg shadow-indigo-500/5">
                  <div className="text-xs font-medium text-indigo-500 mb-4">Кейс #{i + 1}</div>
                  <div className="space-y-4">
                    <div>
                      <span className="text-xs text-slate-400 uppercase tracking-wider">Объект</span>
                      <p className="font-semibold text-slate-800 text-lg">{c.area}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-xs text-slate-400 uppercase tracking-wider">Сроки</span>
                        <p className="text-slate-700">{c.time}</p>
                      </div>
                      <div>
                        <span className="text-xs text-slate-400 uppercase tracking-wider">Бригада</span>
                        <p className="text-slate-700">{c.team}</p>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-slate-100">
                      <span className="text-xs text-slate-400 uppercase tracking-wider">Результат</span>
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

      {/* Что влияет на цену */}
      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Что влияет на стоимость</h2>
            <div className="bg-white rounded-2xl border border-slate-200/60 p-8 shadow-lg shadow-indigo-500/5">
              <ul className="space-y-4">
                {data.priceFactors.map((f, i) => (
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
                  Менеджер проведёт бесплатный осмотр объекта и подготовит индивидуальное коммерческое предложение в течение 24 часов.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* FAQ */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Частые вопросы</h2>
            <div className="space-y-4">
              {data.faq.map((item, i) => (
                <details key={i} className="group bg-white rounded-xl border border-slate-200/60 overflow-hidden">
                  <summary className="flex items-center justify-between cursor-pointer p-6 hover:bg-slate-50/50 transition">
                    <span className="font-medium text-slate-800 pr-4">{item.q}</span>
                    <ChevronDown className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform flex-shrink-0" />
                  </summary>
                  <div className="px-6 pb-6 pt-0">
                    <p className="text-slate-600">{item.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* CTA */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-cyan-600 p-10 md:p-16 text-center">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.1),transparent_60%)]" />
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Нужна мойка фасада или высотные работы?
                </h2>
                <p className="text-indigo-100 mb-8 max-w-lg mx-auto">
                  Бесплатный осмотр объекта за 24 часа. Расчёт стоимости — в день выезда.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/quote" className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl bg-white text-indigo-700 font-semibold hover:bg-indigo-50 transition">
                    Получить расчёт бесплатно
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                  <a href={`tel:${contacts.phone}`} className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl border-2 border-white/30 text-white font-semibold hover:bg-white/10 transition">
                    {contacts.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
