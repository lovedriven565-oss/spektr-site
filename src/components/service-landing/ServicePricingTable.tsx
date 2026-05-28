import Link from 'next/link'
import { hero } from '@/content/site'
import type { ServiceLanding } from '@/content/serviceLandings'
import type { Location } from '@/content/locations'

interface ServicePricingTableProps {
  service: ServiceLanding;
  location: Location;
}

export default function ServicePricingTable({ service, location }: ServicePricingTableProps) {
  if (!service.prices || service.prices.length === 0) return null

  return (
    <>
      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center">Стоимость услуги в {location.name_prepositional}</h2>
            <p className="text-slate-500 text-center mb-10">Ориентировочные цены в BYN. Точный расчёт — после аудита объекта.</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Услуга</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Ед.</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700">Цена, BYN</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-700 hidden sm:table-cell">Примечание</th>
                  </tr>
                </thead>
                <tbody>
                  {service.prices.map((p, i) => (
                    <tr key={i} className="border-b border-slate-100 hover:bg-indigo-50/30 transition">
                      <td className="py-3 px-4 text-slate-800">{p.service}</td>
                      <td className="py-3 px-4 text-slate-500">{p.unit}</td>
                      <td className="py-3 px-4 font-semibold text-indigo-600">{p.price}</td>
                      <td className="py-3 px-4 text-slate-400 text-xs hidden sm:table-cell">{p.note || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href={hero.cta1.path} className="btn btn-primary text-sm">
                {hero.cta1.text}
              </Link>
              <Link href="/prices" className="btn btn-outline text-sm">
                Все цены
              </Link>
            </div>
          </div>
        </div>
      </section>
      <div className="section-divider" />
    </>
  )
}
