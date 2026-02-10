'use client'

import { useState } from 'react'
import { X, Phone, Send } from 'lucide-react'
import { contacts } from '@/content/site'

interface CallbackModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function CallbackModal({ isOpen, onClose }: CallbackModalProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [submitted, setSubmitted] = useState(false)

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent('Обратный звонок — SPEKTR')
    const body = encodeURIComponent(`Заявка на обратный звонок\n\nИмя: ${name}\nТелефон: ${phone}\n\nПерезвоните в ближайшее время.`)
    window.location.href = `mailto:${contacts.email}?subject=${subject}&body=${body}`
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setName('')
      setPhone('')
      onClose()
    }, 2500)
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 animate-fade-up">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition"
          aria-label="Закрыть"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Заявка отправлена!</h3>
            <p className="text-slate-500">Мы перезвоним вам в ближайшее время</p>
          </div>
        ) : (
          <>
            <div className="text-center mb-6">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-600 to-cyan-500 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-500/25">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800">Перезвоним за 30 секунд</h3>
              <p className="text-sm text-slate-500 mt-1">Оставьте номер — менеджер свяжется с вами</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Ваше имя"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition text-slate-800 placeholder:text-slate-400"
                />
              </div>
              <div>
                <input
                  type="tel"
                  placeholder="+375 (__) ___-__-__"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition text-slate-800 placeholder:text-slate-400"
                />
              </div>
              <button
                type="submit"
                className="w-full btn btn-primary py-3 text-base"
              >
                <Send className="w-4 h-4 mr-2" /> Жду звонка
              </button>
            </form>

            <p className="text-xs text-slate-400 text-center mt-4">
              Нажимая кнопку, вы соглашаетесь на обработку{' '}
              <a href="/privacy" target="_blank" rel="noopener noreferrer" className="text-indigo-500 hover:underline">
                персональных данных
              </a>
            </p>
          </>
        )}
      </div>
    </div>
  )
}
