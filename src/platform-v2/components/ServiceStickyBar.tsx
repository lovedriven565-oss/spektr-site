'use client'

import '../styles/ServiceStickyBar.css'
import { useEffect, useState } from 'react'
import { Phone } from 'lucide-react'
import { contact } from '../data/home'

interface Props {
  title: string
  priceFrom: string
}

export default function ServiceStickyBar({ title, priceFrom }: Props) {
  const [visible, setVisible] = useState(false)
  const tel = `tel:${contact.phone.replace(/[^+\d]/g, '')}`

  useEffect(() => {
    const heroEl = document.querySelector('.v2-svc-hero') as HTMLElement | null
    if (!heroEl) return

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0 }
    )
    observer.observe(heroEl)
    return () => observer.disconnect()
  }, [])

  if (!visible) return null

  return (
    <div className="v2-svc-sticky" aria-label="Быстрый заказ услуги" role="complementary">
      <div className="v2-container v2-svc-sticky__inner">
        <div className="v2-svc-sticky__info">
          <span className="v2-svc-sticky__title">{title}</span>
          <span className="v2-svc-sticky__price">{priceFrom}</span>
        </div>
        <div className="v2-svc-sticky__actions">
          <a href={tel} className="v2-svc-sticky__phone">
            <Phone size={16} strokeWidth={2.2} />
            <span className="v2-svc-sticky__phone-label">{contact.phone}</span>
          </a>
          <a href="#cta" className="v2-svc-sticky__cta">
            Получить расчёт
          </a>
        </div>
      </div>
    </div>
  )
}
