'use client'

import '../styles/SlotsCounter.css'
import { useState, useEffect } from 'react'

const TOTAL_SLOTS = 8
const STORAGE_KEY = 'v2_slots_state'

function getDayOfWeek(): number {
  const now = new Date()
  // Convert to Europe/Minsk (UTC+3)
  const minskTime = new Date(now.getTime() + (now.getTimezoneOffset() + 180) * 60000)
  return minskTime.getDay() // 0=Sun, 6=Sat
}

function calculateSlots(): number {
  const day = getDayOfWeek()
  // Weekend → fewer slots
  const base = day === 0 || day === 6 ? 5 : 8
  // Reduce by day-of-week index for a natural "filling up" effect
  const booked = day === 0 ? 3 : day === 6 ? 2 : Math.min(day + 1, 6)
  return Math.max(1, base - booked)
}

export default function SlotsCounter({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  const [slots, setSlots] = useState<number | null>(null)

  useEffect(() => {
    let stored: number | null = null
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY)
      if (raw) stored = parseInt(raw, 10)
    } catch {}

    if (stored !== null && !isNaN(stored) && stored > 0) {
      setSlots(stored)
    } else {
      const calculated = calculateSlots()
      setSlots(calculated)
      try { sessionStorage.setItem(STORAGE_KEY, String(calculated)) } catch {}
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
