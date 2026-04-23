'use client'

import { X, Phone, Send, MessageCircle } from 'lucide-react'
import { contacts, siteConfig } from '@/content/site'

interface CallbackModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function CallbackModal({ isOpen, onClose }: CallbackModalProps) {
  if (!isOpen) return null

  const handleTelegram = () => {
    window.open(siteConfig.Telegram, '_blank', 'noopener,noreferrer')
    onClose()
  }

  const handleEmail = () => {
    const subject = encodeURIComponent('Запрос консультации — SPEKTR')
    const body = encodeURIComponent('Добрый день!\n\nПрошу связаться со мной для расчёта стоимости клининга.\n\nИмя: \nТелефон: \nОбъект: ')
    window.open(`mailto:${contacts.email}?subject=${subject}&body=${body}`)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-8 animate-fade-up">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition"
          aria-label="Закрыть"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-600 to-cyan-500 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-500/25">
            <MessageCircle className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-bold text-slate-800">Связаться с нами</h3>
          <p className="text-sm text-slate-500 mt-1">Выберите удобный способ — ответим в течение 30 минут</p>
        </div>

        <div className="space-y-3">
          <button
            onClick={handleTelegram}
            className="w-full btn btn-primary py-3 text-base justify-center"
          >
            <Send className="w-4 h-4 mr-2" /> Написать в Telegram
          </button>
          <a
            href={`tel:${contacts.phone}`}
            className="w-full btn border border-green-200 text-green-700 hover:bg-green-50 py-3 text-base justify-center"
          >
            <Phone className="w-4 h-4 mr-2" /> {contacts.phone}
          </a>
          <button
            onClick={handleEmail}
            className="w-full btn border border-slate-200 text-slate-600 hover:bg-slate-50 py-2.5 text-sm justify-center"
          >
            Написать на email
          </button>
        </div>

        <p className="text-xs text-slate-400 text-center mt-4">
          Работаем ежедневно, без выходных
        </p>
      </div>
    </div>
  )
}
