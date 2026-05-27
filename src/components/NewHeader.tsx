"use client"

import Link from "next/link"
import MegaMenu from './MegaMenu'
import { ChevronDown } from 'lucide-react'

export default function NewHeader() {
  return (
    <header className="sticky top-0 bg-white border-b border-slate-200 z-50">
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
            <div className="relative group">
              <button className="flex items-center text-slate-700 hover:text-blue-600 transition-colors">
                Услуги
                <ChevronDown className="w-4 h-4 ml-1" />
              </button>
              <div className="opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                <MegaMenu />
              </div>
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

        </div>
      </div>
    </header>
  )
}
