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
      <section className="py-16 md:py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Отраслевые решения</h1>
            <p className="text-lg text-slate-700">
              Специализированный клининг для объектов со строгими требованиями и особенностями эксплуатации
            </p>
          </div>
        </div>
      </section>

      {/* Детальное описание специализаций */}
      <section className="py-16">
        <div className="container-custom">
          <div className="space-y-16">
            {specializations.map((spec) => (
              <div key={spec.id} className="flex flex-col md:flex-row md:items-start gap-8">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 flex items-center justify-center">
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
                        <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-indigo-600 mt-4">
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

      {/* CTA */}
      <section className="py-16 bg-slate-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Нужна консультация специалиста?</h2>
            <p className="text-lg text-slate-700 mb-8">
              Наши эксперты помогут подобрать оптимальное решение для вашей отрасли
            </p>
            <a 
              href="/quote" 
              className="btn btn-primary"
            >
              Запросить аудит объекта
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
