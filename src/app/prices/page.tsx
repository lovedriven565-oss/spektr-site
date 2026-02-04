import { prices } from '@/content/site'

export default function PricesPage() {
  return (
    <div className="bg-white">
      {/* Заголовок */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Цены на клининговые услуги</h1>
            <p className="text-lg text-slate-700">
              Ориентировочные цены в BYN (от). Итоговая стоимость формируется после аудита объекта.
            </p>
          </div>
        </div>
      </section>

      {/* Таблица цен */}
      <section className="py-16">
        <div className="container-custom">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-100">
                  <th className="py-4 px-4 text-left border-b border-slate-200 font-semibold">Категория</th>
                  <th className="py-4 px-4 text-left border-b border-slate-200 font-semibold">Услуга</th>
                  <th className="py-4 px-4 text-left border-b border-slate-200 font-semibold">Ед.</th>
                  <th className="py-4 px-4 text-left border-b border-slate-200 font-semibold">Цена (от)</th>
                  <th className="py-4 px-4 text-left border-b border-slate-200 font-semibold">Примечание</th>
                </tr>
              </thead>
              <tbody>
                {prices.items.map((item, index) => (
                  <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                    <td className="py-4 px-4 border-b border-slate-200">{item.category}</td>
                    <td className="py-4 px-4 border-b border-slate-200 font-medium">{item.service}</td>
                    <td className="py-4 px-4 border-b border-slate-200">{item.unit}</td>
                    <td className="py-4 px-4 border-b border-slate-200 font-semibold">{item.price.toFixed(2)}</td>
                    <td className="py-4 px-4 border-b border-slate-200 text-slate-600">{item.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Дисклеймер */}
          <div className="mt-8 text-sm text-slate-600 border-t border-slate-200 pt-6">
            <p className="mb-2"><strong>{prices.disclaimer}</strong></p>
            <p>{prices.note}</p>
          </div>
        </div>
      </section>

      {/* Блок CTA */}
      <section className="py-16 bg-slate-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Получите точный расчет стоимости</h2>
            <p className="text-lg text-slate-700 mb-8">
              Для точного расчета стоимости услуг необходим аудит объекта и составление технологической карты
            </p>
            <a 
              href="/quote" 
              className="btn btn-primary"
            >
              Запросить расчет стоимости
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
