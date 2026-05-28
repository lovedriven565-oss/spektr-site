"use client";
import { motion } from 'framer-motion'
import Link from 'next/link'
import { services } from '@/content/site'
import { serviceLandings } from '@/content/serviceLandings'
import { ChevronRight, Building, Sparkles, Hammer, Wind } from 'lucide-react'

const iconMap: { [key: string]: React.ReactNode } = {
  contract: <Building className="w-6 h-6 text-blue-600" />,
  general: <Sparkles className="w-6 h-6 text-blue-600" />,
  'post-construction': <Hammer className="w-6 h-6 text-blue-600" />,
  windows: <Wind className="w-6 h-6 text-blue-600" />,
}

export default function MegaMenu() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-lg"
    >
      <div className="container-custom mx-auto grid grid-cols-12 gap-8 py-8">
        {/* Left Column - Featured Services */}
        <div className="col-span-5">
          <h3 className="text-lg font-semibold text-navy-900 mb-4">Ключевые услуги</h3>
          <div className="space-y-4">
            {services.slice(0, 4).map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.id}`}
                className="flex items-start p-4 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <div className="mr-4">
                  {iconMap[service.id]}
                </div>
                <div>
                  <p className="font-semibold text-navy-800">{service.title}</p>
                  <p className="text-sm text-slate-600">{service.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Right Column - All Services */}
        <div className="col-span-7">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-navy-900">Все услуги</h3>
            <Link href="/services" className="text-sm font-semibold text-blue-600 hover:underline">
              Смотреть все
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {serviceLandings.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <span className="text-sm text-slate-700">{service.title}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
