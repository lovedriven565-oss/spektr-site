import { Metadata } from 'next'
import { specializations } from '@/content/site'
import { ShieldCheck, Server, Car, TrendingUp } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Отраслевые решения — специализированный клининг',
  description: 'Нишевые направления с повышенными требованиями: Food Industry Care, Server Room Care (пилот), Industrial Heavy. Работаем по аудиту и технологической карте.',
  alternates: { canonical: '/specialization' },
}

export default function SpecializationPage() {
  const getIconComponent = (id: string) => {
    switch (id) {
      case 'food':
        return <ShieldCheck className="w-12 h-12 text-white" />;
      case 'server':
        return <Server className="w-12 h-12 text-white" />;
      case 'industrial':
        return <Car className="w-12 h-12 text-white" />;
      default:
        return <ShieldCheck className="w-12 h-12 text-white" />;
    }
  };

  return (
    <div className="bg-white">
      {/* Заголовок */}
      <section className="hero-gradient py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Отраслевые решения</h1>
            <p className="text-lg text-slate-300">
              Нишевые направления с повышенными требованиями к безопасности, регламентам и контролю
            </p>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Детальное описание специализаций */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="space-y-16">
            {specializations.map((spec) => (
              <div key={spec.id} className="flex flex-col md:flex-row md:items-start gap-8">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/25">
                    {getIconComponent(spec.id)}
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-4">{spec.title}</h2>
                  <div className="prose prose-slate max-w-none">
                    <p className="text-lg mb-4">{spec.description}</p>
                    {spec.id === 'food' && (
                      <>
                        <h3 className="text-xl font-semibold mb-3">Food Industry Care</h3>
                        <ul className="space-y-2 mb-6">
                          <li>Санитарные разрывы и раздельные зоны</li>
                          <li>Контроль перекрёстного загрязнения (цветовая кодировка инвентаря)</li>
                          <li>Химия с пищевым допуском / по согласованию регламента</li>
                          <li>Персонал — по требованиям заказчика (в т.ч. медкнижки, если требуется)</li>
                          <li>Техкарта + чек-лист + фото-отчёт</li>
                        </ul>
                        <div className="bg-emerald-50 p-5 rounded-xl border border-emerald-200/50">
                          <div className="flex items-start gap-3">
                            <TrendingUp className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="font-semibold text-slate-800 mb-1">Принцип работы</p>
                              <p className="text-sm text-slate-600">Работаем строго по санитарным регламентам объекта и технологическим картам. Ответственность за HACCP-систему предприятия и внутренние процедуры остаётся у заказчика.</p>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                    
                    {spec.id === 'server' && (
                      <>
                        <h3 className="text-xl font-semibold mb-3">Server Room Care (пилот)</h3>
                        <ul className="space-y-2 mb-6">
                          <li>Сухая чистка и HEPA-вакуумирование (H14 при необходимости)</li>
                          <li>Антистатический подход (в т.ч. обработка пола по согласованию)</li>
                          <li>Без влаги рядом с оборудованием (исключения — только по регламенту клиента)</li>
                          <li>Инструктаж персонала для работы в IT-зонах</li>
                          <li>Чек-лист + фото-отчёт</li>
                        </ul>
                        <div className="bg-blue-50 p-5 rounded-xl border border-blue-200/50">
                          <div className="flex items-start gap-3">
                            <TrendingUp className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="font-semibold text-slate-800 mb-1">Границы работ</p>
                              <p className="text-sm text-slate-600">Не выполняем вмешательство внутрь оборудования и любые операции, требующие отключения стоек/серверов.</p>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                    
                    {spec.id === 'industrial' && (
                      <>
                        <h3 className="text-xl font-semibold mb-3">Industrial Heavy</h3>
                        <ul className="space-y-2 mb-6">
                          <li>Аудит загрязнений и зон риска</li>
                          <li>Подбор методов под покрытие и тип загрязнений</li>
                          <li>План работ и критерии приёмки</li>
                          <li>Привлечение спецтехники/промальпа при необходимости</li>
                          <li>Контроль качества и отчётность</li>
                        </ul>
                        <div className="bg-amber-50 p-5 rounded-xl border border-amber-200/50">
                          <div className="flex items-start gap-3">
                            <TrendingUp className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="font-semibold text-slate-800 mb-1">Условия выполнения</p>
                              <p className="text-sm text-slate-600">Если объект требует специальных допусков и режимов, работаем строго по требованиям заказчика и правилам ТБ.</p>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* CTA */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Нужна консультация специалиста?</h2>
            <p className="text-lg text-white/80 mb-8">
              Наши эксперты помогут подобрать оптимальное решение для вашей отрасли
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
