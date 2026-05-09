'use client'

import { useState, useEffect } from 'react'
import { Phone, Send } from 'lucide-react'
import { contacts, siteConfig } from '@/content/site'

export default function MobileStickyBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 md:hidden transition-transform duration-300 ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="bg-white/95 backdrop-blur-md border-t border-slate-200/60 px-4 py-3 flex gap-3 pb-safe">
        <a
          href={siteConfig.Telegram}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 btn btn-primary py-3 text-sm font-semibold min-h-[44px] flex items-center justify-center"
        >
          <Send className="w-4 h-4 mr-1.5" /> Написать в Telegram
        </a>
        <a
          href={`tel:${contacts.phone}`}
          className="flex-[0_0_auto] btn border border-slate-200 text-slate-700 hover:bg-slate-50 py-3 px-4 min-h-[44px] flex items-center justify-center"
          aria-label="Позвонить"
        >
          <Phone className="w-5 h-5" />
        </a>
      </div>
    </div>
  )
}
