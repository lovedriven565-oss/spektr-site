import { Check } from 'lucide-react'
import type { ServiceLanding } from '@/content/serviceLandings'

interface ServiceIncludesProps {
  service: ServiceLanding;
}

export default function ServiceIncludes({ service }: ServiceIncludesProps) {
  return (
    <section className="py-16 md:py-20 bg-slate-50/50">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center">Что входит в услугу «{service.title}»</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {service.includes.map((item, i) => (
              <div key={i} className="flex items-center bg-white rounded-xl p-4 border border-slate-200/60 shadow-sm">
                <Check className="w-5 h-5 text-indigo-500 mr-3 flex-shrink-0" />
                <span className="text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
