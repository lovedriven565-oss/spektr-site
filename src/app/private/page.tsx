import { Metadata } from 'next'
import { privateClient, contacts } from '@/content/site'
import { Sparkles, Check, ArrowRight, Phone, Shield, Users, Leaf } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Частным клиентам — премиальный клининг домов и квартир',
  description: 'Премиальный сервис для частных домов и квартир. Ограниченная запись — только при наличии свободных бригад. Генеральная, послестроительная уборка и химчистка.',
  alternates: { canonical: '/private' },
}

export default function PrivatePage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="py-20 md:py-28 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">{privateClient.title}</h1>
            <p className="text-xl mb-8 text-white/90">
              {privateClient.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href={privateClient.cta.path} className="btn bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg shadow-black/10">
                {privateClient.cta.text} <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <a href={`tel:${contacts.phone}`} className="btn bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 border border-white/20">
                <Phone className="w-4 h-4 mr-2" /> {contacts.phone}
              </a>
            </div>
            <div className="mt-6 inline-flex items-center bg-white/20 rounded-full px-6 py-2">
              <Sparkles className="text-white w-5 h-5 mr-2" />
              <span className="font-semibold">Минимальный чек: {privateClient.minPrice}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Преимущества */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Премиальный клининг для вашего дома</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: Users, title: 'Постоянная бригада', text: 'Одни и те же проверенные специалисты без ротации' },
                { icon: Leaf, title: 'Эко-средства', text: 'Гипоаллергенная химия, безопасная для детей и питомцев' },
                { icon: Shield, title: 'Гарантия качества', text: 'Материальная ответственность и контроль результата' },
                { icon: Sparkles, title: 'Персональный подход', text: 'Менеджер учитывает все ваши пожелания и привычки' },
              ].map((item, i) => (
                <div key={i} className="text-center group">
                  <div className="icon-box mx-auto mb-4 group-hover:scale-110">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-slate-500">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Услуги с ценами */}
      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Услуги и цены для частных клиентов</h2>
            <p className="text-slate-500 text-center mb-12 max-w-2xl mx-auto">Точная стоимость рассчитывается после осмотра объекта. Выезд менеджера — бесплатно.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {privateClient.services.map((service, index) => (
                <div key={index} className="group card flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div className="icon-box mr-4 group-hover:scale-110">
                        <span className="text-white text-lg font-bold">{index + 1}</span>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold">{service.name}</h3>
                        <p className="text-sm text-slate-500 mt-0.5">{service.description}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4 inline-flex">
                    <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 text-white text-sm font-bold px-4 py-1.5 rounded-full">
                      {service.price}
                    </span>
                  </div>

                  <ul className="space-y-2 mt-auto">
                    {service.includes.map((item, i) => (
                      <li key={i} className="flex items-center text-sm text-slate-600">
                        <Check className="w-4 h-4 text-indigo-500 mr-2 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 rounded-2xl bg-white border border-slate-200/60 shadow-sm">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-slate-800">Минимальная стоимость разового выезда</p>
                  <p className="text-sm text-slate-500">Включает работу бригады, химию и оборудование</p>
                </div>
                <span className="text-2xl font-bold gradient-text whitespace-nowrap">{privateClient.minPrice}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Дополнительно */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Дополнительные услуги</h2>
            <p className="text-slate-500 text-center mb-10 max-w-2xl mx-auto">
              Можно заказать отдельно или добавить к основной уборке
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {privateClient.extras.map((extra, i) => (
                <div key={i} className="flex items-center justify-between py-3 px-4 rounded-xl bg-slate-50/80 border border-slate-200/60 hover:border-indigo-200 transition">
                  <span className="text-sm text-slate-700">{extra.service}</span>
                  <span className="text-sm font-semibold text-indigo-600 whitespace-nowrap ml-4">{extra.price}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400 text-center mt-6">
              * Точная стоимость зависит от объёма и сложности работ. Рассчитывается после осмотра.
            </p>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Отличия */}
      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Чем премиальный клининг отличается от обычного</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-indigo-600 to-cyan-500 p-8 rounded-2xl text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.1),transparent_60%)]" />
                <div className="relative z-10">
                  <h3 className="text-xl font-semibold mb-4 text-white">Премиальный клининг SPEKTR</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start"><Check className="text-white mr-2 w-5 h-5 mt-0.5 flex-shrink-0" /><span>Персонал с опытом работы в премиум-сегменте</span></li>
                    <li className="flex items-start"><Check className="text-white mr-2 w-5 h-5 mt-0.5 flex-shrink-0" /><span>Подбор химии под каждый тип покрытия</span></li>
                    <li className="flex items-start"><Check className="text-white mr-2 w-5 h-5 mt-0.5 flex-shrink-0" /><span>Фиксированный состав бригады без ротации</span></li>
                    <li className="flex items-start"><Check className="text-white mr-2 w-5 h-5 mt-0.5 flex-shrink-0" /><span>Гарантия качества и мат. ответственность</span></li>
                    <li className="flex items-start"><Check className="text-white mr-2 w-5 h-5 mt-0.5 flex-shrink-0" /><span>Фото-отчёт по завершении работ</span></li>
                  </ul>
                </div>
              </div>
              <div className="bg-slate-100 p-8 rounded-2xl">
                <h3 className="text-xl font-semibold text-slate-800 mb-4">Обычный клининг</h3>
                <ul className="space-y-3">
                  <li className="flex items-start text-slate-600"><span className="text-slate-400 mr-2 mt-0.5 flex-shrink-0">✗</span><span>Персонал без специальной подготовки</span></li>
                  <li className="flex items-start text-slate-600"><span className="text-slate-400 mr-2 mt-0.5 flex-shrink-0">✗</span><span>Универсальные моющие средства</span></li>
                  <li className="flex items-start text-slate-600"><span className="text-slate-400 mr-2 mt-0.5 flex-shrink-0">✗</span><span>Постоянная ротация персонала</span></li>
                  <li className="flex items-start text-slate-600"><span className="text-slate-400 mr-2 mt-0.5 flex-shrink-0">✗</span><span>Ограниченная ответственность</span></li>
                  <li className="flex items-start text-slate-600"><span className="text-slate-400 mr-2 mt-0.5 flex-shrink-0">✗</span><span>Нет контроля и отчётности</span></li>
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Закажите бесплатный осмотр</h2>
            <p className="text-lg text-white/80 mb-8">
              Менеджер приедет, оценит объём работ и подготовит точный расчёт — бесплатно и без обязательств
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={privateClient.cta.path}
                className="btn bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg shadow-black/10 inline-flex items-center"
              >
                {privateClient.cta.text} <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <a href={`tel:${contacts.phone}`} className="btn bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 border border-white/20 inline-flex items-center">
                <Phone className="w-4 h-4 mr-2" /> Позвонить
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-4 justify-center text-sm text-white/70">
              <span>✓ Осмотр бесплатно</span>
              <span>✓ Расчёт в день обращения</span>
              <span>✓ Гарантия на результат</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
