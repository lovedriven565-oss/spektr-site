import { Metadata } from 'next'
import { workProcess } from '@/content/site'
import { FileText, ClipboardCheck, FileStack, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Как мы работаем — процесс клининга SPEKTR',
  description: 'Аудит объекта за 24 часа, технологическая карта, подбор химии под покрытия, фото-отчёты и чек-листы. Прозрачный процесс клининга от заявки до контроля.',
  alternates: { canonical: '/how' },
}

export default function HowPage() {
  // Функция для получения иконки по названию
  const getStepIcon = (step: number) => {
    switch (step) {
      case 0:
        return <FileText className="w-6 h-6 text-white" />;
      case 1:
        return <ClipboardCheck className="w-6 h-6 text-white" />;
      case 2:
        return <FileStack className="w-6 h-6 text-white" />;
      case 3:
        return <CheckCircle className="w-6 h-6 text-white" />;
      default:
        return <FileText className="w-6 h-6 text-white" />;
    }
  };

  return (
    <div className="bg-white">
      {/* Заголовок */}
      <section className="hero-gradient py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">{workProcess.title}</h1>
            <p className="text-lg text-slate-300">
              {workProcess.intro}
            </p>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Шаги процесса */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {workProcess.steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Номер шага */}
                <div className="flex items-center">
                  <div className="icon-box rounded-full mr-4">
                    <span className="text-white text-xl font-semibold">{index + 1}</span>
                  </div>
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                </div>
                
                {/* Описание */}
                <div className="mt-4 pl-16">
                  <p className="text-slate-700">{step.description}</p>
                </div>
                
                {/* Линия соединения (кроме последнего элемента) */}
                {index < workProcess.steps.length - 1 && (
                  <div className="hidden md:block absolute left-6 top-12 bottom-0 w-px bg-slate-200"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Пример технологической карты */}
      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">{workProcess.techCardExample.title}</h2>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-8 shadow-lg shadow-indigo-500/5">
              <div className="space-y-3">
                {workProcess.techCardExample.lines.map((line, index) => (
                  <div key={index} className="flex">
                    <div className="w-4 h-4 rounded-full bg-indigo-100 flex-shrink-0 mt-1 mr-3">
                      <div className="w-2 h-2 rounded-full bg-indigo-600 m-1"></div>
                    </div>
                    <p className="text-slate-700">{line}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Преимущества процесса */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Наша модель: Service Operator</h2>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="icon-box flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Единая точка ответственности</h3>
                  <p className="text-slate-600">SPEKTR — экосистема профессионального клининга: мы не просто предоставляем исполнителей, а полностью управляем результатом на объекте по SLA.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="icon-box flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Технологическая архитектура сервиса</h3>
                  <p className="text-slate-600">Мы проектируем технологическую карту, подбираем химию и оборудование под покрытие и управляем выделенными мобильными командами под задачи вашего объекта.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="icon-box flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Масштаб с качеством boutique-сервиса</h3>
                  <p className="text-slate-600">Благодаря CRM, цифровым чек-листам и фото-отчётам в реальном времени мы масштабируемся на объекты любого размера, сохраняя премиальный контроль качества.</p>
                </div>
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
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Начните работать с нами сегодня</h2>
            <p className="text-lg text-white/80 mb-8">
              Запросите аудит объекта и получите подробную технологическую карту и коммерческое предложение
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
