import { Shield, Clock, FileText, Camera, Check } from 'lucide-react'
import type { ServiceLanding } from '@/content/serviceLandings'
import type { Location } from '@/content/locations'

interface ServiceBenefitsProps {
  service: ServiceLanding;
  location: Location;
}

export default function ServiceBenefits({ service, location }: ServiceBenefitsProps) {
  return (
    <section className="py-16 md:py-20">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center">Почему выбирают SPEKTR в {location.name_prepositional}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.benefits.map((b, i) => {
              const icons = [Shield, Clock, FileText, Camera, Check]
              const Icon = icons[i % icons.length]
              return (
                <div key={i} className="card flex items-start gap-4">
                  <div className="icon-box flex-shrink-0">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-slate-700 text-sm">{b}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
