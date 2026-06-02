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
import { services, addons, prices } from '../data/home'

const serviceIcons: Record<string, LucideIcon> = {
  'generalnaya-uborka': Sparkles,
  'uborka-posle-stroitelstva': Hammer,
  'myte-okon': AppWindow,
  'himchistka-mebeli': Brush,
}

export default function HomeServices() {
  return (
    <section className="v2-hub v2-section">
      <div className="v2-container">
        {/* Main Services */}
        <header className="v2-hub__head">
          <div>
            <p className="v2-eyebrow">Услуги</p>
            <h2 className="v2-h2">Полный спектр работ для дома</h2>
          </div>
          <p className="v2-lede v2-hub__lede">
            От генеральной уборки до химчистки и мойки окон — решаем любые задачи по наведению чистоты в вашем доме.
          </p>
        </header>
        <ul className="v2-hub__grid">
          {services.map((s) => {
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

        {/* Price Grid */}
        <header className="v2-hub__head" style={{ marginTop: 'var(--v2-spacing-12)' }}>
          <div>
            <p className="v2-eyebrow">Цены</p>
            <h2 className="v2-h2">{prices.title}</h2>
          </div>
          <p className="v2-lede v2-hub__lede">{prices.description}</p>
        </header>
        <div className="v2-pricing-grid">
          {prices.items.map((item) => (
            <div key={item.rooms} className="v2-pricing-card v2-card">
              <h3 className="v2-pricing-card__title">{item.rooms}</h3>
              <p className="v2-pricing-card__price">{item.price}</p>
              <ul className="v2-pricing-card__features">
                {item.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Add-on Services */}
        <header className="v2-hub__head" style={{ marginTop: 'var(--v2-spacing-12)' }}>
          <div>
            <h2 className="v2-h2">{addons.title}</h2>
          </div>
        </header>
        <ul className="v2-addons-list">
          {addons.services.map((addon) => (
            <li key={addon.title} className="v2-addon-item">
              <span className="v2-addon-item__title">{addon.title}</span>
              <span className="v2-addon-item__price">{addon.price}</span>
            </li>
          ))}
        </ul>

      </div>
    </section>
  )
}

// Basic styling to be added in a global CSS file if needed
/*
.v2-pricing-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--v2-spacing-4);
}

.v2-pricing-card {
  display: flex;
  flex-direction: column;
  padding: var(--v2-spacing-6);
}

.v2-pricing-card__title { font-size: 1.2rem; font-weight: 600; }
.v2-pricing-card__price { font-size: 2rem; font-weight: 700; margin: var(--v2-spacing-2) 0; }
.v2-pricing-card__features { list-style: inside; padding-left: 0; margin-top: var(--v2-spacing-4); }

.v2-addons-list { list-style: none; padding: 0; }
.v2-addon-item { display: flex; justify-content: space-between; padding: var(--v2-spacing-3) 0; border-bottom: 1px solid var(--v2-color-border); }
.v2-addon-item__title { }
.v2-addon-item__price { font-weight: 600; }
*/
