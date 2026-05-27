"use client"

import Link from 'next/link'
import { services } from '@/content/site'
import { Building, Sparkles, Hammer, Wind } from 'lucide-react'
import { ArrowRight } from 'lucide-react'

const iconMap: { [key: string]: React.ReactNode } = {
  contract: <Building className="w-8 h-8 text-blue-600" />,
  general: <Sparkles className="w-8 h-8 text-blue-600" />,
  'post-construction': <Hammer className="w-8 h-8 text-blue-600" />,
  windows: <Wind className="w-8 h-8 text-blue-600" />,
}

export default function NewServices() {
  return (
    <section className="bg-slate-50 py-20">
      <div className="container-custom mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-navy-900">Наши услуги</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <Link key={service.id} href={`/services/${service.id}`} className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <div className="mb-4">
                {iconMap[service.id]}
              </div>
              <h3 className="text-xl font-semibold text-navy-900 mb-2">{service.title}</h3>
              <p className="text-slate-600 mb-4">{service.description}</p>
              <div className="flex items-center text-blue-600 font-semibold">
                Подробнее <ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
