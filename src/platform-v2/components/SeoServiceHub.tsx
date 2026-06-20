import '../styles/SeoServiceHub.css'
import Link from 'next/link'
import {
  ArrowUpRight,
  Building2,
  Hammer,
  Sparkles,
  AppWindow,
  Layers,
  Car,
  Warehouse,
  Store,
  Waves,
  Brush,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { serviceLandings } from '@/content/serviceLandings'

const serviceIcons: Record<string, LucideIcon> = {
  'uborka-ofisov-na-kontrakte': Building2,
  'uborka-posle-stroitelstva': Hammer,
  'generalnaya-uborka': Sparkles,
  'myte-okon-i-vitrin': AppWindow,
  'mehanizirovannaya-uborka-polov': Layers,
  'uborka-parkingov': Car,
  'uborka-skladov': Warehouse,
  'moyka-magazinov': Store,
  'chistka-basseinov': Waves,
}

export default function SeoServiceHub() {
  return (
    <section className="v2-hub v2-section">
      <div className="v2-container">
        <header className="v2-hub__head">
          <div>
            <p className="v2-eyebrow">Услуги</p>
            <h2 className="v2-h2">Полный спектр клининговых работ</h2>
          </div>
          <p className="v2-lede v2-hub__lede">
            От регулярного контракта до разовых проектов и узких специализаций —
            фиксируем цену до старта работ.
          </p>
        </header>

        <ul className="v2-hub__grid">
          {serviceLandings.map((s) => {
            const Icon = serviceIcons[s.slug] ?? Brush
            return (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="v2-hub__card v2-card">
                  <span className="v2-hub__icon">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <span className="v2-hub__title">{s.title}</span>
                  <span className="v2-hub__meta">
                    <span className="v2-hub__price">{s.priceFrom}</span>
                    <ArrowUpRight size={18} className="v2-hub__arrow" />
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
