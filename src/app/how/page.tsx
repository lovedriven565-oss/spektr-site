import { workProcess } from '@/content/site'
import { FileText, ClipboardCheck, FileStack, CheckCircle } from 'lucide-react'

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
      <section className="py-16 md:py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Как мы работаем</h1>
            <p className="text-lg text-slate-700">
              Наш процесс организации клининга объектов построен на аудите, технологических картах и фото-контроле
            </p>
          </div>
        </div>
      </section>

      {/* Шаги процесса */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {workProcess.steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Номер шага */}
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 flex items-center justify-center mr-4">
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

      {/* Пример технологической карты */}
      <section className="py-16 bg-slate-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">{workProcess.techCardExample.title}</h2>
            <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-indigo-600">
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

      {/* Преимущества процесса */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Преимущества нашего подхода</h2>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Управляемое качество</h3>
                  <p className="text-slate-700">Каждый объект имеет свою технологическую карту с четкими критериями приемки работ</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Фото-отчетность</h3>
                  <p className="text-slate-700">Регулярные фото-отчеты и чек-листы позволяют контролировать качество без вашего присутствия</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Снижение рисков</h3>
                  <p className="text-slate-700">Тестирование химии на покрытиях и подбор методов уборки исключают риск порчи имущества</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Начните работать с нами сегодня</h2>
            <p className="text-lg mb-8">
              Запросите аудит объекта и получите подробную технологическую карту и коммерческое предложение
            </p>
            <a 
              href="/quote" 
              className="btn bg-white text-indigo-600 hover:bg-indigo-50"
            >
              Запросить аудит объекта
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
