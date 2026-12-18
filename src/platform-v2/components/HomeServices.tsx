import '../styles/HomeBento.css'
import Link from 'next/link'
import {
  ArrowUpRight,
  Sparkles,
  Building2,
  Hammer,
  AppWindow,
  Home,
  Warehouse,
  LayoutGrid,
  Brush,
  SprayCan,
  Trees,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { serviceLandings } from '@/content/serviceLandings'

const icons: Record<string, LucideIcon> = {
  'generalnaya-uborka': Sparkles,
  'uborka-ofisov-na-kontrakte': Building2,
  'uborka-posle-stroitelstva': Hammer,
  'myte-okon-i-vitrin': AppWindow,
  'uborka-kvartir': Home,
  'himchistka-mebeli': Brush,
  'himchistka-kovrov': SprayCan,
  'uborka-kottedzhej': Trees,
  'uborka-skladov': Warehouse,
}

// Priority directions for the homepage bento — full catalog stays on /services.
const slugs = [
  'generalnaya-uborka',
  'uborka-ofisov-na-kontrakte',
  'uborka-posle-stroitelstva',
  'myte-okon-i-vitrin',
  'uborka-kvartir',
  'himchistka-mebeli',
  'himchistka-kovrov',
  'uborka-kottedzhej',
  'uborka-skladov',
]

export default function HomeServices() {
  const [featuredSlug, ...restSlugs] = slugs
  const featured = serviceLandings.find((s) => s.slug === featuredSlug)
  const rest = restSlugs
    .map((slug) => serviceLandings.find((s) => s.slug === slug))
    .filter((s): s is (typeof serviceLandings)[number] => Boolean(s))
  const FeaturedIcon = featured ? (icons[featured.slug] ?? Sparkles) : Sparkles

  return (
    <section id="services" className="home-services v2-container" aria-labelledby="home-services-title">
      <header className="home-services__head">
        <div>
          <p className="v2-eyebrow">Услуги</p>
          <h2 id="home-services-title" className="v2-h2">Что мы убираем</h2>
        </div>
        <p className="v2-lede home-services__lede">
          Основные направления для дома и бизнеса. Полный каталог — на странице услуг.
        </p>
      </header>

      <ul className="home-services__grid">
        {featured && (
          <li className="home-services__item home-services__item--featured">
            <Link href={`/services/${featured.slug}`} className="home-services__card home-services__card--ink">
              <span className="home-services__icon"><FeaturedIcon size={22} aria-hidden="true" /></span>
              <span className="home-services__body">
                <span className="home-services__title">{featured.title}</span>
                <span className="home-services__offer">{featured.offer}</span>
                <span className="home-services__meta">
                  <span className="home-services__price">{featured.priceFrom}</span>
                  <ArrowUpRight size={18} className="home-services__arrow" aria-hidden="true" />
                </span>
              </span>
            </Link>
          </li>
        )}
        {rest.map((s) => {
          const Icon = icons[s.slug] ?? Sparkles
          return (
            <li key={s.slug} className="home-services__item">
              <Link href={`/services/${s.slug}`} className="home-services__card">
                <span className="home-services__icon"><Icon size={20} aria-hidden="true" /></span>
                <span className="home-services__body">
                  <span className="home-services__title">{s.title}</span>
                  <span className="home-services__meta">
                    <span className="home-services__price">{s.priceFrom}</span>
                    <ArrowUpRight size={18} className="home-services__arrow" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </li>
          )
        })}
        <li className="home-services__item">
          <Link href="/services" className="home-services__card home-services__card--all">
            <span className="home-services__icon"><LayoutGrid size={20} aria-hidden="true" /></span>
            <span className="home-services__body">
              <span className="home-services__title">Все услуги и цены</span>
              <span className="home-services__meta">
                <span className="home-services__price">{serviceLandings.length} направлений</span>
                <ArrowUpRight size={18} className="home-services__arrow" aria-hidden="true" />
              </span>
            </span>
          </Link>
        </li>
      </ul>
    </section>
  )
}
