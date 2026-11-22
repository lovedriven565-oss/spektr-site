'use client'

import '../styles/BeforeAfter.css'
import { useState, useRef, useCallback, useEffect } from 'react'
import { cases as homeCases } from '../data/home'
import { responsiveSrcSet } from '@/lib/responsive'

interface SliderItem {
  id?: string
  before: string
  after: string
  title: string
  description?: string
}

function SliderCard({ c, compact }: { c: SliderItem; compact: boolean }) {
  const [pos, setPos] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const updatePos = useCallback((clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const pct = Math.min(Math.max(((clientX - rect.left) / rect.width) * 100, 0), 100)
    setPos(pct)
  }, [])

  useEffect(() => {
    const onMove = (e: MouseEvent) => { if (dragging.current) updatePos(e.clientX) }
    const onTouchMove = (e: TouchEvent) => {
      if (dragging.current && e.touches[0]) updatePos(e.touches[0].clientX)
    }
    const onUp = () => { dragging.current = false }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('touchend', onUp)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onUp)
    }
  }, [updatePos])

  return (
    <figure className="v2-cases__card">
      <div
        ref={containerRef}
        className="v2-cases__media v2-cases__slider"
        role="slider"
        tabIndex={0}
        aria-label={`${c.title}: сравнение до и после`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        onKeyDown={(e) => {
          const step = e.shiftKey ? 20 : 5
          if (e.key === 'ArrowLeft') { setPos((p) => Math.max(0, p - step)); e.preventDefault() }
          if (e.key === 'ArrowRight') { setPos((p) => Math.min(100, p + step)); e.preventDefault() }
          if (e.key === 'Home') { setPos(0); e.preventDefault() }
          if (e.key === 'End') { setPos(100); e.preventDefault() }
        }}
        onMouseDown={(e) => { dragging.current = true; updatePos(e.clientX); e.preventDefault() }}
        onTouchStart={(e) => { dragging.current = true; if (e.touches[0]) updatePos(e.touches[0].clientX) }}
      >
        {/* After — base layer (always visible) */}
        <img
          src={c.after}
          srcSet={responsiveSrcSet(c.after)}
          alt={`${c.title} — после`}
          loading="lazy"
          decoding="async"
          sizes="(max-width: 760px) 100vw, 50vw"
          className="v2-cases__img v2-fill-img"
          draggable={false}
        />
        {/* Before — clipped to left portion */}
        <div
          className="v2-cases__before-layer"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <img
            src={c.before}
            srcSet={responsiveSrcSet(c.before)}
            alt={`${c.title} — до`}
            loading="lazy"
            decoding="async"
            sizes="(max-width: 760px) 100vw, 50vw"
            className="v2-cases__img v2-fill-img"
            draggable={false}
          />
        </div>
        {/* Draggable divider */}
        <div className="v2-cases__divider" style={{ left: `${pos}%` }}>
          <div className="v2-cases__divider-knob" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M6 6L3 9L6 12M12 6L15 9L12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
        {/* Labels */}
        <span className="v2-cases__tag v2-cases__tag--before">До</span>
        <span className="v2-cases__tag v2-cases__tag--after">После</span>
      </div>
      <figcaption className="v2-cases__caption">
        <span className="v2-cases__title">{c.title}</span>
        <span className="v2-cases__desc">{c.description}</span>
        {!compact && (
          <div className="v2-cases__actions">
            <button
              className="v2-cases__cta"
              onClick={() => {
                const el = document.getElementById('cta')
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
            >
              Хочу такой же результат →
            </button>
          </div>
        )}
      </figcaption>
    </figure>
  )
}

export default function BeforeAfter({ items, compact = false }: { items?: SliderItem[]; compact?: boolean }) {
  const sliderItems = items && items.length > 0 ? items : homeCases

  return (
    <section className="v2-cases v2-section">
      <div className="v2-container">
        <header className="v2-cases__head">
          <div>
            <p className="v2-eyebrow">Результат</p>
            <h2 className="v2-h2">{compact ? 'До и после' : 'До и после — потяните ползунок'}</h2>
          </div>
          {!compact && (
            <p className="v2-lede v2-cases__lede">
              Реальные объекты наших клиентов. Каждую работу сдаём с фото-отчётом.
            </p>
          )}
        </header>

        <div className="v2-cases__grid">
          {sliderItems.map((c, i) => (
            <SliderCard key={c.id ?? i} c={c} compact={compact} />
          ))}
        </div>
      </div>
    </section>
  )
}
