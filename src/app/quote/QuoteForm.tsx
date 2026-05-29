'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { quoteFormSchema, generateTelegramMessage, generateMailBody, type QuoteFormValues } from '@/lib/quote-formatters'
import { Mail, Send } from 'lucide-react'
import { contacts, quoteForm, siteConfig } from '@/content/site'
import EmailModal from '@/components/EmailModal'



function QuoteFormInner() {
  const searchParams = useSearchParams()

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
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



  const onTelegramSubmit = (data: QuoteFormValues) => {
    const telegramUrl = `${siteConfig.Telegram}?text=${generateTelegramMessage(data)}`
    window.open(telegramUrl, '_blank', 'noopener,noreferrer')
  }

  // Логика для Email модального окна
  const [showEmailModal, setShowEmailModal] = useState(false)
  const [emailBody, setEmailBody] = useState('')

  


  const onEmailSubmit = (data: QuoteFormValues) => {
    setEmailBody(generateMailBody(data))
    setShowEmailModal(true)
  }



  return (
    <div className="glass-card p-8">
      <h2 className="text-2xl font-bold text-white mb-2">{quoteForm.title}</h2>
      <p className="text-slate-400 text-sm mb-6">Заполните форму — ответим в течение часа в рабочее время.</p>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Имя *</label>
            <input {...register('name')} placeholder="Иван" className="w-full px-4 py-3 rounded-xl border border-white/10 focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-500/20 text-sm bg-white/5" />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Телефон *</label>
            <input {...register('phone')} type="tel" placeholder="+375 29..." className="w-full px-4 py-3 rounded-xl border border-white/10 focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-500/20 text-sm bg-white/5" />
            {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">Услуга</label>
          <input {...register('service')} placeholder="Контракт, генеральная..." className="w-full px-4 py-3 rounded-xl border border-white/10 focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-500/20 text-sm bg-white/5" />
        </div>
        <div className="grid grid-cols-2 gap-3">
           <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Тип объекта</label>
            <input {...register('objectType')} placeholder="Офис, склад..." className="w-full px-4 py-3 rounded-xl border border-white/10 focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-500/20 text-sm bg-white/5" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Площадь (м²)</label>
            <input {...register('area')} placeholder="500" className="w-full px-4 py-3 rounded-xl border border-white/10 focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-500/20 text-sm bg-white/5" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">Комментарий</label>
          <textarea {...register('comment')} rows={4} placeholder="Сформировано калькулятором..." className="w-full px-4 py-3 rounded-xl border border-white/10 focus:outline-none focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-500/20 text-sm bg-white/5 resize-none" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <button type="button" onClick={handleSubmit(onTelegramSubmit)} disabled={!isValid} className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-gold-500 text-white py-3.5 px-6 rounded-xl font-semibold hover:shadow-lg hover:shadow-emerald-500/25 hover:scale-[1.02] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100">
            <Send className="w-5 h-5" />
            Узнать цену в Telegram
          </button>
          <button type="button" onClick={handleSubmit(onEmailSubmit)} disabled={!isValid} className="inline-flex items-center justify-center gap-2 bg-emerald-500 text-white py-3.5 px-6 rounded-xl font-semibold hover:bg-emerald-600 hover:shadow-lg hover:shadow-emerald-500/25 hover:scale-[1.02] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100">
            <Mail className="w-5 h-5" />
            Отправить на email
          </button>
        </div>
        <p className="text-xs text-slate-400 text-center">Нажимая кнопку, вы соглашаетесь с <Link href="/privacy" className="underline hover:text-emerald-400 transition-colors">политикой конфиденциальности</Link></p>
      </div>

      <EmailModal
        isOpen={showEmailModal}
        onClose={() => setShowEmailModal(false)}
        emailBody={emailBody}
        emailAddress={contacts.email}
        emailSubject={quoteForm.emailSubject}
      />
    </div>
  )
}

export default function QuoteForm() {
  return (
    <Suspense fallback={<div className="glass-card p-8 animate-pulse h-[500px]" />}>
      <QuoteFormInner />
    </Suspense>
  )
}
