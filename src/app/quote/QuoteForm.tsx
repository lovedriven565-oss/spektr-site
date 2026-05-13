'use client'

import { useState, useEffect, Suspense } from 'react'
import { Mail, Send } from 'lucide-react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { contacts, quoteForm, siteConfig } from '@/content/site'

function QuoteFormInner() {
  const searchParams = useSearchParams()
  const initialService = searchParams.get('service') || ''

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    objectType: '',
    area: '',
    service: initialService,
    comment: ''
  })

  // Update service if query param changes
  useEffect(() => {
    if (initialService) {
      setFormData(prev => ({ ...prev, service: initialService }))
    }
  }, [initialService])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    
    // Валидация для поля площади (только числа)
    if (name === 'area') {
      const numericValue = value.replace(/[^0-9]/g, '')
      setFormData(prev => ({ ...prev, [name]: numericValue }))
      return
    }

    // Ограничение для телефона (цифры и некоторые символы)
    if (name === 'phone') {
      const phoneValue = value.replace(/[^0-9+\s-()]/g, '')
      setFormData(prev => ({ ...prev, [name]: phoneValue }))
      return
    }

    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const isFormValid = formData.name.trim() !== '' && formData.phone.trim().length >= 7

  const generateTelegramMessage = () => {
    const message = `📋 Новый запрос на расчёт стоимости:

👤 Имя: ${formData.name || 'Не указано'}
📞 Телефон: ${formData.phone || 'Не указано'}
🏢 Тип объекта: ${formData.objectType || 'Не указано'}
📐 Площадь: ${formData.area || 'Не указано'} м²
🧹 Услуга: ${formData.service || 'Не указано'}
💬 Комментарий: ${formData.comment || 'Нет'}

Отправлено со страницы: spectrclean.by/quote`
    return encodeURIComponent(message)
  }

  const generateMailBody = () => {
    return `Добрый день!

Прошу рассчитать стоимость клининговых услуг:

👤 Имя: ${formData.name || 'Не указано'}
📞 Телефон: ${formData.phone || 'Не указано'}
🏢 Тип объекта: ${formData.objectType || 'Не указано'}
📐 Площадь: ${formData.area || 'Не указано'} м²
🧹 Услуга: ${formData.service || 'Не указано'}
💬 Комментарий: ${formData.comment || 'Нет'}

Отправлено со страницы: spectrclean.by/quote`
  }

  const handleTelegramClick = () => {
    const telegramUrl = `${siteConfig.Telegram}?text=${generateTelegramMessage()}`
    const a = document.createElement('a')
    a.href = telegramUrl
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  const [showEmailModal, setShowEmailModal] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleEmailClick = () => {
    setShowEmailModal(true)
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generateMailBody())
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback для старых браузеров
      const textarea = document.createElement('textarea')
      textarea.value = generateMailBody()
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const openMailClient = () => {
    const mailUrl = `mailto:${contacts.email}?subject=${encodeURIComponent(quoteForm.emailSubject)}&body=${encodeURIComponent(generateMailBody())}`
    const a = document.createElement('a')
    a.href = mailUrl
    a.target = '_blank'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  return (
    <div className="bg-slate-50/50 rounded-3xl p-8 border border-slate-200/60">
      <h2 className="text-2xl font-bold text-slate-900 mb-2">{quoteForm.title}</h2>
      <p className="text-slate-500 text-sm mb-6">Заполните форму — ответим в течение часа в рабочее время.</p>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Имя</label>
            <input 
              type="text" 
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Иван" 
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm bg-white" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Телефон</label>
            <input 
              type="tel" 
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="+375 29..." 
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm bg-white" 
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Тип объекта</label>
          <input 
            type="text" 
            name="objectType"
            value={formData.objectType}
            onChange={handleInputChange}
            placeholder="Офис, склад, квартира..." 
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm bg-white" 
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Площадь (м²)</label>
            <input 
              type="text" 
              name="area"
              value={formData.area}
              onChange={handleInputChange}
              placeholder="500" 
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm bg-white" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Услуга</label>
            <input 
              type="text" 
              name="service"
              value={formData.service}
              onChange={handleInputChange}
              placeholder="Контракт, генеральная..." 
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm bg-white" 
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Комментарий</label>
          <textarea 
            rows={3} 
            name="comment"
            value={formData.comment}
            onChange={handleInputChange}
            placeholder="Адрес, пожелания к срокам, доп. требования..." 
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm bg-white resize-none" 
          />
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <button 
            onClick={handleTelegramClick}
            disabled={!isFormValid}
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-3.5 px-6 rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/25 hover:scale-[1.02] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            <Send className="w-5 h-5" />
            Узнать цену в Telegram
          </button>
          <button 
            onClick={handleEmailClick}
            disabled={!isFormValid}
            className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white py-3.5 px-6 rounded-xl font-semibold hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/25 hover:scale-[1.02] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            <Mail className="w-5 h-5" />
            Отправить на email
          </button>
        </div>
        
        <p className="text-xs text-slate-400 text-center">Нажимая кнопку, вы соглашаетесь с <Link href="/privacy" className="underline hover:text-indigo-600 transition-colors">политикой конфиденциальности</Link></p>
      </div>

      {showEmailModal && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[200] p-4"
          onClick={() => setShowEmailModal(false)}
        >
          <div 
            className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold text-slate-900 mb-1">Отправить заявку на email</h3>
            <p className="text-sm text-slate-500 mb-4">{contacts.email}</p>
            
            <div className="bg-slate-50 rounded-xl p-4 mb-4 max-h-60 overflow-y-auto border border-slate-200">
              <p className="text-sm text-slate-700 whitespace-pre-wrap font-mono leading-relaxed">{generateMailBody()}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button 
                onClick={copyToClipboard}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-indigo-600 text-white py-3 px-4 rounded-xl font-medium hover:bg-indigo-700 transition-colors"
              >
                {copied ? 'Скопировано!' : 'Скопировать текст'}
              </button>
              <button 
                onClick={openMailClient}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-white text-slate-700 border border-slate-200 py-3 px-4 rounded-xl font-medium hover:bg-slate-50 transition-colors"
              >
                Открыть почту
              </button>
              <button 
                onClick={() => setShowEmailModal(false)}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-slate-100 text-slate-600 py-3 px-4 rounded-xl font-medium hover:bg-slate-200 transition-colors"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function QuoteForm() {
  return (
    <Suspense fallback={<div className="bg-slate-50/50 rounded-3xl p-8 border border-slate-200/60 animate-pulse h-[500px]" />}>
      <QuoteFormInner />
    </Suspense>
  )
}
