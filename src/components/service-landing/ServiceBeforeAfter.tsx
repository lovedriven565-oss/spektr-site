'use client'

import Image from 'next/image'
import type { ServiceLanding } from '@/content/serviceLandings'

interface ServiceBeforeAfterProps {
  service: ServiceLanding;
}

export default function ServiceBeforeAfter({ service }: ServiceBeforeAfterProps) {
  if (!service.beforeAfter || service.beforeAfter.length === 0) return null

  return (
    <>
      <section className="py-16 md:py-20 bg-surface">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center text-on-surface">Результаты работ</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {service.beforeAfter.map((item, i) => (
                <div key={i}>
                  <h3 className="text-lg font-bold text-on-surface mb-4">{item.alt}</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative aspect-square">
                      <Image
                        src={item.before}
                        alt={`До - ${item.alt}`}
                        fill
                        className="object-cover rounded-lg"
                      />
                      <div className="absolute top-2 left-2 bg-error text-on-error px-2 py-1 text-xs font-bold uppercase rounded-md">До</div>
                    </div>
                    <div className="relative aspect-square">
                      <Image
                        src={item.after}
                        alt={`После - ${item.alt}`}
                        fill
                        className="object-cover rounded-lg"
                      />
                      <div className="absolute top-2 left-2 bg-secondary text-on-secondary px-2 py-1 text-xs font-bold uppercase rounded-md">После</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <div className="section-divider" />
    </>
  )
}
