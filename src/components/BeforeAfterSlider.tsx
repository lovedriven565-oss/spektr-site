'use client'

import { useState, useRef, useCallback } from 'react'
import Image from 'next/image'

interface BeforeAfterSliderProps {
  before: string
  after: string
  title: string
  description?: string
}

export default function BeforeAfterSlider({ before, after, title, description }: BeforeAfterSliderProps) {
  const [sliderPos, setSliderPos] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const isDragging = useRef(false)

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
    setSliderPos((x / rect.width) * 100)
  }, [])

  const handleMouseDown = () => { isDragging.current = true }
  const handleMouseUp = () => { isDragging.current = false }
  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging.current) updatePosition(e.clientX)
  }
  const handleTouchMove = (e: React.TouchEvent) => {
    updatePosition(e.touches[0].clientX)
  }

  return (
    <div className="group card overflow-hidden p-0">
      <div
        ref={containerRef}
        className="relative w-full aspect-[3/2] overflow-hidden cursor-col-resize select-none bg-slate-100"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        {/* After image (full) */}
        <Image src={after} alt={`${title} — после`} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
        {/* Before image (clipped) */}
        <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}>
          <Image src={before} alt={`${title} — до`} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
        </div>

        {/* Slider line */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white/90 shadow-lg z-10 pointer-events-none"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-2xl flex items-center justify-center pointer-events-auto cursor-col-resize border-2 border-emerald-500 ring-4 ring-white/20">
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" className="text-emerald-600">
              <path d="M5 3L2 8L5 13M11 3L14 8L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* Labels */}
        <span className="absolute top-3 left-3 bg-navy-950/60 text-white text-xs px-3 py-1.5 rounded-full z-10 backdrop-blur-sm tracking-wide">До</span>
        <span className="absolute top-3 right-3 bg-emerald-600/90 text-white text-xs px-3 py-1.5 rounded-full z-10 backdrop-blur-sm tracking-wide">После</span>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold mb-1">{title}</h3>
        {description && <p className="text-sm text-slate-500">{description}</p>}
      </div>
    </div>
  )
}
