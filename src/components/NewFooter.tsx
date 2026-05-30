"use client"

import Link from 'next/link'
import { navigation, contacts, siteConfig } from '@/content/site'
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

export default function NewFooter() {
  const socialLinks = [
    { icon: <Facebook size={20} />, href: '#' },
    { icon: <Twitter size={20} />, href: '#' },
    { icon: <Instagram size={20} />, href: '#' },
    { icon: <Linkedin size={20} />, href: '#' },
  ]

  return (
    <footer className="bg-navy-950/60 backdrop-blur-md border-t border-white/10">
      <div className="container-custom mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and description */}
          <div className="col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 0L32 8V24L16 32L0 24V8L16 0Z" fill="#1E3A5F" />
                <path d="M16 4.5L7.5 9L16 13.5L24.5 9L16 4.5Z" fill="white" opacity="0.8" />
                <path d="M7.5 11.5V18.5L16 23L24.5 18.5V11.5L16 16L7.5 11.5Z" fill="white" opacity="0.6" />
              </svg>
              <span className="text-xl font-bold text-white">SPEKTR</span>
            </Link>
            <p className="text-sm text-slate-400">{siteConfig.description}</p>
          </div>

          {/* Navigation Links */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold text-white mb-4">Навигация</h3>
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.path}>
                  <Link href={item.path} className="text-slate-400 hover:text-emerald-400 transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold text-white mb-4">Контакты</h3>
            <ul className="space-y-2 text-slate-400">
              <li>{contacts.phone}</li>
              <li>{contacts.email}</li>
              <li>{contacts.location}</li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold text-white mb-4">Мы в соцсетях</h3>
            <div className="flex space-x-4">
              {socialLinks.map((link, index) => (
                <a key={index} href={link.href} className="text-slate-400 hover:text-emerald-400 transition-colors">
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-slate-400">
            &copy; {new Date().getFullYear()} {siteConfig.name}. Все права защищены. <span className="text-slate-500 text-xs ml-1">v5.0</span>
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="/privacy" className="text-sm text-slate-400 hover:text-emerald-400 transition-colors">
              Политика конфиденциальности
            </Link>
            <Link href="/terms" className="text-sm text-slate-400 hover:text-emerald-400 transition-colors">
              Договор оферты
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
