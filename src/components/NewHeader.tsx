"use client"

import { useState, useEffect } from 'react'
import Link from "next/link"
import { navigation } from "@/content/site"
import { serviceLandings } from "@/content/serviceLandings"
import MegaMenu from './MegaMenu'
import { ChevronDown, Menu, X } from 'lucide-react'
import { useScroll } from '@/hooks/useScroll'
import { useState, useEffect } from 'react'
import Link from "next/link"
import { navigation } from "@/content/site"
import { serviceLandings } from "@/content/serviceLandings"
import MegaMenu from './MegaMenu'
import { ChevronDown, Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

export default function NewHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const [isMegaMenuOpen, setMegaMenuOpen] = useState(false)
  const { isScrolled } = useScroll()

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 backdrop-blur-lg border-b border-slate-200/80'
          : 'bg-white border-b border-slate-200'
      }`}>

      <div className="container-custom mx-auto">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center gap-2">
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M16 0L32 8V24L16 32L0 24V8L16 0Z"
                  fill="#1E3A5F"
                />
                <path
                  d="M16 4.5L7.5 9L16 13.5L24.5 9L16 4.5Z"
                  fill="white"
                  opacity="0.8"
                />
                <path
                  d="M7.5 11.5V18.5L16 23L24.5 18.5V11.5L16 16L7.5 11.5Z"
                  fill="white"
                  opacity="0.6"
                />
              </svg>
              <span className="text-xl font-bold text-navy-900">SPEKTR</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <div
              className="relative"
              onMouseEnter={() => setMegaMenuOpen(true)}
              onMouseLeave={() => setMegaMenuOpen(false)}
            >
              <button className="flex items-center text-slate-700 hover:text-blue-600 transition-colors">
                Услуги
                <ChevronDown className="w-4 h-4 ml-1" />
              </button>
              <AnimatePresence>
                {isMegaMenuOpen && <MegaMenu />}
              </AnimatePresence>
            </div>
            {navigation.map((item) => {
              if (item.path === '/services') return null; // Already handled
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className="text-slate-700 hover:text-blue-600 transition-colors"
                >
                  {item.name}
                </Link>
              )
            })}
          </nav>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/quote"
              className="btn btn-outline-new"
            >
              Заказать звонок
            </Link>
            <Link
              href="/quote"
              className="btn btn-primary-new"
            >
              Расчет стоимости
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white border-t border-slate-200"
          >
            <div className="container-custom mx-auto py-4">
              <nav className="flex flex-col space-y-4">
              {navigation.map((item) => {
                if (item.path === '/services') {
                  return (
                    <div key={item.path}>
                      <button
                        onClick={() => setIsServicesOpen(!isServicesOpen)}
                        className="flex items-center justify-between w-full text-slate-700 hover:text-blue-600 transition-colors"
                      >
                        {item.name}
                        <ChevronDown className={`w-4 h-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                      </button>
                                            <AnimatePresence>
                        {isServicesOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                            className="pl-4 mt-2 space-y-2 overflow-hidden"
                          >
                            <Link href="/services" className="block text-blue-600 font-semibold" onClick={() => setIsMenuOpen(false)}>Все услуги</Link>
                            {serviceLandings.map((service) => (
                              <Link
                                key={service.slug}
                                href={`/services/${service.slug}`}
                                className="block text-slate-600 hover:text-blue-600 transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                              >
                                {service.title}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                }
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className="text-slate-700 hover:text-blue-600 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                )
              })}
              <Link
                href="/quote"
                className="btn btn-primary-new w-full"
                onClick={() => setIsMenuOpen(false)}
              >
                Расчет стоимости
              </Link>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
