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
      <h2 className="text-4xl font-bold text-white mb-12 text-center">Ключевые направления</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {serviceData.map((service, i) => (
          <Link
            key={service.id}
            href={`/services/${service.id}`}
            className={`group relative p-8 rounded-3xl glass-card overflow-hidden ${service.gridClass}`}>
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="text-emerald-400 mb-4">{iconMap[service.id]}</div>
              <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
              <p className="text-slate-300 mb-4 flex-grow">{service.description}</p>
              <div className="flex items-center text-emerald-400 font-semibold mt-auto">
                Подробнее <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
            
            <div className="absolute -bottom-12 -right-12 text-emerald-500/[0.04] group-hover:text-emerald-500/[0.08] transition-colors duration-500">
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
