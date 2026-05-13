'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, ChevronDown, Phone } from 'lucide-react'
import { contacts, navigation } from '@/content/site'
import { serviceLandings } from '@/content/serviceLandings'
import CallbackModal from '@/components/CallbackModal'
// import CartBadge from '@/components/CartBadge' // магазин временно отключён

const serviceDropdown = serviceLandings.map(s => ({
  name: s.h1.replace(' в Минске и Минской области', ''),
  path: `/services/${s.slug}`,
}))

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false)
  const [isCallbackOpen, setIsCallbackOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMenuOpen(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsServicesOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <header className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-200/60 z-[100]">
      <div className="container-custom mx-auto">
        <div className="flex items-center justify-between py-4">
          {/* Логотип */}
          <Link href="/" className="text-2xl font-bold gradient-text">
            SPEKTR
          </Link>

          {/* Навигация - Десктоп */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navigation.map((item: any) => {
              const href = item.path || item.href || '/'
              if (item.path === '/services' || item.href === '/services') {
                return (
                  <div key={href} className="relative" ref={dropdownRef}>
                    <button
                      onClick={() => setIsServicesOpen(!isServicesOpen)}
                      className="flex items-center text-slate-700 hover:text-primary transition duration-300"
                    >
                      {item.name} <ChevronDown className={`w-4 h-4 ml-1 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isServicesOpen && (
                      <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-xl border border-slate-200/60 shadow-xl shadow-slate-200/50 py-2 z-50">
                        <Link
                          href="/services"
                          className="block px-4 py-2.5 text-sm font-semibold text-indigo-600 hover:bg-indigo-50 transition"
                          onClick={() => setIsServicesOpen(false)}
                        >
                          Все услуги
                        </Link>
                        <div className="border-t border-slate-100 my-1" />
                        {serviceDropdown.map((s) => (
                          <Link
                            key={s.path}
                            href={s.path}
                            className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 transition"
                            onClick={() => setIsServicesOpen(false)}
                          >
                            {s.name}
                          </Link>
                        ))}
                        <div className="border-t border-slate-100 my-1" />
                        <Link
                          href="/specialization"
                          className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 transition"
                          onClick={() => setIsServicesOpen(false)}
                        >
                          Отраслевые решения
                        </Link>
                        <Link
                          href="/documents"
                          className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 transition"
                          onClick={() => setIsServicesOpen(false)}
                        >
                          Документы для бизнеса
                        </Link>
                      </div>
                    )}
                  </div>
                )
              }
              return (
                <Link
                  key={href}
                  href={href}
                  className="text-slate-700 hover:text-primary transition duration-300"
                >
                  {item.name}
                </Link>
              )
            })}
          </nav>

          {/* Кнопки */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => setIsCallbackOpen(true)}
              className="btn btn-outline text-sm py-2"
            >
              <Phone className="w-4 h-4 mr-1.5" /> Перезвоним
            </button>
            <Link
              href="/quote"
              className="btn btn-primary text-sm py-2"
            >
              Запросить аудит
            </Link>
          </div>

          {/* Мобильное меню кнопка */}
          <div className="lg:hidden flex items-center gap-2">
            <button 
              className="p-2 text-slate-800"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Мобильная навигация */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-md border-t border-slate-200/60 max-h-[80vh] overflow-y-auto">
          <div className="container-custom mx-auto py-4">
            <nav className="flex flex-col space-y-2">
              {navigation.map((item: any) => {
                const href = item.path || item.href || '/'
                if (item.path === '/services' || item.href === '/services') {
                  return (
                    <div key={href}>
                      <button
                        onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                        className="flex items-center justify-between w-full text-slate-700 hover:text-primary py-3 transition min-h-[44px]"
                      >
                        {item.name}
                        <ChevronDown className={`w-4 h-4 transition-transform ${isMobileServicesOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {isMobileServicesOpen && (
                        <div className="pl-4 space-y-1 pb-2">
                          <Link
                            href="/services"
                            className="block py-3 text-sm font-semibold text-indigo-600 min-h-[44px] flex items-center"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            Все услуги
                          </Link>
                          {serviceDropdown.map((s) => (
                            <Link
                              key={s.path}
                              href={s.path}
                              className="block py-3 text-sm text-slate-600 hover:text-indigo-600 transition min-h-[44px] flex items-center"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              {s.name}
                            </Link>
                          ))}
                          <div className="border-t border-slate-100 my-1" />
                          <Link
                            href="/specialization"
                            className="block py-3 text-sm text-slate-600 hover:text-indigo-600 transition min-h-[44px] flex items-center"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            Отраслевые решения
                          </Link>
                          <Link
                            href="/documents"
                            className="block py-3 text-sm text-slate-600 hover:text-indigo-600 transition min-h-[44px] flex items-center"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            Документы для бизнеса
                          </Link>
                        </div>
                      )}
                    </div>
                  )
                }
                return (
                  <Link
                    key={href}
                    href={href}
                    className="text-slate-700 hover:text-primary py-3 transition duration-300 min-h-[44px] flex items-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                )
              })}
              <Link
                href="/quote"
                className="btn btn-primary w-full text-center min-h-[44px] flex items-center justify-center mt-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Запросить аудит объекта
              </Link>
            </nav>
          </div>
        </div>
      )}
      <CallbackModal isOpen={isCallbackOpen} onClose={() => setIsCallbackOpen(false)} />
    </header>
  )
}
