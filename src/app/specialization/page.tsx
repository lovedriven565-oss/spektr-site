import { specializations } from '@/content/site'
import { ShieldCheck, Server, Car } from 'lucide-react'

export default function SpecializationPage() {
  // Функция для получения иконки по ID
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
                <div>
                  <h2 className="text-2xl font-bold mb-4">{spec.title}</h2>
                  <div className="prose prose-slate max-w-none">
                    <p className="text-lg mb-4">{spec.description}</p>
                    {spec.id === 'food' && (
                      <>
                        <h3 className="text-xl font-semibold mb-3">HACCP-подход</h3>
                        <ul className="space-y-2 mb-4">
                          <li>Цветовая кодировка инвентаря для разных зон</li>
                          <li>Сертифицированные моющие средства для пищевых производств</li>
                          <li>Медицинские книжки у всего персонала (при необходимости)</li>
                          <li>Соблюдение протоколов безопасности пищевого производства</li>
                        </ul>
                      </>
                    )}
                    
                    {spec.id === 'server' && (
                      <>
                        <h3 className="text-xl font-semibold mb-3">Протокол ПИЛОТ</h3>
                        <ul className="space-y-2 mb-4">
                          <li>HEPA-фильтрация класса H14 (при необходимости)</li>
                          <li>Сухие методы уборки для электронного оборудования</li>
                          <li>Антистатические средства для чувствительных поверхностей</li>
                          <li>Чёткая граница работ - без отключения серверов</li>
                        </ul>
                      </>
                    )}
                    
                    {spec.id === 'parking' && (
                      <>
                        <h3 className="text-xl font-semibold mb-3">Комплексное обслуживание</h3>
                        <ul className="space-y-2 mb-4">
                          <li>Райдерные машины для эффективной очистки больших площадей</li>
                          <li>Salt Reset - удаление солевых отложений в зимний период</li>
                          <li>Специализированные средства для удаления ГСМ</li>
                          <li>Обеспыливание инженерных коммуникаций для снижения износа систем вентиляции</li>
                        </ul>
                        <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-200/50 mt-4">
                          <p className="text-slate-700">Снижаем износ систем вентиляции за счет полного обеспыливания площади.</p>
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
