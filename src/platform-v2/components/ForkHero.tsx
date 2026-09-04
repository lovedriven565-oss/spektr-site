import '../styles/ForkHero.css'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, Check, Star, Clock, ShieldCheck, FileCheck } from 'lucide-react'
import { worlds, stats } from '../data/home'
import { getGlobalReviewStats } from '@/content/reviews'

// Rating badge is computed from the real review dataset (src/content/reviews.ts)
// instead of a hardcoded claim, so it can never drift out of sync with the
// LocalBusiness schema (src/lib/seo.ts) or overstate what's documented on the site.
const { ratingValue, reviewCount } = getGlobalReviewStats()

const trustItems = [
  { icon: Star, label: `${ratingValue} · ${reviewCount} отзывов` },
  { icon: Clock, label: 'Перезвоним за 15 мин' },
  { icon: ShieldCheck, label: 'Бесплатный выезд' },
  { icon: FileCheck, label: 'Цена в договоре' },
]

export default function ForkHero() {
  return (
    <section className="v2-fork" aria-label="Выбор направления: бизнес или дом">
      <div className="v2-fork__intro v2-container">
        <p className="v2-eyebrow v2-fork__kicker">
          Vision 2026 · Клининг в Минске
        </p>
        <h1 className="v2-display v2-fork__lead">
          Клининговая компания в Минске
          <br />
          <span style={{ fontSize: '0.52em', display: 'block', marginTop: '0.4em', opacity: 0.9 }}>
            профессиональная уборка для бизнеса и дома
          </span>
        </h1>
        <p className="v2-lede v2-fork__leadsub">
          Один бренд — два сценария. Выберите контекст: строгий контроль и
          договор для бизнеса или забота и безопасность для дома.
        </p>

        <div className="v2-fork__trust" aria-label="Ключевые гарантии">
          {trustItems.map((t) => (
            <div key={t.label} className="v2-fork__trust-item">
              <t.icon size={15} strokeWidth={2} className="v2-fork__trust-icon" />
              <span>{t.label}</span>
            </div>
          ))}
        </div>

        <div className="v2-fork__cue">
          <span className="v2-fork__cueline" />
          Выберите ваш мир
        </div>
      </div>

      <div className="v2-fork__grid">
        {worlds.map((w, i) => (
          <Link
            key={w.id}
            href={w.href}
            className={`v2-fork__panel v2-${w.id}`}
            data-world={w.id}
          >
            <div className="v2-fork__panel-inner">
              <div className="v2-fork__media">
                <Image
                  src={w.cover}
                  alt={w.title}
                  fill
                  priority={i === 0}
                  loading={i === 0 ? undefined : 'lazy'}
                  sizes="(max-width: 900px) 100vw, 50vw"
                  className="v2-fork__img"
                />
                <span className="v2-fork__veil" />
              </div>

              <div className="v2-fork__content v2-container">
                <span className="v2-fork__index">{String(i + 1).padStart(2, '0')}</span>
                <p className="v2-eyebrow v2-fork__eyebrow">{w.eyebrow}</p>
                <h2 className="v2-display v2-fork__title">{w.title}</h2>

                <div className="v2-fork__reveal">
                  <p className="v2-lede v2-fork__sub">{w.subtitle}</p>
                  <ul className="v2-fork__bullets">
                    {w.bullets.map((b) => (
                      <li key={b}>
                        <Check size={16} strokeWidth={2.5} />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                <span className="v2-btn v2-btn--accent v2-fork__cta">
                  {w.cta}
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="v2-fork__stats v2-container">
        {stats.map((s) => (
          <div key={s.label} className="v2-fork__stat">
            <span className="v2-fork__statval">{s.value}</span>
            <span className="v2-fork__statlabel">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
