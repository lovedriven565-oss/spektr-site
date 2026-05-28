import type { ServiceLanding } from '@/content/serviceLandings'

interface ServiceCasesProps {
  service: ServiceLanding;
}

export default function ServiceCases({ service }: ServiceCasesProps) {
  return (
    <section className="py-16 md:py-20 bg-slate-50/50">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center">Примеры выполненных работ</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {service.cases.map((c, i) => (
              <div key={i} className="card">
                <div className="text-xs font-medium text-indigo-500 mb-3">Кейс #{i + 1}</div>
                <div className="space-y-3">
                  <div>
                    <span className="text-xs text-slate-500 uppercase tracking-wider">Объект</span>
                    <p className="font-semibold text-slate-800">{c.area}</p>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 uppercase tracking-wider">Сроки</span>
                    <p className="text-slate-700">{c.time}</p>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 uppercase tracking-wider">Бригада</span>
                    <p className="text-slate-700">{c.team}</p>
                  </div>
                  <div className="pt-2 border-t border-slate-100">
                    <span className="text-xs text-slate-500 uppercase tracking-wider">Результат</span>
                    <p className="text-indigo-700 font-medium">{c.result}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
