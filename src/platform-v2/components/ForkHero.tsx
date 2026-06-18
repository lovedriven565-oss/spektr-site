'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, ArrowRight } from 'lucide-react'
import { worlds, stats, contact } from '../data/home'

const MotionLink = motion(Link)

const DEADLINE = new Date('2026-07-02T00:00:00+03:00')

export default function ForkHero() {
  const [active, setActive] = useState<string | null>(null)
  const [promoVisible, setPromoVisible] = useState(false)

  useEffect(() => {
    const now = new Date()
    if (now < DEADLINE) setPromoVisible(true)
  }, [])

  const tel = `tel:${contact.phone.replace(/[^+\d]/g, '')}`

  const handlePromoClick = () => {
    if (typeof window !== 'undefined' && (window as any).gtag_report_conversion) {
      (window as any).gtag_report_conversion()
    }
  }

  return (
    <section className="v2-fork" aria-label="Выбор направления: бизнес или дом">
      <div className="v2-fork__intro v2-container">
        <motion.p
          className="v2-eyebrow v2-fork__kicker"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          Vision 2026 · Клининг в Минске
        </motion.p>
        {promoVisible && (
          <motion.a
            href={tel}
            className="v2-promo-badge"
            onClick={handlePromoClick}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          >
            <span className="v2-promo-badge__pill">−10%</span>
            <span className="v2-promo-badge__text">
              Скидка новым клиентам<span className="v2-promo-badge__sub"> · первый заказ до 1 июля</span>
            </span>
            <ArrowRight size={15} className="v2-promo-badge__arrow" />
          </motion.a>
        )}
        <motion.h1
          className="v2-display v2-fork__lead"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
        >
          Чистота, спроектированная
          <br />
          под ваш мир
        </motion.h1>
        <motion.p
          className="v2-lede v2-fork__leadsub"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.16 }}
        >
          Один бренд — два сценария. Выберите контекст: строгий контроль и
          договор для бизнеса или забота и безопасность для дома.
        </motion.p>
        <motion.div
          className="v2-fork__cue"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <span className="v2-fork__cueline" />
          Выберите ваш мир
        </motion.div>
      </div>

      <div className="v2-fork__grid">
        {worlds.map((w, i) => {
          const dimmed = active !== null && active !== w.id
          return (
            <MotionLink
              key={w.id}
              href={w.href}
              className={`v2-fork__panel v2-${w.id}`}
              data-world={w.id}
              onMouseEnter={() => setActive(w.id)}
              onMouseLeave={() => setActive(null)}
              animate={{ flexGrow: active === w.id ? 1.25 : dimmed ? 0.85 : 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="v2-fork__panel-inner">
                <div className="v2-fork__media">
                  <Image
                    src={w.cover}
                    alt={w.title}
                    fill
                    priority
                    sizes="(max-width: 900px) 100vw, 50vw"
                    className="v2-fork__img"
                  />
                  <span className="v2-fork__veil" />
                </div>

                <div className="v2-fork__content v2-container">
                  <span className="v2-fork__index">{String(i + 1).padStart(2, '0')}</span>
                  <p className="v2-eyebrow v2-fork__eyebrow">{w.eyebrow}</p>
                  <h2 className="v2-display v2-fork__title">{w.title}</h2>

                  <motion.div
                    className="v2-fork__reveal"
                    animate={{
                      opacity: active === w.id ? 1 : 0.001,
                      y: active === w.id ? 0 : 8,
                    }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="v2-lede v2-fork__sub">{w.subtitle}</p>
                    <ul className="v2-fork__bullets">
                      {w.bullets.map((b) => (
                        <li key={b}>
                          <Check size={16} strokeWidth={2.5} />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </motion.div>

                  <span className="v2-btn v2-btn--accent v2-fork__cta">
                    {w.cta}
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </div>
            </MotionLink>
          )
        })}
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
