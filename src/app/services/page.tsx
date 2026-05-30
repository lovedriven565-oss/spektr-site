
import type { Metadata } from 'next'
import Link from 'next/link'
import { serviceLandings } from '@/content/serviceLandings'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Услуги профессионального клининга в Минске — Спектр',
  description: 'Полный каталог клининговых услуг в Минске и Беларуси: контрактное обслуживание, генеральная и послестроительная уборка, мойка окон, химчистка, уборка складов и паркингов.',
  alternates: { canonical: 'https://spectrclean.by/services' },
  openGraph: {
    title: 'Услуги профессионального клининга в Минске — Спектр',
    description: 'Полный каталог клининговых услуг в Минске и Беларуси.',
    type: 'website',
    locale: 'ru_BY',
  },
}

const serviceGroups = [
  {
    label: 'Регулярное обслуживание',
    slugs: ['uborka-ofisov-na-kontrakte', 'moyka-magazinov'],
  },
  {
    label: 'Разовые проекты',
    slugs: ['uborka-posle-stroitelstva', 'generalnaya-uborka', 'myte-okon-i-vitrin', 'himchistka-mebeli-i-kovrov'],
  },
  {
    label: 'Промышленные и спец. объекты',
    slugs: ['promyshlennyj-klining', 'uborka-parkingov', 'uborka-skladov', 'vysotnyj-klining', 'mehanizirovannaya-uborka-polov'],
  },
  {
    label: 'Специализированный клининг',
    slugs: ['klining-pischevogo-proizvodstva', 'chistka-basseinov'],
  },
]

export default function ServicesPage() {
  return (
    <main>
      <Breadcrumbs items={[{ label: 'Услуги' }]} />

      <section className="py-section-gap px-margin-mobile md:px-margin-desktop">
        <div className="max-w-container-max mx-auto">
          <div className="text-center mb-stack-lg">
            <h1 className="font-display-xl-mobile text-display-xl-mobile md:font-display-xl md:text-display-xl text-on-surface">
              Наши Услуги
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mt-4">
              Мы предлагаем полный спектр клининговых услуг для вашего бизнеса. От регулярной уборки до специализированных работ — мы готовы к любым вызовам.
            </p>
          </div>

          {serviceGroups.map((group) => {
            const items = group.slugs
              .map(slug => serviceLandings.find(s => s.slug === slug))
              .filter(Boolean) as typeof serviceLandings

            return (
              <div key={group.label} className="mb-section-gap">
                <h2 className="font-headline-lg text-headline-lg text-on-surface mb-stack-lg border-b border-border-subtle pb-stack-md">
                  {group.label}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
                  {items.map((service) => (
                    <Link key={service.slug} href={`/services/${service.slug}`}>
                      <div className="border border-border-subtle p-8 interactive-hover group bg-surface-white h-full flex flex-col">
                        <h3 className="font-headline-md text-headline-md text-on-surface mb-stack-sm group-hover:text-primary-container smooth-transition">{service.h1}</h3>
                        <p className="font-body-md text-body-md text-on-surface-variant flex-grow">{service.offer}</p>
                        <div className="mt-stack-lg pt-stack-md border-t border-border-subtle flex justify-between items-center">
                          <span className="font-label-caps text-label-caps text-primary-container uppercase tracking-widest">{service.priceFrom}</span>
                          <div className="inline-flex items-center justify-center w-10 h-10 border border-border-subtle group-hover:border-primary-container group-hover:bg-primary-container group-hover:text-surface-white smooth-transition">
                            <span className="material-symbols-outlined">arrow_forward</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </main>
  )
}
