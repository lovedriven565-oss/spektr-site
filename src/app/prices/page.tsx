'use client'

import { useState } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { 
  ArrowRight, Info, CheckCircle2, Sparkles, Building2, Home, 
  Briefcase, Factory, Warehouse, Store, Droplets, Armchair,
  CheckCircle, MessageCircle, Send, Calculator
} from 'lucide-react'
import { prices, siteConfig } from '@/content/site'
import Breadcrumbs from '@/components/Breadcrumbs'
import AnimateOnScroll from '@/components/AnimateOnScroll'

// Note: Metadata must be in a separate layout or handled differently for Client Components if using Next.js 13+ app router
// For simplicity in this rewrite, we'll focus on the UI. In a real app, 
// you'd export metadata from a layout.tsx or a parent server component.

const categoryIcons: Record<string, any> = {
  'B2B Контракт': Briefcase,
  'Разовые работы': Sparkles,
  'Специализация': Factory,
  'Окна и фасады': Droplets,
  'Полы и мебель': Armchair,
  'Розница': Store,
}

const categories = [...new Set(prices.items.map(i => i.category))]

export default function PricesPage() {
  const [activeCategory, setActiveCategory] = useState(categories[0])

  const filteredItems = prices.items.filter(item => item.category === activeCategory)
  const ActiveIcon = categoryIcons[activeCategory] || Sparkles

  return (
    <div className="bg-white min-h-screen">
      <Breadcrumbs items={[{ label: 'Цены' }]} />

      {/* Hero Section - More modern & clean */}
      <section className="relative py-16 md:py-24 overflow-hidden bg-slate-50">
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 rounded-full px-4 py-1.5 mb-6 text-sm text-indigo-600 font-medium">
              <Sparkles className="w-4 h-4" />
              Актуальные цены 2025
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-slate-900 tracking-tight">
              Прозрачная стоимость <span className="text-indigo-600">клининга</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Без скрытых наценок и переплат. Называем окончательную цену после бесплатного осмотра объекта.
            </p>

            {/* Quick Pricing Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
              {[
                { price: '3.80', label: 'Уборка по договору', unit: 'BYN / м²' },
                { price: '6.00', label: 'Генеральная уборка', unit: 'BYN / м²' },
                { price: '8.00', label: 'Химчистка мебели', unit: 'BYN / шт' },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                  <p className="text-sm text-slate-500 mb-1">{item.label}</p>
                  <p className="text-3xl font-bold text-slate-900">от {item.price}</p>
                  <p className="text-xs text-slate-400 mt-1 font-medium">{item.unit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Category Navigation - Sticky on Desktop */}
      <section className="sticky top-20 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100 py-4">
        <div className="container-custom">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar justify-start md:justify-center">
            {categories.map((cat) => {
              const Icon = categoryIcons[cat] || Sparkles
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all whitespace-nowrap ${
                    activeCategory === cat
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 scale-105'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {cat}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Main Content - Dynamic Category View */}
      <section className="py-12 md:py-20">
        <div className="container-custom max-w-5xl">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            
            {/* Sidebar info - Hidden on mobile */}
            <div className="hidden lg:block w-72 sticky top-44">
              <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-100">
                <ActiveIcon className="w-12 h-12 mb-6 opacity-80" />
                <h2 className="text-2xl font-bold mb-4">{activeCategory}</h2>
                <p className="text-indigo-100 text-sm leading-relaxed mb-6">
                  {activeCategory === 'B2B Контракт' && 'Регулярное обслуживание коммерческих площадей с выделенным менеджером и контролем качества.'}
                  {activeCategory === 'Разовые работы' && 'Эффективные решения для наведения порядка после событий, переездов или ремонта.'}
                  {activeCategory === 'Специализация' && 'Профессиональный подход к объектам с особыми требованиями чистоты и безопасности.'}
                  {activeCategory === 'Окна и фасады' && 'Профессиональная мойка остекления любой сложности, включая высотные работы.'}
                  {activeCategory === 'Полы и мебель' && 'Глубокая очистка и восстановление поверхностей специализированной техникой.'}
                </p>
                <Link href="/quote" className="flex items-center gap-2 text-white font-bold hover:gap-3 transition-all">
                  Запросить расчет <ArrowRight className="w-5 h-5" />
                </Link>
              </div>

              <div className="mt-8 p-6 rounded-2xl border border-slate-100 bg-slate-50/50">
                <h4 className="font-bold text-slate-900 mb-3 text-sm flex items-center gap-2">
                  <Info className="w-4 h-4 text-indigo-500" />
                  Важно знать
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Минимальный заказ — от 200 BYN. Цена зависит от степени загрязнения и удаленности объекта.
                </p>
              </div>
            </div>

            {/* Price Table / Cards Grid */}
            <div className="flex-1 w-full">
              <div className="space-y-4">
                {filteredItems.map((item, i) => (
                  <AnimateOnScroll key={i}>
                    <div className="group bg-white rounded-2xl p-5 md:p-6 border border-slate-100 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/5 transition-all flex flex-col md:flex-row md:items-center gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                            {item.service}
                          </h3>
                          {i === 0 && (
                            <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">Популярно</span>
                          )}
                        </div>
                        <p className="text-sm text-slate-500 max-w-md">{item.note}</p>
                      </div>
                      
                      <div className="flex items-center justify-between md:justify-end gap-6 md:min-w-[240px]">
                        <div className="text-right">
                          <div className="text-2xl font-black text-slate-900 leading-none">
                            {item.price}
                          </div>
                          <div className="text-[10px] text-slate-400 font-bold uppercase mt-1 tracking-tight">
                            {item.unit}
                          </div>
                        </div>
                        
                        <Link 
                          href={`/quote?service=${encodeURIComponent(item.service)}`}
                          className="bg-slate-900 text-white p-3 rounded-xl hover:bg-indigo-600 transition-all shadow-md group-hover:scale-105"
                          aria-label="Заказать"
                        >
                          <Send className="w-5 h-5" />
                        </Link>
                      </div>
                    </div>
                  </AnimateOnScroll>
                ))}
              </div>

              {/* Mobile Info Card */}
              <div className="mt-8 lg:hidden bg-indigo-50 rounded-2xl p-6 border border-indigo-100">
                <div className="flex items-center gap-3 mb-3">
                  <Info className="w-5 h-5 text-indigo-600" />
                  <p className="font-bold text-indigo-900">Порядок цен</p>
                </div>
                <p className="text-sm text-indigo-800/80 leading-relaxed">
                  Итоговая стоимость фиксируется после бесплатного аудита. Мы учитываем площадь, график и сложность работ.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator Integration - Subtle */}
      <section className="py-16 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-500 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>
        
        <div className="container-custom relative z-10 text-center max-w-3xl mx-auto">
          <Calculator className="w-12 h-12 mx-auto mb-6 text-indigo-400" />
          <h2 className="text-3xl font-bold mb-4">Хотите точный расчет?</h2>
          <p className="text-slate-400 mb-8">
            Наш менеджер выедет к вам в любую точку Минска совершенно бесплатно. Составим смету и технологическую карту за 15 минут.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="btn btn-primary px-8">
              Вызвать менеджера
            </Link>
            <Link href={siteConfig.Telegram} target="_blank" className="btn bg-white/10 text-white border-white/20 hover:bg-white/20 px-8">
              Узнать в Telegram
            </Link>
          </div>
        </div>
      </section>

      {/* Simple FAQ / Help */}
      <section className="py-16 md:py-24">
        <div className="container-custom max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">От чего зависит цена?</h2>
            <p className="text-slate-500">4 фактора, которые влияют на итоговую сумму в договоре</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: 'Площадь и тип объекта', text: 'Чем больше площадь, тем ниже цена за квадратный метр. Склады дешевле офисов из-за сложности покрытий.' },
              { title: 'Степень загрязнения', text: 'Уборка после капремонта требует больше времени и химии, чем обычное поддерживающее обслуживание.' },
              { title: 'График и время', text: 'Ночные смены и работы в праздничные дни могут иметь повышающий коэффициент.' },
              { title: 'Дополнительные опции', text: 'Мойка окон на высоте, кристаллизация мрамора или химчистка мебели рассчитываются отдельно.' },
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center flex-shrink-0 text-slate-900 font-bold">
                  {i + 1}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">{item.title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Footer */}
      <section className="py-12 border-t border-slate-100">
        <div className="container-custom flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500">
          <div className="flex items-center gap-2 font-bold text-slate-900 italic">ОФИЦИАЛЬНЫЙ ДОГОВОР</div>
          <div className="flex items-center gap-2 font-bold text-slate-900">ГАРАНТИЯ КАЧЕСТВА ПО SLA</div>
          <div className="flex items-center gap-2 font-bold text-slate-900 uppercase tracking-widest">Безопасная химия</div>
          <div className="flex items-center gap-2 font-bold text-slate-900">7+ ЛЕТ ОПЫТА</div>
        </div>
      </section>
    </div>
  )
}
