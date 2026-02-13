import { Metadata } from 'next'
import { specializations } from '@/content/site'
import { ShieldCheck, Server, Car, TrendingUp } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Отраслевые решения — специализированный клининг',
  description: 'Клининг пищевых производств (HACCP), серверных помещений (HEPA H14, антистатик), паркингов (Salt Reset, ГСМ). Протоколы и кейсы для каждой отрасли.',
  alternates: { canonical: '/specialization' },
}

export default function SpecializationPage() {
  const getIconComponent = (id: string) => {
    switch (id) {
      case 'food':
        return <ShieldCheck className="w-12 h-12 text-white" />;
      case 'server':
        return <Server className="w-12 h-12 text-white" />;
      case 'parking':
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
              Специализированный клининг для объектов со строгими требованиями и особенностями эксплуатации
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
                        <h3 className="text-xl font-semibold mb-3">HACCP-подход</h3>
                        <ul className="space-y-2 mb-6">
                          <li>Цветовая кодировка инвентаря для разных зон</li>
                          <li>Сертифицированные моющие средства для пищевых производств</li>
                          <li>Медицинские книжки у всего персонала (при необходимости)</li>
                          <li>Соблюдение протоколов безопасности пищевого производства</li>
                        </ul>
                        <div className="bg-emerald-50 p-5 rounded-xl border border-emerald-200/50">
                          <div className="flex items-start gap-3">
                            <TrendingUp className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="font-semibold text-slate-800 mb-1">Кейс: Пищевое производство, 1 800 м²</p>
                              <p className="text-sm text-slate-600">Мойка и дезинфекция цеха за 1 технологическое окно (6 ч). 4 специалиста + HACCP-химия. Результат — успешное прохождение проверки без замечаний.</p>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                    
                    {spec.id === 'server' && (
                      <>
                        <h3 className="text-xl font-semibold mb-3">Протокол ПИЛОТ</h3>
                        <p className="text-sm text-slate-500 mb-3">
                          <strong>П</strong>одготовка — <strong>И</strong>нвентаризация — <strong>Л</strong>окализация — <strong>О</strong>чистка — <strong>Т</strong>естирование
                        </p>
                        <ul className="space-y-2 mb-6">
                          <li><strong>Подготовка:</strong> согласование границ работ с IT-отделом</li>
                          <li><strong>Инвентаризация:</strong> HEPA-фильтрация класса H14 (при необходимости), антистатический инвентарь</li>
                          <li><strong>Локализация:</strong> зонирование — работаем только в согласованных зонах, без отключения стоек</li>
                          <li><strong>Очистка:</strong> сухие методы для электронного оборудования, антистатические средства</li>
                          <li><strong>Тестирование:</strong> замер уровня пыли после уборки, фото-отчёт</li>
                        </ul>
                        <div className="bg-blue-50 p-5 rounded-xl border border-blue-200/50">
                          <div className="flex items-start gap-3">
                            <TrendingUp className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="font-semibold text-slate-800 mb-1">Кейс: Серверная дата-центра, 320 м²</p>
                              <p className="text-sm text-slate-600">Обеспыливание 48 стоек и фальшпола за 2 ночные смены. Антистатическая обработка всех поверхностей. Уровень пыли снижен на 94% — подтверждено замерами.</p>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                    
                    {spec.id === 'parking' && (
                      <>
                        <h3 className="text-xl font-semibold mb-3">Комплексное обслуживание</h3>
                        <ul className="space-y-2 mb-6">
                          <li>Райдерные машины для эффективной очистки больших площадей</li>
                          <li>Salt Reset — удаление солевых отложений в зимний период</li>
                          <li>Специализированные средства для удаления ГСМ</li>
                          <li>Обеспыливание инженерных коммуникаций для снижения износа систем вентиляции</li>
                        </ul>
                        <div className="bg-amber-50 p-5 rounded-xl border border-amber-200/50">
                          <div className="flex items-start gap-3">
                            <TrendingUp className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="font-semibold text-slate-800 mb-1">Кейс: Подземный паркинг ТЦ, 4 500 м²</p>
                              <p className="text-sm text-slate-600">Ночная мойка райдером + Salt Reset после зимнего сезона. 3 специалиста, 1 ночная смена. Удалены солевые отложения на 100% площади, обеспылены коммуникации — снижен износ вентиляции.</p>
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
