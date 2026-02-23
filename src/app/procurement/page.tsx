import { procurement } from '@/content/site'
import { Building, FileText, ShieldCheck, Settings } from 'lucide-react'

export default function ProcurementPage() {
  // Функция для получения иконки по названию
  const getIconComponent = (index: number) => {
    switch (index) {
      case 0:
        return <Building className="w-8 h-8 text-white" />;
      case 1:
        return <FileText className="w-8 h-8 text-white" />;
      case 2:
        return <ShieldCheck className="w-8 h-8 text-white" />;
      case 3:
        return <Settings className="w-8 h-8 text-white" />;
      default:
        return <FileText className="w-8 h-8 text-white" />;
    }
  };

  return (
    <div className="bg-white">
      {/* Заголовок */}
      <section className="hero-gradient py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Документация для закупок</h1>
            <p className="text-lg text-slate-300">
              Пакет документов для тендерных комитетов и закупок. По запросу предоставляем актуальные версии и дополнительные сведения по объекту.
            </p>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Карточки документов */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {procurement.map((item, index) => (
              <div key={index} className="group card">
                <div className="flex items-start gap-4">
                  <div className="icon-box-lg flex-shrink-0 group-hover:scale-110">
                    {getIconComponent(index)}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-slate-600">{item.description}</p>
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

      <div className="section-divider" />

      {/* Дополнительная информация */}
      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Требования к участникам тендера</h2>
            
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-8 shadow-lg shadow-indigo-500/5">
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

      <div className="section-divider" />

      {/* CTA */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Нужны дополнительные материалы?</h2>
            <p className="text-lg text-white/80 mb-8">
              Свяжитесь с нашим отделом по работе с корпоративными клиентами для получения дополнительной информации
            </p>
            <a 
              href="/quote" 
              className="btn bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg shadow-black/10"
            >
              Связаться с нами
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
