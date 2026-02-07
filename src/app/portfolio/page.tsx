'use client'

import { useState } from 'react'
import { portfolio } from '@/content/site'
import BeforeAfterSlider from '@/components/BeforeAfterSlider'

const categories = [
  { id: 'all', label: 'Все' },
  { id: 'general', label: 'Генеральная' },
  { id: 'post-construction', label: 'Послестроительная' },
  { id: 'shops', label: 'Магазины' },
  { id: 'pool', label: 'Бассейны' },
]

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered = activeCategory === 'all'
    ? portfolio
    : portfolio.filter(p => p.category === activeCategory)

  return (
    <div className="bg-white">
      {/* Заголовок */}
      <section className="hero-gradient py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Примеры работ</h1>
            <p className="text-lg text-slate-300">
              Результаты нашей работы на реальных объектах. Перетяните ползунок, чтобы увидеть разницу «до» и «после».
            </p>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Фильтры */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-indigo-600 to-cyan-500 text-white shadow-lg shadow-indigo-500/25'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Карточки */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map(item => (
              <BeforeAfterSlider
                key={item.id}
                before={item.before}
                after={item.after}
                title={item.title}
                description={item.description}
              />
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-slate-500 py-12">Нет примеров в этой категории</p>
          )}
        </div>
      </section>

      <div className="section-divider" />

      {/* CTA */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Хотите такой же результат?</h2>
            <p className="text-lg text-white/80 mb-8">
              Закажите бесплатный аудит объекта — мы оценим объём работ и предложим оптимальное решение
            </p>
            <a
              href="/quote"
              className="btn bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg shadow-black/10"
            >
              Запросить аудит объекта
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
