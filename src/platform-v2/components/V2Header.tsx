'use client'

import '../styles/V2Header.css'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Phone, ArrowUpRight, Menu, X } from 'lucide-react'
import { contact, site } from '../data/home'

export default function V2Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 820) setMenuOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const tel = `tel:${contact.phone.replace(/[^+\d]/g, '')}`
  const close = () => setMenuOpen(false)

  return (
    <header className="v2-head" data-scrolled={scrolled} data-mopen={menuOpen}>
      <div className="v2-container v2-head__bar">
        <Link href="/" className="v2-head__brand" onClick={close}>
          {site.name}
          <span className="v2-head__brandmark" />
          <span className="v2-head__live-badge">
            <span className="v2-head__live-dot" />
            Онлайн
          </span>
        </Link>

        <nav className="v2-head__nav" aria-label="Основная навигация">
          <Link href="/business">Для бизнеса</Link>
          <Link href="/home">Для дома</Link>
          <Link href="/services">Услуги</Link>
          <Link href="/prices">Цены</Link>
          <Link href="/blog">Блог</Link>
          <Link href="/contacts">Контакты</Link>
        </nav>

        <div className="v2-head__actions">
          <a href={tel} className="v2-head__phone">
            <Phone size={15} strokeWidth={2.2} />
            <span>{contact.phone}</span>
          </a>
          <a href="#cta" className="v2-head__cta" onClick={close}>
            Рассчитать
            <ArrowUpRight size={16} />
          </a>
          <button
            className="v2-head__mbtn"
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(o => !o)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <nav className="v2-head__mnav" aria-label="Мобильная навигация" aria-hidden={!menuOpen}>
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
        <a href={tel} className="v2-head__mphone" onClick={close}>
          <Phone size={16} strokeWidth={2.2} />
          <span>{contact.phone}</span>
        </a>
      </nav>
    </header>
  )
}
