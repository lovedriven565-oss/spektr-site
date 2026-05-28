import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { serviceLandings } from '@/content/serviceLandings'
import type { Location } from '@/content/locations'

interface ServiceCrossLinksProps {
  location: Location;
  currentServiceSlug: string;
}

export default function ServiceCrossLinks({ location, currentServiceSlug }: ServiceCrossLinksProps) {
  return (
    <section className="py-16 md:py-20 bg-slate-50/50">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center text-slate-900">Другие наши услуги в {location.name_prepositional}</h2>
          <p className="text-slate-500 text-center mb-10">Профессиональные клининговые решения для коммерческих и частных объектов любой сложности.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {serviceLandings
              .filter((s) => s.slug !== currentServiceSlug)
              .slice(0, 3)
              .map((s) => (
                <div key={s.slug} className="group relative bg-white rounded-2xl border border-slate-200/60 p-6 hover:shadow-xl hover:border-indigo-300 transition duration-300 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition mb-3">
                      {s.title}
                    </h3>
                    <p className="text-slate-600 text-sm mb-4 line-clamp-3">{s.metaDescription}</p>
                  </div>
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                    <span className="text-sm font-semibold text-indigo-600">{s.priceFrom}</span>
                    <Link href={`/${location.slug}/${s.slug}`} className="text-indigo-600 hover:text-indigo-800 text-sm font-bold flex items-center gap-1">
                      Подробнее <ArrowRight className="w-4 h-4 transition group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  )
}
