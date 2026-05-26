'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Mail, Send } from 'lucide-react'
import { contacts, quoteForm, siteConfig } from '@/content/site'

// Схема валидации с использованием Zod
const formSchema = z.object({
  name: z.string().min(2, { message: 'Имя должно быть не менее 2 символов' }),
  phone: z.string().min(9, { message: 'Введите корректный номер телефона' }),
  objectType: z.string().optional(),
  area: z.string().optional(),
  service: z.string().optional(),
  location: z.string().optional(),
  comment: z.string().optional(),
})

type FormValues = z.infer<typeof formSchema>

function QuoteFormInner() {
  const searchParams = useSearchParams()

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    mode: 'onChange',
  })

  useEffect(() => {
    const service = searchParams.get('service') || ''
    const area = searchParams.get('area') || ''
    const type = searchParams.get('type') || ''
    const price = searchParams.get('price') || ''
    const location = searchParams.get('location') || ''

    let comment = ''
    if (price) {
      comment = `Расчёт из калькулятора:\nУслуга: ${service}\nТип объекта: ${type}\nПлощадь: ${area} м²\nГород: ${location}\n\nОриентировочная цена: ${price} BYN`
    }

    reset({
      service,
      area,
      objectType: type,
      location,
      comment,
      name: '',
      phone: '',
    })
  }, [searchParams, reset])

  const generateTelegramMessage = (data: FormValues) => {
    return encodeURIComponent(`📋 Новый запрос на расчёт стоимости:\n\n👤 Имя: ${data.name}\n📞 Телефон: ${data.phone}\n🏢 Тип объекта: ${data.objectType || 'Не указано'}\n🌍 Город: ${data.location || 'Не указан'}\n📐 Площадь: ${data.area || 'Не указано'} м²\n🧹 Услуга: ${data.service || 'Не указано'}\n💬 Комментарий: ${data.comment || 'Нет'}\n\nОтправлено со страницы: spectrclean.by/quote`)
  }

  const onTelegramSubmit = (data: FormValues) => {
    const telegramUrl = `${siteConfig.Telegram}?text=${generateTelegramMessage(data)}`
    window.open(telegramUrl, '_blank', 'noopener,noreferrer')
  }

  // Логика для Email модального окна
  const [showEmailModal, setShowEmailModal] = useState(false)
  const [emailBody, setEmailBody] = useState('')
  const [copied, setCopied] = useState(false)
  
  const generateMailBody = (data: FormValues) => {
    return `Прошу рассчитать стоимость клининговых услуг:\n\n👤 Имя: ${data.name}\n📞 Телефон: ${data.phone}\n🏢 Тип объекта: ${data.objectType || 'Не указано'}\n🌍 Город: ${data.location || 'Не указан'}\n📐 Площадь: ${data.area || 'Не указано'} м²\n🧹 Услуга: ${data.service || 'Не указано'}\n💬 Комментарий: ${data.comment || 'Нет'}`
  }

  const onEmailSubmit = (data: FormValues) => {
    setEmailBody(generateMailBody(data))
    setShowEmailModal(true)
  }

  const copyToClipboard = async () => {
      await navigator.clipboard.writeText(emailBody)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
  }

  const openMailClient = () => {
    const mailUrl = `mailto:${contacts.email}?subject=${encodeURIComponent(quoteForm.emailSubject)}&body=${encodeURIComponent(emailBody)}`
    window.open(mailUrl, '_blank')
  }

  return (
    <div className="bg-slate-50/50 rounded-3xl p-8 border border-slate-200/60">
      <h2 className="text-2xl font-bold text-slate-900 mb-2">{quoteForm.title}</h2>
      <p className="text-slate-500 text-sm mb-6">Заполните форму — ответим в течение часа в рабочее время.</p>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Имя *</label>
            <input {...register('name')} placeholder="Иван" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm bg-white" />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Телефон *</label>
            <input {...register('phone')} type="tel" placeholder="+375 29..." className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm bg-white" />
            {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Услуга</label>
          <input {...register('service')} placeholder="Контракт, генеральная..." className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm bg-white" />
        </div>
        <div className="grid grid-cols-2 gap-3">
           <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Тип объекта</label>
            <input {...register('objectType')} placeholder="Офис, склад..." className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm bg-white" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Площадь (м²)</label>
            <input {...register('area')} placeholder="500" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm bg-white" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Комментарий</label>
          <textarea {...register('comment')} rows={4} placeholder="Сформировано калькулятором..." className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 text-sm bg-white resize-none" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <button type="button" onClick={handleSubmit(onTelegramSubmit)} disabled={!isValid} className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-3.5 px-6 rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/25 hover:scale-[1.02] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100">
            <Send className="w-5 h-5" />
            Узнать цену в Telegram
          </button>
          <button type="button" onClick={handleSubmit(onEmailSubmit)} disabled={!isValid} className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white py-3.5 px-6 rounded-xl font-semibold hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/25 hover:scale-[1.02] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100">
            <Mail className="w-5 h-5" />
            Отправить на email
          </button>
        </div>
        <p className="text-xs text-slate-400 text-center">Нажимая кнопку, вы соглашаетесь с <Link href="/privacy" className="underline hover:text-indigo-600 transition-colors">политикой конфиденциальности</Link></p>
      </div>

      {showEmailModal && (
         <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[200] p-4" onClick={() => setShowEmailModal(false)}>
           <div className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-2xl" onClick={e => e.stopPropagation()}>
             <h3 className="text-lg font-bold text-slate-900 mb-1">Отправить заявку на email</h3>
             <p className="text-sm text-slate-500 mb-4">{contacts.email}</p>
             <div className="bg-slate-50 rounded-xl p-4 mb-4 max-h-60 overflow-y-auto border border-slate-200">
               <p className="text-sm text-slate-700 whitespace-pre-wrap font-mono leading-relaxed">{emailBody}</p>
             </div>
             <div className="flex flex-col sm:flex-row gap-3">
               <button onClick={copyToClipboard} className="flex-1 inline-flex items-center justify-center gap-2 bg-indigo-600 text-white py-3 px-4 rounded-xl font-medium hover:bg-indigo-700 transition-colors">
                 {copied ? 'Скопировано!' : 'Скопировать текст'}
               </button>
               <button onClick={openMailClient} className="flex-1 inline-flex items-center justify-center gap-2 bg-white text-slate-700 border border-slate-200 py-3 px-4 rounded-xl font-medium hover:bg-slate-50 transition-colors">
                 Открыть почту
               </button>
                <button onClick={() => setShowEmailModal(false)} className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-slate-100 text-slate-600 py-3 px-4 rounded-xl font-medium hover:bg-slate-200 transition-colors">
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
