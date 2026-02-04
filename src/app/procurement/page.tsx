import { procurement } from '@/content/site'
import { Building, FileText, ShieldCheck, Settings } from 'lucide-react'

export default function ProcurementPage() {
  // Функция для получения иконки по названию
  const getIconComponent = (index: number) => {
    switch (index) {
      case 0:
        return <Building className="w-8 h-8 text-indigo-600" />;
      case 1:
        return <FileText className="w-8 h-8 text-indigo-600" />;
      case 2:
        return <ShieldCheck className="w-8 h-8 text-indigo-600" />;
      case 3:
        return <Settings className="w-8 h-8 text-indigo-600" />;
      default:
        return <FileText className="w-8 h-8 text-indigo-600" />;
    }
  };

  return (
    <div className="bg-white">
      {/* Заголовок */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Тендерный кит</h1>
            <p className="text-lg text-slate-700">
              Информационные материалы для подготовки тендерной документации
            </p>
          </div>
        </div>
      </section>

      {/* Карточки документов */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {procurement.map((item, index) => (
              <div key={index} className="card">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-lg bg-indigo-100 flex items-center justify-center flex-shrink-0">
                    {getIconComponent(index)}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-slate-700">{item.description}</p>
                    <div className="mt-4">
                      <button className="text-indigo-600 font-medium flex items-center hover:text-indigo-800 transition">
                        Скачать документ <FileText className="ml-2 w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Дополнительная информация */}
      <section className="py-16 bg-slate-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Требования к участникам тендера</h2>
            
            <div className="bg-white rounded-lg shadow-sm p-8">
              <div className="space-y-4">
                <p className="text-slate-700">
                  Для участия в тендере на клининговые услуги от компании SPEKTR необходимо предоставить:
                </p>
                <ol className="list-decimal ml-5 space-y-2">
                  <li className="text-slate-700">Юридические данные организации</li>
                  <li className="text-slate-700">Опыт работы с аналогичными объектами</li>
                  <li className="text-slate-700">Информацию об используемом оборудовании и химии</li>
                  <li className="text-slate-700">Сертификаты качества и соответствия</li>
                  <li className="text-slate-700">Ценовое предложение в формате согласно тендерной документации</li>
                </ol>
                
                <p className="text-slate-700 mt-6">
                  Все документы должны быть предоставлены в электронном виде на почту info@spectrclean.by с пометкой "Тендер" и указанием названия организации.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Нужны дополнительные материалы?</h2>
            <p className="text-lg text-slate-700 mb-8">
              Свяжитесь с нашим отделом по работе с корпоративными клиентами для получения дополнительной информации
            </p>
            <a 
              href="/quote" 
              className="btn btn-primary"
            >
              Связаться с нами
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
