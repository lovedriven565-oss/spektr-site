'use client'

import '../styles/V2Header.css'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Phone, ArrowUpRight, Menu, X } from 'lucide-react'
import { contact, site, viberUrl, telegramBotUrl } from '../data/home'

export default function V2Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()
  const current = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? 'page' : undefined)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1161px)')
    const onResize = () => { if (desktop.matches) setMenuOpen(false) }
    desktop.addEventListener('change', onResize)
    return () => desktop.removeEventListener('change', onResize)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      menuButton.current?.focus()
    }
    document.addEventListener('keydown', onEscape)
    return () => document.removeEventListener('keydown', onEscape)
  }, [menuOpen])

  const tel = `tel:${contact.phone.replace(/[^+\d]/g, '')}`
  const close = () => setMenuOpen(false)

  const trackMessengerClick = (channel: 'telegram' | 'viber') => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      ;(window as any).gtag('event', 'messenger_click', { channel, source: 'header' })
    }
  }

  return (
    <header className="v2-head" data-scrolled={scrolled} data-mopen={menuOpen}>
      <div className="v2-container v2-head__bar">
        <Link href="/" className="v2-head__brand" onClick={close}>
          {site.name}
        </Link>
        <div className="v2-head__seg" role="group" aria-label="Выбор направления">
          <Link href="/home" aria-current={current('/home')}>Для дома</Link>
          <Link href="/business" aria-current={current('/business')}>Для бизнеса</Link>
        </div>
        <nav className="v2-head__nav" aria-label="Основная навигация">
          <Link href="/services" aria-current={current('/services')}>Услуги</Link>
          <Link href="/prices" aria-current={current('/prices')}>Цены</Link>
          <Link href="/promotions" aria-current={current('/promotions')}>Акции</Link>
          <Link href="/blog" aria-current={current('/blog')}>Блог</Link>
          <Link href="/contacts" aria-current={current('/contacts')}>Контакты</Link>
        </nav>

        <div className="v2-head__actions">
          <a href={tel} className="v2-head__phone" aria-label={`Позвонить: ${contact.phone}`}>
            <Phone size={15} strokeWidth={2.2} />
            <span>{contact.phone}</span>
          </a>
          <a href={telegramBotUrl} className="v2-head__tg" target="_blank" rel="noopener noreferrer" aria-label="Написать в Telegram" onClick={() => trackMessengerClick('telegram')}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.17 13.526l-2.965-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.983.033z"/></svg>
          </a>
          <a href={viberUrl} className="v2-head__viber" target="_blank" rel="noopener noreferrer" aria-label="Написать в Viber" onClick={() => trackMessengerClick('viber')}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M11.977 0C5.489 0 .187 4.93.187 11.19c0 2.91 1.324 5.674 3.675 7.722-.2.72-.755 2.57-.971 3.43a.38.38 0 0 0 .55.41c1.49-.72 3.52-1.73 4.5-2.23.89.23 1.83.36 2.79.36h.04c6.43 0 11.67-4.93 11.67-11.19C22.45 4.93 17.21 0 10.77 0h-.02zm.04 2.08h.02c5.21 0 9.45 4.07 9.45 9.08 0 5.02-4.22 9.11-9.41 9.11h-.04c-.85 0-1.68-.12-2.47-.35a.41.41 0 0 0-.34.04c-.74.37-2.25 1.16-3.38 1.7.27-.99.59-2.06.73-2.55a.38.38 0 0 0-.13-.41c-2.04-1.72-3.23-4.09-3.23-6.64 0-5.01 4.24-9.08 9.45-9.08h.38z"/></svg>
          </a>
          <Link href="/quote" className="v2-head__cta" onClick={close}>
            Рассчитать
            <ArrowUpRight size={16} />
          </Link>
          <button
            ref={menuButton}
            className="v2-head__mbtn"
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
            aria-controls="v2-mobile-menu"
            onClick={() => setMenuOpen(o => !o)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <nav className="v2-head__mnav" id="v2-mobile-menu" aria-label="Мобильная навигация">
        <Link href="/business" className="v2-head__mlink" onClick={close}>
          <span>Для бизнеса</span>
          <ArrowUpRight size={16} />
        </Link>
        <Link href="/home" className="v2-head__mlink" onClick={close}>
          <span>Для дома</span>
          <ArrowUpRight size={16} />
        </Link>
        <Link href="/services" className="v2-head__mlink" onClick={close}>
          <span>Услуги</span>
          <ArrowUpRight size={16} />
        </Link>
        <Link href="/prices" className="v2-head__mlink" onClick={close}>
          <span>Цены</span>
          <ArrowUpRight size={16} />
        </Link>
        <Link href="/promotions" className="v2-head__mlink" onClick={close}>
          <span>Акции</span>
          <ArrowUpRight size={16} />
        </Link>
        <Link href="/portfolio" className="v2-head__mlink" onClick={close}>
          <span>Портфолио</span>
          <ArrowUpRight size={16} />
        </Link>
        <Link href="/blog" className="v2-head__mlink" onClick={close}>
          <span>Блог</span>
          <ArrowUpRight size={16} />
        </Link>
        <Link href="/contacts" className="v2-head__mlink" onClick={close}>
          <span>Контакты</span>
          <ArrowUpRight size={16} />
        </Link>
        <div className="v2-head__mdivider" />
        <a href={telegramBotUrl} className="v2-head__mlink" onClick={() => { close(); trackMessengerClick('telegram') }} target="_blank" rel="noopener noreferrer">
          <span>Telegram</span>
          <ArrowUpRight size={16} />
        </a>
        <a href={viberUrl} className="v2-head__mlink" onClick={() => { close(); trackMessengerClick('viber') }} target="_blank" rel="noopener noreferrer">
          <span>Viber</span>
          <ArrowUpRight size={16} />
        </a>
        <a href={tel} className="v2-head__mphone" onClick={close}>
          <Phone size={16} strokeWidth={2.2} />
          <span>{contact.phone}</span>
        </a>
      </nav>
    </header>
  )
}
