'use client'

import { useEffect } from 'react'
import { onCLS, onFCP, onINP, onLCP, onTTFB, type Metric } from 'web-vitals'

// RUM: ships Core Web Vitals to GA4 so real-user p75 can be tracked without
// waiting for CrUX. CLS is unitless — scaled x1000 to fit GA's int metrics.
export default function WebVitals() {
  useEffect(() => {
    const send = (m: Metric) => {
      if (typeof window === 'undefined' || !(window as any).gtag) return
      ;(window as any).gtag('event', m.name, {
        event_category: 'Web Vitals',
        value: Math.round(m.name === 'CLS' ? m.value * 1000 : m.value),
        metric_id: m.id,
        metric_value: m.value,
        metric_rating: m.rating,
        non_interaction: true,
      })
    }
    onCLS(send)
    onFCP(send)
    onINP(send)
    onLCP(send)
    onTTFB(send)
  }, [])

  return null
}
