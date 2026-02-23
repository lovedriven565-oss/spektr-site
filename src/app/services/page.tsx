import { Metadata } from 'next'
import Link from 'next/link'
import { services } from '@/content/site'
import { serviceLandings } from '@/content/serviceLandings'
import { Building2, Sparkles, Hammer, Blinds, Layers, Sofa, Store, Waves, ShieldCheck, Car, Warehouse, Check, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Услуги клининга в Минске — SLA и проектные уборки | SPEKTR',
  description: 'Контрактное обслуживание по SLA и разовые проектные уборки для бизнеса: генеральная, послестроительная и периодика. Специализации вынесены в отдельный раздел.',
  alternates: { canonical: '/services' },
}

const slugMap: Record<string, string> = {
  'contract': 'uborka-ofisov-na-kontrakte',
  'general': 'generalnaya-uborka',
  'post-construction': 'uborka-posle-stroitelstva',
  'windows': 'myte-okon-i-vitrin',
  'floors': 'mehanizirovannaya-uborka-polov',
  'furniture': 'himchistka-mebeli-i-kovrov',
  'shops': 'moyka-magazinov',
  'pool': 'chistka-basseinov',
  'food': 'klining-pischevogo-proizvodstva',
  'parking': 'uborka-parkingov',
  'warehouse': 'uborka-skladov',
}

export default function ServicesPage() {
  return (
    <div className="bg-white">
      {/* Заголовок */}
      <section className="hero-gradient py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Услуги клининга</h1>
            <p className="text-lg text-slate-300">
              То, что приносит максимум пользы бизнесу: контрактное обслуживание и проектные уборки. Специализации вынесены отдельно.
            </p>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Карточки услуг */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const icons = [Building2, Sparkles, Hammer, Blinds, Layers, Sofa, Store, Waves, ShieldCheck, Car, Warehouse];
              const IconComp = icons[index] || Building2;
              const slug = slugMap[service.id]
              const landing = slug ? serviceLandings.find(s => s.slug === slug) : null
              return (
                <div key={service.id} className="group card flex flex-col">
                  <div className="mb-4 flex items-center">
                    <div className="icon-box mr-4 group-hover:scale-110">
                      <IconComp className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold">{service.title}</h3>
                  </div>
                  <p className="text-slate-600 mb-2">{service.description}</p>
                  {service.detailedDescription && (
                    <p className="text-sm text-slate-500 mb-4">{service.detailedDescription}</p>
                  )}
                  {service.includes && (
                    <ul className="space-y-1.5">
                      {service.includes.map((item, i) => (
                        <li key={i} className="flex items-center text-sm text-slate-600">
                          <Check className="w-4 h-4 text-indigo-500 mr-2 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                  {landing && (
                    <div className="mt-auto pt-5">
                      <Link
                        href={`/services/${slug}`}
                        className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-800 transition"
                      >
                        Подробнее об услуге <ArrowRight className="w-4 h-4 ml-1" />
                      </Link>
                      <span className="ml-3 text-sm font-semibold text-slate-800">{landing.priceFrom}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="mt-12 text-center">
            <Link href="/prices" className="btn btn-primary">
              Смотреть цены
            </Link>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Блок CTA */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Нужна консультация?</h2>
            <p className="text-lg text-white/80 mb-8">
              Наши менеджеры помогут подобрать оптимальное решение для вашего объекта
            </p>
            <Link href="/quote" className="btn bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg shadow-black/10">
              Запросить коммерческое предложение
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
