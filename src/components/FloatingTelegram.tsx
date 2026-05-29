'use client'

import { MessageCircle } from 'lucide-react'
import { siteConfig } from '@/content/site'

export default function FloatingTelegram() {
  return (
    <a
      href={siteConfig.Telegram}
      target="_blank"
      rel="noopener noreferrer"
      className="hidden md:flex fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-emerald-500 to-gold-500 items-center justify-center shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-110 transition-all duration-300"
      aria-label="Написать в Telegram"
    >
      <MessageCircle className="w-6 h-6 text-white" />
    </a>
  )
}
