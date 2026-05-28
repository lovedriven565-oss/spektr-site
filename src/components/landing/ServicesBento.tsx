import Link from 'next/link'
import { services } from '@/content/site'
import { Building, Sparkles, Hammer, Wind, ArrowRight } from 'lucide-react'

const iconMap: { [key: string]: React.ReactNode } = {
  contract: <Building className="w-8 h-8" />,
  general: <Sparkles className="w-8 h-8" />,
  'post-construction': <Hammer className="w-8 h-8" />,
  windows: <Wind className="w-8 h-8" />,
}

const serviceData = services.map((service, i) => ({
  ...service,
  gridClass: i === 0 ? 'md:col-span-2' : i === 3 ? 'md:col-span-2' : '',
}));

export default function ServicesBento() {
  return (
    <section>
      <h2 className="text-4xl font-bold text-navy-900 mb-12 text-center">Ключевые направления</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {serviceData.map((service, i) => (
          <Link
            key={service.id}
            href={`/services/${service.id}`}
            className={`group relative p-8 bg-white rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ease-in-out overflow-hidden ${service.gridClass}`}>
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="text-blue-600 mb-4">{iconMap[service.id]}</div>
              <h3 className="text-2xl font-bold text-navy-900 mb-2">{service.title}</h3>
              <p className="text-slate-600 mb-4 flex-grow">{service.description}</p>
              <div className="flex items-center text-blue-600 font-semibold mt-auto">
                Подробнее <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
            
            <div className="absolute -bottom-12 -right-12 text-blue-600/5 group-hover:text-blue-600/10 transition-colors duration-500">
              {iconMap[service.id] && 
                <div className="w-40 h-40">{iconMap[service.id]}</div>
              }
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
