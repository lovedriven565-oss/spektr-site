'use client'

import { useEffect, useRef, useState } from 'react'

interface DeferredVideoProps {
  src: string
  poster?: string
  className?: string
}

// Hero background video loader: the poster image stays the LCP element and the
// (multi-MB) video only starts downloading after window load + idle time, then
// fades in over the poster. Skipped entirely on save-data / reduced-motion.
export default function DeferredVideo({ src, poster, className }: DeferredVideoProps) {
  const [mounted, setMounted] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    if (conn?.saveData) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback
    const schedule = idle ?? ((cb: () => void) => setTimeout(cb, 400))
    const start = () => schedule(() => setMounted(true))

    if (document.readyState === 'complete') start()
    else {
      window.addEventListener('load', start, { once: true })
      return () => window.removeEventListener('load', start)
    }
  }, [])

  if (!mounted) return null

  return (
    <video
      ref={videoRef}
      className={className}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      onCanPlay={(e) => e.currentTarget.setAttribute('data-ready', '1')}
    />
  )
}
