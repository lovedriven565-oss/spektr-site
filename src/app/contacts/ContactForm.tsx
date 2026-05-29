'use client'

import { useState } from 'react'
import { Send, Mail, Check, ChevronDown, Building, Sparkles, Hammer, Palette, Layers, Sofa, ClipboardList } from 'lucide-react'
import { contacts, siteConfig, services } from '@/content/site'

const serviceOptions = [
  { id: '', label: 'Выберите услугу', icon: ClipboardList },
  ...services.map(s => ({ id: s.id, label: s.title, icon: s.icon })),
  { id: 'other', label: 'Другое / Нужна консультация', icon: ClipboardList },
]

function getIcon(name: string) {
  switch (name) {
    case 'Building': return Building
    case 'Sparkles': return Sparkles
    case 'Hammer': return Hammer
    case 'WindowsLogo': return Palette
    case 'FloorPlan': return Layers
    case 'Sofa': return Sofa
    default: return ClipboardList
  }
}

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    objectType: '',
    area: '',
    service: '',
    comment: '',
  })
  const [showModal, setShowModal] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    if (name === 'area') {
      setFormData(prev => ({ ...prev, [name]: value.replace(/[^0-9]/g, '') }))
      return
    }
    if (name === 'phone') {
      setFormData(prev => ({ ...prev, [name]: value.replace(/[^0-9+\s-()]/g, '') }))
      return
    }
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const isFormValid = formData.name.trim() !== '' && formData.phone.trim().length >= 7

  const generateMessage = () => {
    const serviceLabel = serviceOptions.find(s => s.id === formData.service)?.label || 'Не выбрано'
    return `📋 Новая заявка с сайта (Контакты):

👤 Имя: ${formData.name || 'Не указано'}
📞 Телефон: ${formData.phone || 'Не указано'}
📧 Email: ${formData.email || 'Не указано'}
🏢 Тип объекта: ${formData.objectType || 'Не указано'}
📐 Площадь: ${formData.area || 'Не указано'} м²
🧹 Услуга: ${serviceLabel}
💬 Комментарий: ${formData.comment || 'Нет'}

Отправлено со страницы: spectrclean.by/contacts`
  }

  const generateMailBody = () => {
    return `Добрый день!

Прошу рассчитать стоимость клининговых услуг:

👤 Имя: ${formData.name || 'Не указано'}
📞 Телефон: ${formData.phone || 'Не указано'}
📧 Email: ${formData.email || 'Не указано'}
🏢 Тип объекта: ${formData.objectType || 'Не указано'}
📐 Площадь: ${formData.area || 'Не указано'} м²
🧹 Услуга: ${serviceOptions.find(s => s.id === formData.service)?.label || 'Не выбрано'}
💬 Комментарий: ${formData.comment || 'Нет'}

Отправлено со страницы: spectrclean.by/contacts`
  }

  const handleTelegramClick = () => {
    const url = `${siteConfig.Telegram}?text=${encodeURIComponent(generateMessage())}`
    const a = document.createElement('a')
    a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'
    document.body.appendChild(a); a.click(); document.body.removeChild(a)
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generateMailBody())
      setCopied(true); setTimeout(() => setCopied(false), 2000)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = generateMailBody()
      document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta)
      setCopied(true); setTimeout(() => setCopied(false), 2000)
    }
  }

  const openMailClient = () => {
    const url = `mailto:${contacts.email}?subject=${encodeURIComponent('Заявка с сайта - Спектр Клининг')}&body=${encodeURIComponent(generateMailBody())}`
    const a = document.createElement('a')
    a.href = url; a.target = '_blank'
    document.body.appendChild(a); a.click(); document.body.removeChild(a)
  }

  return (
    <div className="glass-card p-6 md:p-8">
      <h2 className="text-2xl font-bold text-white mb-1">Быстрая заявка</h2>
      <p className="text-slate-400 text-sm mb-6">Заполните форму — перезвоним в течение 15 минут в рабочее время.</p>

      <div className="space-y-4">
        {/* Услуга — ключевое поле */}
        <div className="relative">
          <label className="block text-sm font-medium text-slate-300 mb-1.5">Интересующая услуга <span className="text-red-400">*</span></label>
          <div className="relative">
            <select
              name="service"
              value={formData.service}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-500/20 text-sm appearance-none cursor-pointer"
            >
              {serviceOptions.map(s => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Имя <span className="text-red-400">*</span></label>
            <input
              type="text" name="name" value={formData.name} onChange={handleInputChange}
              placeholder="Иван"
              className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-500/20 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Телефон <span className="text-red-400">*</span></label>
            <input
              type="tel" name="phone" value={formData.phone} onChange={handleInputChange}
              placeholder="+375 29 186-98-88"
              className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-500/20 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">Email</label>
          <input
            type="email" name="email" value={formData.email} onChange={handleInputChange}
            placeholder="info@company.by"
            className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-500/20 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Тип объекта</label>
            <input
              type="text" name="objectType" value={formData.objectType} onChange={handleInputChange}
              placeholder="Офис, склад, квартира..."
              className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-500/20 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Площадь (м²)</label>
            <input
              type="text" name="area" value={formData.area} onChange={handleInputChange}
              placeholder="Например: 500"
              className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-500/20 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">Комментарий</label>
          <textarea
            name="comment" rows={3} value={formData.comment} onChange={handleInputChange}
            placeholder="Адрес, пожелания к срокам, доп. требования..."
            className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-500/20 text-sm resize-none"
          />
        </div>

        {/* Кнопки отправки */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <button
            onClick={() => { if (isFormValid) handleTelegramClick() }}
            disabled={!isFormValid}
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-gold-500 text-white py-3.5 px-6 rounded-xl font-semibold hover:shadow-lg hover:shadow-emerald-500/25 hover:scale-[1.02] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            <Send className="w-5 h-5" />
            Отправить в Telegram
          </button>
          <button
            onClick={() => { if (isFormValid) setShowModal(true) }}
            disabled={!isFormValid}
            className="inline-flex items-center justify-center gap-2 bg-emerald-500 text-white py-3.5 px-6 rounded-xl font-semibold hover:bg-emerald-600 hover:shadow-lg hover:shadow-emerald-500/25 hover:scale-[1.02] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            <Mail className="w-5 h-5" />
            Отправить на email
          </button>
        </div>

        <p className="text-xs text-slate-400 text-center">
          Нажимая кнопку, вы соглашаетесь с <a href="/privacy" className="underline hover:text-emerald-400 transition-colors">политикой конфиденциальности</a>
        </p>
      </div>

      {/* Email Modal */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[200] p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-navy-900 rounded-2xl p-6 max-w-lg w-full shadow-2xl border border-white/10"
            onClick={e => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold text-white mb-1">Отправить заявку на email</h3>
            <p className="text-sm text-slate-400 mb-4">{contacts.email}</p>

            <div className="bg-white/5 rounded-xl p-4 mb-4 max-h-60 overflow-y-auto border border-white/10">
              <p className="text-sm text-slate-300 whitespace-pre-wrap font-mono leading-relaxed">{generateMailBody()}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={copyToClipboard}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-500 text-white py-3 px-4 rounded-xl font-medium hover:bg-emerald-600 transition-colors"
              >
                {copied ? <><Check className="w-4 h-4" /> Скопировано!</> : 'Скопировать текст'}
              </button>
              <button
                onClick={openMailClient}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-white/5 text-slate-300 border border-white/10 py-3 px-4 rounded-xl font-medium hover:bg-white/10 transition-colors"
              >
                Открыть почту
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-white/5 text-slate-400 py-3 px-4 rounded-xl font-medium hover:bg-white/10 transition-colors"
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
