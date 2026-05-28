import type { ServiceLanding } from '@/content/serviceLandings'

interface PriceFactorsProps {
  service: ServiceLanding;
}

export default function PriceFactors({ service }: PriceFactorsProps) {
  return (
    <section className="py-16 md:py-20">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center">Что влияет на стоимость</h2>
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-8 shadow-lg shadow-indigo-500/5">
            <ul className="space-y-4">
              {service.priceFactors.map((f, i) => (
                <li key={i} className="flex items-start">
                  <span className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-600 to-cyan-500 text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mr-4 mt-0.5">
                    {i + 1}
                  </span>
                  <span className="text-slate-700">{f}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 p-4 rounded-xl bg-indigo-50 border border-indigo-100">
              <p className="text-sm text-indigo-700">
                Точная стоимость формируется после бесплатного аудита объекта. Менеджер выезжает в течение 24 часов.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
