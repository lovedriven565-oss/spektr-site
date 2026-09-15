'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import '../styles/ProcessMap.css'
import { responsiveSrcSet } from '@/lib/responsive'

export interface ProcessMapData {
  image: string
  title: string
  alt: string
  subtitle?: string
  hotspots: { x: number; y: number; title: string; description: string }[]
}

export default function InteractiveProcessMap({ data }: { data: ProcessMapData }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const resumeRef = useRef<number | null>(null)

  const pauseAuto = useCallback((index: number) => {
    setActiveIndex(index)
    setIsPaused(true)
    if (resumeRef.current) {
      window.clearTimeout(resumeRef.current)
    }
    resumeRef.current = window.setTimeout(() => {
      setIsPaused(false)
    }, 6000)
  }, [])

  useEffect(() => {
    if (isPaused) return
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % data.hotspots.length)
    }, 3500)
    return () => window.clearInterval(id)
  }, [isPaused, data.hotspots.length])

  useEffect(() => {
    return () => {
      if (resumeRef.current) window.clearTimeout(resumeRef.current)
    }
  }, [])

  const active = data.hotspots[activeIndex]
  const side = active.x < 50 ? 'right' : 'left'
  const valign = active.y < 25 ? 'bottom' : active.y > 75 ? 'top' : 'middle'
  const position = `${side}-${valign}`

  return (
    <section className="v2-svc-map v2-section" aria-label="Интерактивная карта уборки">
      <div className="v2-container">
        <header className="v2-svc-map__head">
          <p className="v2-eyebrow">Как мы работаем</p>
          <h2 className="v2-h2">{data.title}</h2>
          <p className="v2-svc-map__sub">
            {data.subtitle ?? 'Наведите курсор или нажмите на точку, чтобы увидеть, что входит в каждый этап.'}
          </p>
        </header>

        <div className="v2-svc-map__inner">
          <div className="v2-svc-map__figure">
            <img
              src={data.image}
              srcSet={responsiveSrcSet(data.image)}
              alt={data.alt}
              loading="lazy"
              decoding="async"
              sizes="(max-width: 768px) 100vw, 1200px"
              className="v2-svc-map__img v2-fill-img"
              style={{ objectFit: 'cover' }}
            />
            {data.hotspots.map((spot, i) => {
              const isActive = i === activeIndex
              return (
                <button
                  key={spot.title}
                  type="button"
                  className={`v2-svc-map__dot${isActive ? ' v2-svc-map__dot--active' : ''}`}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  aria-label={spot.title}
                  onClick={() => pauseAuto(i)}
                  onMouseEnter={() => pauseAuto(i)}
                >
                  <span className="v2-svc-map__dot-ring" aria-hidden="true" />
                  <span className="v2-svc-map__dot-core" aria-hidden="true" />
                </button>
              )
            })}
          </div>

          <div
            className="v2-svc-map__card"
            role="status"
            aria-live="polite"
            aria-atomic="true"
            data-position={position}
            style={{ left: `${active.x}%`, top: `${active.y}%` }}
          >
            <p className="v2-svc-map__card-title">{active.title}</p>
            <p className="v2-svc-map__card-text">{active.description}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
