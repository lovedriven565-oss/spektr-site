import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Info } from 'lucide-react'
import { prices, calculatorConfig } from '@/content/site'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Цены на клининг в Минске — прайс-лист SPEKTR 2025',
  description: 'Актуальные цены на все виды клининговых услуг в Минске: контрактная уборка от 3.80 BYN/м², генеральная от 6 BYN/м², послестрой от 7 BYN/м². Онлайн-калькулятор.',
  alternates: { canonical: 'https://spektrclean.by/prices' },
  openGraph: {
    title: 'Цены на клининг в Минске — прайс-лист SPEKTR 2025',
    description: 'Прайс-лист на клининговые услуги. Контракт, разовые работы, специализации.',
    type: 'website',
    locale: 'ru_BY',
  },
}

const categories = [...new Set(prices.items.map(i => i.category))]

export default function PricesPage() {
  return (
    <div className="bg-white">
      <Breadcrumbs items={[{ label: 'Цены' }]} />

      <section className="hero-gradient py-14 md:py-20">
        <div className="container-custom text-center max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold mb-6 gradient-text">
            Цены на клининг в Минске
          </h1>
          <p className="text-lg text-slate-300 mb-8">
            Ориентировочные цены на все виды услуг. Точная стоимость формируется после бесплатного аудита объекта.
          </p>
          <div className="inline-flex flex-wrap gap-4 justify-center text-sm text-white/70">
            <span>✓ Контракт от 3.80 BYN/м²</span>
            <span>✓ Генеральная от 6.00 BYN/м²</span>
            <span>✓ Послестрой от 7.00 BYN/м²</span>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-12 md:py-16">
        <div className="container-custom">
          <div className="mb-8 p-4 rounded-xl bg-indigo-50 border border-indigo-100 flex gap-3">
            <Info className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-indigo-800">
              <p className="font-medium mb-1">Важно знать</p>
              <p>{prices.disclaimer}</p>
              <p className="mt-1">{prices.note}</p>
            </div>
          </div>

          {categories.map(cat => {
            const items = prices.items.filter(i => i.category === cat)
            return (
              <div key={cat} className="mb-10">
                <h2 className="text-xl font-bold mb-4 text-slate-900 border-b border-slate-200 pb-3">{cat}</h2>
                <div className="overflow-x-auto rounded-2xl border border-slate-200/60 shadow-sm">
                  <table className="w-full text-sm bg-white">
                    <thead>
                      <tr className="border-b border-slate-100 bg-slate-50/80">
                        <th className="text-left py-3 px-4 font-semibold text-slate-700">Услуга</th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-700 w-24">Ед.</th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-700 w-32">Цена, BYN</th>
                        <th className="text-left py-3 px-4 font-semibold text-slate-700 hidden sm:table-cell">Примечание</th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((item, i) => (
                        <tr key={i} className="border-b border-slate-100 hover:bg-indigo-50/30 transition">
                          <td className="py-3 px-4 text-slate-800">{item.service}</td>
                          <td className="py-3 px-4 text-slate-500">{item.unit}</td>
                          <td className="py-3 px-4 font-semibold text-indigo-600">от {item.price}</td>
                          <td className="py-3 px-4 text-slate-400 text-xs hidden sm:table-cell">{item.note || '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-14 bg-slate-50/50">
        <div className="container-custom max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center">От чего зависит цена?</h2>
          <p className="text-slate-500 text-center mb-8">Итоговая стоимость рассчитывается индивидуально после аудита объекта</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              'Площадь объекта и количество помещений',
              'Тип объекта (офис, склад, производство, квартира)',
              'Вид услуги: контракт или разовый проект',
              'Степень загрязнения и тип напольных покрытий',
              'График работ (день, ночь, выходные)',
              'Периодичность: ежедневно, еженедельно, разово',
              'Наличие зон с особыми требованиями',
              'Удалённость объекта от Минска',
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 bg-white rounded-xl p-4 border border-slate-200/60 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0 mt-1.5" />
                <span className="text-slate-700 text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-14 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white">
        <div className="container-custom text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-white">Получите точный расчёт</h2>
          <p className="text-white/80 mb-8">Заполните форму — менеджер рассчитает стоимость для вашего объекта в течение часа.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="btn bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg shadow-black/10">
              Запросить расчёт бесплатно <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            <Link href="/services" className="btn bg-white/10 text-white border border-white/20 hover:bg-white/20">
              Все услуги
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
