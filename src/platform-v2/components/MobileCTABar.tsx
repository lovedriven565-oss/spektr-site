'use client'

import '../styles/MobileCTABar.css'
import { Phone, Calculator } from 'lucide-react'
import { contact } from '../data/home'

export default function MobileCTABar() {
  const tel = `tel:${contact.phone.replace(/[^+\d]/g, '')}`

  const handlePhoneClick = () => {
    if (typeof window !== 'undefined' && (window as any).gtag_report_conversion) {
      (window as any).gtag_report_conversion()
    }
  }

  const handleCtaClick = () => {
    const el = document.getElementById('cta')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      window.location.hash = 'cta'
    }
  }

  return (
    <div className="v2-mbar">
      <a href={tel} className="v2-mbar__btn v2-mbar__btn--call" onClick={handlePhoneClick}>
        <Phone size={18} strokeWidth={2.2} />
        Позвонить
      </a>
      <button
        type="button"
        className="v2-mbar__btn v2-mbar__btn--cta"
        onClick={handleCtaClick}
      >
        <Calculator size={18} strokeWidth={2.2} />
        Рассчитать
      </button>
    </div>
  )
}
