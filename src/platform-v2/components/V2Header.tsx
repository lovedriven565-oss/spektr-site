'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Phone, ArrowUpRight } from 'lucide-react'
import { contact, site } from '../data/home'

export default function V2Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const tel = `tel:${contact.phone.replace(/[^+\d]/g, '')}`

  return (
    <header className="v2-head" data-scrolled={scrolled}>
      <div className="v2-container v2-head__bar">
        <Link href="/" className="v2-head__brand">
          {site.name}
          <span className="v2-head__brandmark" />
        </Link>

        <nav className="v2-head__nav" aria-label="Основная навигация">
          <Link href="/v2/business">Для бизнеса</Link>
          <Link href="/v2/home">Для дома</Link>
          <a href="#services">Услуги</a>
          <Link href="/v2/blog">Блог</Link>
        </nav>

        <div className="v2-head__actions">
          <a href={tel} className="v2-head__phone">
            <Phone size={15} strokeWidth={2.2} />
            <span>{contact.phone}</span>
          </a>
          <a href="#cta" className="v2-head__cta">
            Рассчитать
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </header>
  )
}
