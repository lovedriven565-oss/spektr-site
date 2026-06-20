'use client'

import '../styles/PromoPopup.css'
import { useState, useEffect, useRef } from 'react'
import { X, Phone, Sparkles } from 'lucide-react'
import { contact } from '../data/home'

const STORAGE_KEY = 'promo_popup_shown_v2'
const DEADLINE = new Date('2026-09-01T00:00:00+03:00')

export default function PromoPopup() {
  const [open, setOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const shownRef = useRef(false)

  useEffect(() => {
    const now = new Date()
    if (now >= DEADLINE) return
    if (sessionStorage.getItem(STORAGE_KEY)) return

    const mobile = window.innerWidth <= 820
    setIsMobile(mobile)

    const trigger = () => {
      if (shownRef.current) return
      shownRef.current = true
      sessionStorage.setItem(STORAGE_KEY, '1')
      setOpen(true)
    }

    if (mobile) {
      // Exit-intent on mobile: rapid scroll up or scroll beyond 50% then back up
      let lastScrollY = window.scrollY
      let maxScrollY = 0
      const onScroll = () => {
        const y = window.scrollY
        maxScrollY = Math.max(maxScrollY, y)
        const scrolledUp = y < lastScrollY - 80
        const pastHalfway = maxScrollY > window.innerHeight * 0.5
        if (scrolledUp && pastHalfway) {
          trigger()
          window.removeEventListener('scroll', onScroll, true)
        }
        lastScrollY = y
      }
      // Only start tracking after user has been on page for a moment
      const scrollTimer = setTimeout(() => {
        window.addEventListener('scroll', onScroll, { passive: true })
      }, 2000)
      // Fallback: show after 15s if exit-intent hasn't fired
      const fallback = setTimeout(trigger, 15000)
      return () => {
        clearTimeout(scrollTimer)
        clearTimeout(fallback)
        window.removeEventListener('scroll', onScroll, true)
      }
    } else {
      // Exit-intent on desktop: mouse leaves to top
      const onMouseOut = (e: MouseEvent) => {
        if (e.clientY <= 0 && !e.relatedTarget) {
          trigger()
          document.removeEventListener('mouseout', onMouseOut)
        }
      }
      document.addEventListener('mouseout', onMouseOut)
      // Fallback: show after 15s if exit-intent hasn't fired
      const fallback = setTimeout(trigger, 15000)
      return () => {
        clearTimeout(fallback)
        document.removeEventListener('mouseout', onMouseOut)
      }
    }
  }, [])

  const close = () => setOpen(false)

  if (!open) return null

  const tel = `tel:${contact.phone.replace(/[^+\d]/g, '')}`

  const handleCallClick = () => {
    if (typeof window !== 'undefined' && (window as any).gtag_report_conversion) {
      (window as any).gtag_report_conversion()
    }
  }

  return (
    <div className="v2-promo-overlay" onClick={close}>
      <div
        className={`v2-promo-sheet ${isMobile ? 'v2-promo-sheet--mobile' : 'v2-promo-sheet--desktop'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="v2-promo-sheet__close" onClick={close} aria-label="Закрыть">
          <X size={18} />
        </button>

        <div className="v2-promo-sheet__body">
          <div className="v2-promo-sheet__icon">
            <Sparkles size={20} />
          </div>

          <div className="v2-promo-sheet__discount">
            <span className="v2-promo-sheet__percent">−10%</span>
          </div>

          <h3 className="v2-promo-sheet__title">Скидка новым клиентам</h3>
          <p className="v2-promo-sheet__subtitle">
            На первый заказ этим летом
          </p>

          <a href={tel} className="v2-promo-sheet__cta" onClick={handleCallClick}>
            <Phone size={17} strokeWidth={2.4} />
            <span>{contact.phone}</span>
          </a>

          <p className="v2-promo-sheet__hint">
            Позвоните и упомяните акцию при заказе
          </p>
        </div>
      </div>
    </div>
  )
}
