import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Info, CheckCircle2, Sparkles, Building2, Home, Briefcase, Factory, Warehouse, Store, Droplets, Armchair } from 'lucide-react'
import { prices } from '@/content/site'
import Breadcrumbs from '@/components/Breadcrumbs'
import AnimateOnScroll from '@/components/AnimateOnScroll'

export const metadata: Metadata = {
  title: 'Цены на клининг в Минске — прайс-лист Спектр 2025',
  description: 'Актуальные цены на все виды клининговых услуг в Минске: контрактная уборка от 3.80 BYN/м², генеральная от 6 BYN/м², послестрой от 7 BYN/м². Онлайн-калькулятор.',
  alternates: { canonical: 'https://spektrclean.by/prices' },
  openGraph: {
    title: 'Цены на клининг в Минске — прайс-лист Спектр 2025',
    description: 'Прайс-лист на клининговые услуги. Контракт, разовые работы, специализации.',
    type: 'website',
    locale: 'be_BY',
  },
}

const categoryIcons: Record<string, React.ReactNode> = {
  'B2B Контракт': <Briefcase className="w-5 h-5" />,
  'Разовые работы': <Sparkles className="w-5 h-5" />,
  'Специализация': <Factory className="w-5 h-5" />,
  'Окна и фасады': <Droplets className="w-5 h-5" />,
  'Полы и мебель': <Armchair className="w-5 h-5" />,
  'Розница': <Store className="w-5 h-5" />,
}

const categoryGradients: Record<string, string> = {
  'B2B Контракт': 'from-indigo-500 to-indigo-600',
  'Разовые работы': 'from-emerald-500 to-emerald-600',
  'Специализация': 'from-purple-500 to-purple-600',
  'Окна и фасады': 'from-cyan-500 to-cyan-600',
  'Полы и мебель': 'from-amber-500 to-amber-600',
  'Розница': 'from-rose-500 to-rose-600',
}

const categories = [...new Set(prices.items.map(i => i.category))]

export default function PricesPage() {
  return (
    <div className="bg-slate-50/50 min-h-screen">
      <Breadcrumbs items={[{ label: 'Цены' }]} />

      {/* Hero */}
      <section className="relative py-16 md:py-24 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-slate-900 to-cyan-900" />
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-500/20 via-transparent to-transparent" />
        
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6 text-sm text-indigo-200">
              <Sparkles className="w-4 h-4" />
              Актуальный прайс-лист 2025
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">
              Цены на клининг в <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Минске</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Прозрачное ценообразование без скрытых платежей. Точная стоимость после бесплатного аудита.
            </p>
            
            {/* Price Cards Hero */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
              {[
                { price: '3.80', unit: 'BYN/м²', label: 'Контракт SLA', icon: Building2, color: 'indigo' },
                { price: '6.00', unit: 'BYN/м²', label: 'Генеральная', icon: Home, color: 'emerald' },
                { price: '7.00', unit: 'BYN/м²', label: 'Послестрой', icon: Sparkles, color: 'amber' },
              ].map((item, i) => (
                <AnimateOnScroll key={item.label} delay={i * 0.1}>
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 hover:bg-white/15 transition-all group">
                    <div className={`w-10 h-10 rounded-xl bg-${item.color}-500/20 flex items-center justify-center mb-3 mx-auto group-hover:scale-110 transition-transform`}>
                      <item.icon className={`w-5 h-5 text-${item.color}-400`} />
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">
                      от {item.price}
                    </div>
                    <div className="text-sm text-slate-400 mb-2">{item.unit}</div>
                    <div className="text-sm font-medium text-slate-300">{item.label}</div>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Info Banner */}
      <section className="py-8">
        <div className="container-custom max-w-4xl">
          <div className="bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-2xl p-6 md:p-8 text-white shadow-xl shadow-indigo-500/20">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                <Info className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-2">Важная информация</h3>
                <p className="text-white/90 text-sm leading-relaxed mb-3">
                  {prices.disclaimer}
                </p>
                <p className="text-white/80 text-sm leading-relaxed">
                  {prices.note}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Price Cards by Category */}
      <section className="py-12 md:py-16">
        <div className="container-custom max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Прайс-лист на услуги
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Все цены указаны с учётом профессиональной химии и оборудования
            </p>
          </div>

          <div className="space-y-12">
            {categories.map((cat, catIndex) => {
              const items = prices.items.filter(i => i.category === cat)
              const gradient = categoryGradients[cat] || 'from-slate-500 to-slate-600'
              const icon = categoryIcons[cat] || <Sparkles className="w-5 h-5" />
              
              return (
                <AnimateOnScroll key={cat} delay={catIndex * 0.1}>
                  <div className="bg-white rounded-3xl shadow-sm border border-slate-200/60 overflow-hidden">
                    {/* Category Header */}
                    <div className={`bg-gradient-to-r ${gradient} px-6 py-4`}>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white">
                          {icon}
                        </div>
                        <h3 className="text-xl font-bold text-white">{cat}</h3>
                        <span className="ml-auto text-white/80 text-sm bg-white/20 px-3 py-1 rounded-full">
                          {items.length} услуг
                        </span>
                      </div>
                    </div>
                    
                    {/* Services Grid */}
                    <div className="p-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {items.map((item, i) => (
                          <div 
                            key={i} 
                            className="group bg-slate-50 rounded-xl p-4 border border-slate-100 hover:border-indigo-200 hover:shadow-md hover:shadow-indigo-500/5 transition-all duration-300"
                          >
                            <div className="flex items-start justify-between gap-3 mb-3">
                              <h4 className="font-semibold text-slate-800 text-sm leading-snug flex-1 group-hover:text-indigo-700 transition-colors">
                                {item.service}
                              </h4>
                            </div>
                            
                            <div className="flex items-end justify-between">
                              <div>
                                <div className="text-xs text-slate-400 mb-1">Единица</div>
                                <div className="text-sm font-medium text-slate-600 bg-white px-2 py-1 rounded-lg border border-slate-200">
                                  {item.unit}
                                </div>
                              </div>
                              
                              <div className="text-right">
                                <div className="text-xs text-slate-400 mb-1">Цена</div>
                                <div className="text-xl font-bold text-indigo-600">
                                  {item.price < 10 ? item.price.toFixed(2) : item.price}
                                  <span className="text-sm font-normal text-slate-500 ml-1">BYN</span>
                                </div>
                              </div>
                            </div>
                            
                            {item.note && (
                              <div className="mt-3 pt-3 border-t border-slate-200">
                                <p className="text-xs text-slate-500 leading-relaxed">
                                  {item.note}
                                </p>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </AnimateOnScroll>
              )
            })}
          </div>
        </div>
      </section>

      {/* Price Factors */}
      <section className="py-14 bg-white">
        <div className="container-custom max-w-5xl">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
              От чего зависит цена?
            </h2>
            <p className="text-slate-500">
              Итоговая стоимость рассчитывается индивидуально после аудита объекта
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Building2, title: 'Площадь', desc: 'Объект и количество помещений' },
              { icon: Briefcase, title: 'Тип объекта', desc: 'Офис, склад, производство' },
              { icon: Sparkles, title: 'Загрязнение', desc: 'Степень и тип покрытий' },
              { icon: Droplets, title: 'График', desc: 'День, ночь, выходные' },
            ].map((item, i) => (
              <AnimateOnScroll key={item.title} delay={i * 0.05}>
                <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 hover:border-indigo-200 hover:shadow-md transition-all">
                  <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center mb-3">
                    <item.icon className="w-5 h-5 text-indigo-600" />
                  </div>
                  <h3 className="font-semibold text-slate-800 mb-1">{item.title}</h3>
                  <p className="text-sm text-slate-500">{item.desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-indigo-700 to-cyan-600" />
        <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.1%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')]" />
        
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Получите точный расчёт
            </h2>
            <p className="text-lg text-white/80 mb-8">
              Менеджер выедет на объект, оценит объём работ и подготовит коммерческое предложение
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/quote" 
                className="inline-flex items-center justify-center gap-2 bg-white text-indigo-600 px-8 py-4 rounded-xl font-semibold hover:bg-indigo-50 transition-all shadow-lg shadow-black/10 hover:shadow-xl hover:scale-105"
              >
                Запросить расчёт бесплатно
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link 
                href="/services" 
                className="inline-flex items-center justify-center gap-2 bg-white/10 text-white border border-white/30 px-8 py-4 rounded-xl font-semibold hover:bg-white/20 transition-all"
              >
                Все услуги
              </Link>
            </div>
            
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-white/70 text-sm">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Аудит за 24 часа
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Без обязательств
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Фиксированная цена
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
