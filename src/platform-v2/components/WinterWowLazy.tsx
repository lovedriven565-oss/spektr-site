'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import '../styles/WinterWow.css'

const WinterWow = dynamic(() => import('@/platform-v2/components/WinterWow'), {
  ssr: false,
  loading: () => <StaticWinterGlow />,
})

function StaticWinterGlow() {
  return (
    <div className="winter-wow winter-wow--static" aria-hidden="true">
      <div className="winter-wow__frost" />
    </div>
  )
}

export default function WinterWowLazy() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    if (connection?.saveData) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const requestIdle = (window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => void
    }).requestIdleCallback

    if (requestIdle) requestIdle(() => setEnabled(true), { timeout: 900 })
    else window.setTimeout(() => setEnabled(true), 180)
  }, [])

  if (!enabled) return <StaticWinterGlow />
  return <WinterWow />
}
