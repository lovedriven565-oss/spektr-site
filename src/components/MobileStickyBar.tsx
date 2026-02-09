'use client'

import { useState, useEffect } from 'react'
import { Phone, Calculator } from 'lucide-react'
import { contacts } from '@/content/site'
import CallbackModal from '@/components/CallbackModal'

export default function MobileStickyBar() {
  const [visible, setVisible] = useState(false)
  const [isCallbackOpen, setIsCallbackOpen] = useState(false)

  useEffect(() => {
    let lastScrollY = 0
    const handleScroll = () => {
      const y = window.scrollY
      if (y > 300) {
        setVisible(y <= lastScrollY || y > 600)
      } else {
        setVisible(false)
      }
      lastScrollY = y
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <div
        className={`fixed bottom-0 left-0 right-0 z-50 md:hidden transition-transform duration-300 ${
          visible ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="bg-white/95 backdrop-blur-md border-t border-slate-200/60 px-4 py-3 flex gap-3">
          <button
            onClick={() => setIsCallbackOpen(true)}
            className="flex-1 btn btn-primary py-2.5 text-sm"
          >
            <Calculator className="w-4 h-4 mr-1.5" /> Рассчитать
          </button>
          <a
            href={`tel:${contacts.phone}`}
            className="flex-1 btn bg-green-600 text-white hover:bg-green-700 py-2.5 text-sm"
          >
            <Phone className="w-4 h-4 mr-1.5" /> Позвонить
          </a>
        </div>
      </div>
      <CallbackModal isOpen={isCallbackOpen} onClose={() => setIsCallbackOpen(false)} />
    </>
  )
}
