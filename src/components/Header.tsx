'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, ChevronDown } from 'lucide-react'
import { contacts, navigation } from '@/content/site'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-200/60 z-50">
      <div className="container-custom mx-auto">
        <div className="flex items-center justify-between py-4">
          {/* Логотип */}
          <Link href="/" className="text-2xl font-bold gradient-text">
            SPEKTR
          </Link>

          {/* Навигация - Десктоп */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className="text-slate-700 hover:text-primary transition duration-300"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Кнопка запросить аудит */}
          <div className="hidden md:block">
            <Link
              href="/quote"
              className="btn btn-primary"
            >
              Запросить аудит объекта
            </Link>
          </div>

          {/* Мобильное меню кнопка */}
          <button 
            className="md:hidden p-2 text-slate-800"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Мобильная навигация */}
      {isMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-slate-200/60">
          <div className="container-custom mx-auto py-4">
            <nav className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className="text-slate-700 hover:text-primary py-2 transition duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/quote"
                className="btn btn-primary w-full text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Запросить аудит объекта
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
