import Link from 'next/link'
import { services } from '@/content/site'

export default function ServicesPage() {
  return (
    <div className="bg-white">
      {/* Заголовок */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Услуги клининга</h1>
            <p className="text-lg text-slate-700">
              Полный спектр клининговых услуг для бизнеса: от контрактного обслуживания до специализированных решений
            </p>
          </div>
        </div>
      </section>

      {/* Карточки услуг */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.id} className="card hover:-translate-y-1">
                <div className="mb-4">
                  <h3 className="text-xl font-semibold">{service.title}</h3>
                </div>
                <p className="text-slate-700 mb-6">{service.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/prices" className="btn btn-primary">
              Смотреть цены
            </Link>
          </div>
        </div>
      </section>

      {/* Блок CTA */}
      <section className="py-16 bg-slate-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Нужна консультация?</h2>
            <p className="text-lg text-slate-700 mb-8">
              Наши менеджеры помогут подобрать оптимальное решение для вашего объекта
            </p>
            <Link href="/quote" className="btn btn-primary">
              Запросить коммерческое предложение
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
