import { prices } from '@/content/site'

export default function PricesPage() {
  return (
    <div className="bg-white">
      {/* Заголовок */}
      <section className="hero-gradient py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Цены на клининговые услуги</h1>
            <p className="text-lg text-slate-300">
              Ориентировочные цены в BYN (от). Итоговая стоимость формируется после аудита объекта.
            </p>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Таблица цен */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="flex flex-wrap gap-4 justify-center mb-10">
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium border border-indigo-100">
              ✓ Без скрытых платежей
            </span>
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium border border-indigo-100">
              ✓ Бесплатный аудит объекта
            </span>
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium border border-indigo-100">
              ✓ Договор с мат. ответственностью
            </span>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-200/60 shadow-lg shadow-indigo-500/5">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gradient-to-r from-indigo-600 to-cyan-500 text-white">
                  <th className="py-4 px-5 text-left font-semibold text-white">Категория</th>
                  <th className="py-4 px-5 text-left font-semibold text-white">Услуга</th>
                  <th className="py-4 px-5 text-left font-semibold text-white">Ед.</th>
                  <th className="py-4 px-5 text-left font-semibold text-white">Цена (от)</th>
                  <th className="py-4 px-5 text-left font-semibold text-white">Примечание</th>
                </tr>
              </thead>
              <tbody>
                {prices.items.map((item, index) => (
                  <tr key={index} className={`transition-colors duration-200 hover:bg-indigo-50/50 ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}>
                    <td className="py-4 px-5 border-b border-slate-100 text-slate-600">{item.category}</td>
                    <td className="py-4 px-5 border-b border-slate-100 font-medium">{item.service}</td>
                    <td className="py-4 px-5 border-b border-slate-100 text-slate-600">{item.unit}</td>
                    <td className="py-4 px-5 border-b border-slate-100 font-semibold text-indigo-600">{item.price.toFixed(2)}</td>
                    <td className="py-4 px-5 border-b border-slate-100 text-slate-500 text-sm">{item.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Дисклеймер */}
          <div className="mt-8 text-sm text-slate-500 pt-6">
            <p className="mb-2"><strong className="text-slate-700">{prices.disclaimer}</strong></p>
            <p>{prices.note}</p>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Блок CTA */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Получите точный расчет стоимости</h2>
            <p className="text-lg text-white/80 mb-8">
              Для точного расчета стоимости услуг необходим аудит объекта и составление технологической карты
            </p>
            <a 
              href="/quote" 
              className="btn bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg shadow-black/10"
            >
              Запросить расчет стоимости
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
