'use client'

import '../styles/ServiceStickyBar.css'
import { useEffect, useState } from 'react'
import { Phone, Camera } from 'lucide-react'
import { contact, telegramBotUrl } from '../data/home'

interface Props {
  title: string
  priceFrom: string
}

export default function ServiceStickyBar({ title, priceFrom }: Props) {
  const [visible, setVisible] = useState(false)
  const tel = `tel:${contact.phone.replace(/[^+\d]/g, '')}`
  const defaultTgText = `Здравствуйте! Хочу узнать стоимость услуги "${title}". Прикрепляю фото/параметры:`
  const tgLink = `${telegramBotUrl}?text=${encodeURIComponent(defaultTgText)}`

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

  const handleCtaClick = (e: React.MouseEvent) => {
    e.preventDefault()
    const calcEl = document.getElementById('calculator')
    if (calcEl) {
      calcEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    const ctaEl = document.getElementById('cta')
    if (ctaEl) {
      ctaEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const trackMessengerClick = (channel: string) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      ;(window as any).gtag('event', 'messenger_click', {
        channel,
        source: 'sticky_bar',
      })
    }
  }

  if (!visible) return null

  return (
    <div className="v2-svc-sticky" aria-label="Быстрый заказ услуги" role="complementary">
      <div className="v2-container v2-svc-sticky__inner">
        <div className="v2-svc-sticky__info">
          <span className="v2-svc-sticky__title">{title}</span>
          <span className="v2-svc-sticky__price">{priceFrom}</span>
        </div>
        <div className="v2-svc-sticky__actions">
          <a
            href={tgLink}
            target="_blank"
            rel="noopener noreferrer"
            className="v2-svc-sticky__tg"
            onClick={() => trackMessengerClick('telegram')}
            aria-label="Оценить по фото в Telegram"
          >
            <Camera size={15} />
            <span>Оценить по фото</span>
          </a>
          <a href={tel} className="v2-svc-sticky__phone">
            <Phone size={16} strokeWidth={2.2} />
            <span className="v2-svc-sticky__phone-label">{contact.phone}</span>
          </a>
          <a href="#calculator" onClick={handleCtaClick} className="v2-svc-sticky__cta">
            Рассчитать
          </a>
        </div>
      </div>
    </div>
  )
}
