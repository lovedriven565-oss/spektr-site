'use client'

import '../styles/MobileNavBar.css'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Layers, Banknote, Phone, MessageCircle } from 'lucide-react'
import { contact } from '../data/home'

const navItems = [
  { href: '/',         label: 'Главная',  icon: Home },
  { href: '/services', label: 'Услуги',   icon: Layers },
  { href: '/prices',   label: 'Цены',     icon: Banknote },
  { href: '/contacts', label: 'Контакты', icon: MessageCircle },
]

export default function MobileNavBar() {
  const pathname = usePathname()
  const tel = `tel:${contact.phone.replace(/[^+\d]/g, '')}`

  return (
    <nav className="v2-mnav" aria-label="Мобильная навигация">
      {navItems.map(({ href, label, icon: Icon }) => {
        const active = href === '/' ? pathname === '/' : pathname.startsWith(href)
        return (
          <Link
            key={href}
            href={href}
            className={`v2-mnav__item${active ? ' v2-mnav__item--active' : ''}`}
            aria-current={active ? 'page' : undefined}
          >
            <span className="v2-mnav__icon">
              <Icon size={22} strokeWidth={active ? 2.2 : 1.8} />
            </span>
            <span className="v2-mnav__label">{label}</span>
          </Link>
        )
      })}
      <a href={tel} className="v2-mnav__item v2-mnav__item--call">
        <span className="v2-mnav__icon">
          <Phone size={22} strokeWidth={1.8} />
        </span>
        <span className="v2-mnav__label">Звонок</span>
      </a>
    </nav>
  )
}
