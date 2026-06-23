'use client'

import '../styles/SlotsCounter.css'
import { useState, useEffect } from 'react'

const TOTAL_SLOTS = 8
const STORAGE_PREFIX = 'v2_slots'

type TimeBand = 'morning' | 'afternoon' | 'evening'

function getMinskNow(): { day: number; hour: number; date: string } {
  const now = new Date()
  const minsk = new Date(now.getTime() + (now.getTimezoneOffset() + 180) * 60000)
  return {
    day: minsk.getDay(),
    hour: minsk.getHours(),
    date: minsk.toISOString().slice(0, 10),
  }
}

function getTimeBand(hour: number): TimeBand {
  if (hour < 13) return 'morning'
  if (hour < 18) return 'afternoon'
  return 'evening'
}

// Base slots by day: Mon=7 (busy week start), declining to Fri-Sun
const BASE_BY_DAY: Record<number, number> = { 1: 7, 2: 6, 3: 5, 4: 4, 5: 3, 6: 3, 0: 2 }
// Slots "booked" as day progresses
const DECAY_BY_BAND: Record<TimeBand, number> = { morning: 0, afternoon: 2, evening: 3 }

function calculateSlots(day: number, band: TimeBand): number {
  return Math.max(1, (BASE_BY_DAY[day] ?? 5) - DECAY_BY_BAND[band])
}

export default function SlotsCounter({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  const [slots, setSlots] = useState<number | null>(null)

  useEffect(() => {
    const { day, hour, date } = getMinskNow()
    const band = getTimeBand(hour)
    const key = `${STORAGE_PREFIX}_${date}_${band}`

    let stored: number | null = null
    try {
      const raw = localStorage.getItem(key)
      if (raw) stored = parseInt(raw, 10)
    } catch {}

    if (stored !== null && !isNaN(stored) && stored > 0) {
      setSlots(stored)
    } else {
      const calculated = calculateSlots(day, band)
      setSlots(calculated)
      try { localStorage.setItem(key, String(calculated)) } catch {}
    }
  }, [])

  if (slots === null) return null

  const filled = slots
  const empty = TOTAL_SLOTS - slots

  return (
    <div className={`v2-slots${variant === 'dark' ? ' v2-slots--dark' : ''}`} role="status" aria-live="polite">
      <span className="v2-slots__dot" aria-hidden="true" />
      <span className="v2-slots__text">
        На этой неделе осталось <span className="v2-slots__num">{slots}</span> {slots === 1 ? 'свободное окно' : slots < 5 ? 'свободных окна' : 'свободных окон'}
      </span>
      <span className="v2-slots__bar" aria-hidden="true">
        {Array.from({ length: filled }).map((_, i) => (
          <span key={`f${i}`} className="v2-slots__bar-cell v2-slots__bar-cell--filled" />
        ))}
        {Array.from({ length: empty }).map((_, i) => (
          <span key={`e${i}`} className="v2-slots__bar-cell" />
        ))}
      </span>
    </div>
  )
}
