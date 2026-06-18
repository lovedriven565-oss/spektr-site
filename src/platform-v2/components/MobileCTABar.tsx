'use client'

import { Phone, Send } from 'lucide-react'
import { contact, telegramBotUrl } from '../data/home'

export default function MobileCTABar() {
  const tel = `tel:${contact.phone.replace(/[^+\d]/g, '')}`

  const handlePhoneClick = () => {
    if (typeof window !== 'undefined' && (window as any).gtag_report_conversion) {
      (window as any).gtag_report_conversion()
    }
  }

  return (
    <div className="v2-mbar">
      <a href={tel} className="v2-mbar__btn v2-mbar__btn--call" onClick={handlePhoneClick}>
        <Phone size={18} strokeWidth={2.2} />
        Позвонить
        <span className="v2-mbar__promo">−10%</span>
      </a>
      <a
        href={telegramBotUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="v2-mbar__btn v2-mbar__btn--tg"
      >
        <Send size={18} strokeWidth={2.2} />
        Telegram
      </a>
    </div>
  )
}
