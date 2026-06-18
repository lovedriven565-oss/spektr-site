'use client'

import { useState, useEffect } from 'react'
import { X, Phone } from 'lucide-react'
import { contact } from '../data/home'

const STORAGE_KEY = 'promo_dismissed_v1'
const PROMO_H_DESKTOP = '48px'
const PROMO_H_MOBILE = '56px'

// Promo deadline: Minsk time, end of July 1st 2026
const DEADLINE = new Date('2026-07-02T00:00:00+03:00')

export default function PromoBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const now = new Date()
    if (now >= DEADLINE) {
      // Auto-hide after deadline
      document.documentElement.style.setProperty('--promo-h', '0px')
      return
    }
    if (!sessionStorage.getItem(STORAGE_KEY)) {
      setVisible(true)
      const h = window.innerWidth <= 600 ? PROMO_H_MOBILE : PROMO_H_DESKTOP
      document.documentElement.style.setProperty('--promo-h', h)
    }
  }, [])

  const dismiss = () => {
    sessionStorage.setItem(STORAGE_KEY, '1')
    document.documentElement.style.setProperty('--promo-h', '0px')
    setVisible(false)
  }

  if (!visible) return null

  const tel = `tel:${contact.phone.replace(/[^+\d]/g, '')}`

  const handlePhoneClick = () => {
    if (typeof window !== 'undefined' && (window as any).gtag_report_conversion) {
      (window as any).gtag_report_conversion()
    }
  }

  return (
    <div className="v2-promo-bar" role="complementary" aria-label="Акция для новых клиентов">
      <div className="v2-promo-bar__inner v2-container">
        <span className="v2-promo-bar__badge">−10%</span>
        <p className="v2-promo-bar__text">
          Скидка новым клиентам<span className="v2-promo-bar__sub"> · первый заказ до 1 июля</span>
        </p>
        <p className="v2-promo-bar__mobile-text">до 1 июля</p>
        <a href={tel} className="v2-promo-bar__cta" onClick={handlePhoneClick}>
          <Phone size={13} strokeWidth={2.5} />
          <span className="v2-promo-bar__cta-full">{contact.phone}</span>
          <span className="v2-promo-bar__cta-short">Позвонить</span>
        </a>
        <button
          type="button"
          className="v2-promo-bar__close"
          onClick={dismiss}
          aria-label="Закрыть"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  )
}
