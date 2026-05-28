'use client'

import BeforeAfterSlider from '@/components/BeforeAfterSlider'
import type { ServiceLanding } from '@/content/serviceLandings'

interface ServiceBeforeAfterProps {
  service: ServiceLanding;
}

export default function ServiceBeforeAfter({ service }: ServiceBeforeAfterProps) {
  if (!service.beforeAfter || service.beforeAfter.length === 0) return null

  return (
    <>
      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center">Результаты работ</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {service.beforeAfter.map((item, i) => (
                <BeforeAfterSlider
                  key={i}
                  before={item.before}
                  after={item.after}
                  title={item.alt}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
      <div className="section-divider" />
    </>
  )
}
