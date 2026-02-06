import { privateClient } from '@/content/site'
import { Sparkles, Check, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function PrivatePage() {
  return (
    <div className="bg-white">
      {/* Заголовок с градиентным фоном */}
      <section className="py-20 md:py-28 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">{privateClient.title}</h1>
            <p className="text-xl mb-8">
              {privateClient.description}
            </p>
            <div className="flex justify-center items-center">
              <span className="inline-flex items-center bg-white/20 rounded-full px-6 py-2">
                <Sparkles className="text-white w-5 h-5 mr-2" />
                <span className="font-semibold">Минимальный чек: {privateClient.minPrice}</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Преимущества премиального клининга */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Премиальный клининг для вашего дома</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="group card">
                <h3 className="text-xl font-semibold mb-4">Индивидуальный подход</h3>
                <p className="text-slate-600 mb-4">
                  Разрабатываем индивидуальную программу уборки с учетом особенностей вашего дома и личных предпочтений
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <Check className="text-indigo-600 mr-2 w-5 h-5" />
                    <span>Персональный менеджер</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="text-indigo-600 mr-2 w-5 h-5" />
                    <span>Учёт ваших пожеланий</span>
                  </li>
                </ul>
              </div>
              
              <div className="group card">
                <h3 className="text-xl font-semibold mb-4">Премиальные материалы</h3>
                <p className="text-slate-600 mb-4">
                  Используем только безопасные гипоаллергенные средства премиум-класса от ведущих производителей
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <Check className="text-indigo-600 mr-2 w-5 h-5" />
                    <span>Экологичные средства</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="text-indigo-600 mr-2 w-5 h-5" />
                    <span>Профессиональное оборудование</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Услуги для частных клиентов */}
      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Наши услуги для частных клиентов</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {privateClient.services.map((service, index) => (
                <div key={index} className="group card">
                  <div className="icon-box rounded-full mb-4 group-hover:scale-110">
                    <span className="text-white text-xl font-bold">{index + 1}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{service}</h3>
                  <p className="text-slate-600">
                    {index === 0 && "Тщательная очистка после завершения строительных или ремонтных работ"}
                    {index === 1 && "Глубокая уборка всего дома или отдельных помещений"}
                    {index === 2 && "Профессиональная чистка мягкой мебели и ковров"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Отличия от обычного клининга */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Чем премиальный клининг отличается от обычного</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-indigo-600 to-cyan-500 p-8 rounded-2xl text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.1),transparent_60%)]" />
                <div className="relative z-10">
                <h3 className="text-xl font-semibold mb-4 text-white">Премиальный клининг SPEKTR</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Check className="text-white mr-2 w-5 h-5 mt-0.5" />
                    <span>Профессиональный персонал с опытом работы в премиум-сегменте</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-white mr-2 w-5 h-5 mt-0.5" />
                    <span>Тщательный подбор химии под каждый тип покрытия</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-white mr-2 w-5 h-5 mt-0.5" />
                    <span>Фиксированный состав бригады без ротации</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="text-white mr-2 w-5 h-5 mt-0.5" />
                    <span>Гарантия качества и материальная ответственность</span>
                  </li>
                </ul>
                </div>
              </div>
              
              <div className="bg-slate-100 p-8 rounded-2xl">
                <h3 className="text-xl font-semibold text-slate-800 mb-4">Обычный клининг</h3>
                <ul className="space-y-3">
                  <li className="flex items-start text-slate-700">
                    <span className="text-slate-400 mr-2 w-5 h-5 mt-0.5">✗</span>
                    <span>Персонал без специальной подготовки</span>
                  </li>
                  <li className="flex items-start text-slate-700">
                    <span className="text-slate-400 mr-2 w-5 h-5 mt-0.5">✗</span>
                    <span>Универсальные моющие средства</span>
                  </li>
                  <li className="flex items-start text-slate-700">
                    <span className="text-slate-400 mr-2 w-5 h-5 mt-0.5">✗</span>
                    <span>Постоянная ротация персонала</span>
                  </li>
                  <li className="flex items-start text-slate-700">
                    <span className="text-slate-400 mr-2 w-5 h-5 mt-0.5">✗</span>
                    <span>Ограниченная ответственность</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Заказать премиальный клининг</h2>
            <p className="text-xl text-white/80 mb-8">
              Мы разработаем индивидуальное предложение для вашего дома или квартиры
            </p>
            <Link 
              href={privateClient.cta.path}
              className="btn bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg shadow-black/10 inline-flex items-center"
            >
              {privateClient.cta.text} <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
