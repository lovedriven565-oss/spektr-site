import type { Metadata } from 'next'
import Link from 'next/link'
import { MapPin, ArrowRight, Building2 } from 'lucide-react'
import { locations } from '@/content/locations'

export const metadata: Metadata = {
  title: 'Клининг по районам Минска | Уборка в ЖК, БЦ, офисах | SPEKTR',
  description: 'Профессиональный клининг по всем районам Минска: Центральный, Московский, Фрунзенский, Советский, Партизанский, ЖК «Минск Мир», «Новая Боровая», Уручье. Выезд от 20 минут.',
  alternates: { canonical: 'https://spectrclean.by/location' },
  openGraph: {
    title: 'Клининг по районам Минска | SPEKTR',
    description: 'Профессиональный клининг по всем районам Минска и пригородам.',
    type: 'website',
    locale: 'ru_BY',
    siteName: 'SPEKTR Cleaning',
  },
}

export default function LocationsHubPage() {
  const districts = locations.filter(l => l.type === 'district')
  const buildings = locations.filter(l => l.type === 'building')
  const microdistricts = locations.filter(l => l.type === 'microdistrict')

  return (
    <main className="min-h-screen">
      <section className="relative py-20 md:py-28 hero-gradient overflow-hidden">
        <div className="container-custom relative z-10">
          <h1 className="text-3xl md:text-5xl font-bold text-white max-w-3xl leading-tight">
            Клининг по районам Минска
          </h1>
          <p className="mt-6 text-lg text-slate-300 max-w-2xl leading-relaxed">
            Работаем во всех районах Минска и ключевых жилых комплексах. Выезд от 20 минут, договор, гарантия.
          </p>
        </div>
      </section>

      <section className="section container-custom">
        {districts.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <MapPin className="w-6 h-6 text-emerald-400" />
              <h2 className="text-2xl font-bold text-white">Районы Минска</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {districts.map(location => (
                <Link
                  key={location.slug}
                  href={`/location/${location.slug}`}
                  className="card group"
                >
                  <h3 className="font-semibold text-white mb-2 group-hover:text-emerald-400 transition">{location.title}</h3>
                  <p className="text-sm text-slate-400 mb-4">{location.shortDescription}</p>
                  <span className="inline-flex items-center text-sm font-medium text-emerald-400">
                    Подробнее <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {microdistricts.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Building2 className="w-6 h-6 text-emerald-400" />
              <h2 className="text-2xl font-bold text-white">Микрорайоны и ЖК</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {microdistricts.map(location => (
                <Link
                  key={location.slug}
                  href={`/location/${location.slug}`}
                  className="card group"
                >
                  <h3 className="font-semibold text-white mb-2 group-hover:text-emerald-400 transition">{location.title}</h3>
                  <p className="text-sm text-slate-400 mb-4">{location.shortDescription}</p>
                  <span className="inline-flex items-center text-sm font-medium text-emerald-400">
                    Подробнее <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {buildings.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Building2 className="w-6 h-6 text-emerald-400" />
              <h2 className="text-2xl font-bold text-white">Жилые комплексы</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {buildings.map(location => (
                <Link
                  key={location.slug}
                  href={`/location/${location.slug}`}
                  className="card group"
                >
                  <h3 className="font-semibold text-white mb-2 group-hover:text-emerald-400 transition">{location.title}</h3>
                  <p className="text-sm text-slate-400 mb-4">{location.shortDescription}</p>
                  <span className="inline-flex items-center text-sm font-medium text-emerald-400">
                    Подробнее <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  )
}
