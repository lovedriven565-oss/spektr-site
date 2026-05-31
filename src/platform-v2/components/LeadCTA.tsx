'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Send, Phone, Clock, ShieldCheck, FileCheck, CheckCircle, Loader2 } from 'lucide-react'
import { generateTelegramMessage } from '@/lib/quote-formatters'
import { contact, telegramBotUrl } from '../data/home'

const segments = [
  { id: 'business', label: 'Для бизнеса' },
  { id: 'home', label: 'Для дома' },
]

const trust = [
  { icon: Clock, text: 'Перезвоним за 15 минут' },
  { icon: ShieldCheck, text: 'Бесплатный выезд и оценка' },
  { icon: FileCheck, text: 'Фиксируем цену в договоре' },
]

type Status = 'idle' | 'loading' | 'success' | 'error'

export default function LeadCTA() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [segment, setSegment] = useState('business')
  const [status, setStatus] = useState<Status>('idle')

  const valid = name.trim().length >= 2 && phone.replace(/\D/g, '').length >= 9
  const tel = `tel:${contact.phone.replace(/[^+\d]/g, '')}`

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!valid || status === 'loading') return

    setStatus('loading')
    const objectType = segments.find((s) => s.id === segment)?.label ?? ''

    // Open Telegram immediately (non-blocking duplicate)
    const text = generateTelegramMessage({
      name,
      phone,
      objectType,
      comment: 'Заявка с главной (Vision 2026)',
    })
    window.open(`${telegramBotUrl}?text=${text}`, '_blank', 'noopener,noreferrer')

    // Send duplicate notification to manager via Telegram Bot API + GAS email
    try {
      await fetch('/api/v2-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, segment: objectType }),
      })
    } catch {
      // Silent fail — Telegram direct link is already open
    }

    setStatus('success')
  }

  return (
    <section className="v2-lead v2-section" id="cta">
      <div className="v2-container">
        <div className="v2-lead__inner">
          <div className="v2-lead__intro">
            <p className="v2-eyebrow v2-lead__eyebrow">Расчёт за 15 минут</p>
            <h2 className="v2-h2 v2-lead__title">
              Оставьте номер — посчитаем стоимость и забронируем дату
            </h2>
            <ul className="v2-lead__trust">
              {trust.map((t) => (
                <li key={t.text}>
                  <t.icon size={18} strokeWidth={2} />
                  {t.text}
                </li>
              ))}
            </ul>
          </div>

          {status === 'success' ? (
            <div className="v2-lead__success">
              <CheckCircle size={44} strokeWidth={1.5} />
              <p className="v2-lead__success-title">Заявка принята!</p>
              <p className="v2-lead__success-sub">
                Заявка отправлена менеджеру в Telegram, а мессенджер открылся автоматически.
                Перезвоним в течение 15 минут.
              </p>
              <button
                className="v2-lead__success-reset"
                onClick={() => { setName(''); setPhone(''); setStatus('idle') }}
              >
                Отправить ещё одну заявку
              </button>
            </div>
          ) : (
            <form className="v2-lead__form" onSubmit={onSubmit}>
              <div className="v2-lead__seg">
                {segments.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className="v2-lead__segbtn"
                    data-active={segment === s.id}
                    onClick={() => setSegment(s.id)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <label className="v2-lead__field">
                <span>Ваше имя</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Иван"
                  autoComplete="name"
                />
              </label>

              <label className="v2-lead__field">
                <span>Телефон</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+375 29 ..."
                  autoComplete="tel"
                />
              </label>

              <button type="submit" className="v2-lead__submit" disabled={!valid || status === 'loading'}>
                {status === 'loading' ? (
                  <><Loader2 size={18} className="v2-lead__spinner" />Отправляем…</>
                ) : (
                  <><Send size={18} />Отправить заявку</>
                )}
              </button>

              <a href={tel} className="v2-lead__call">
                <Phone size={16} />
                {contact.phone}
              </a>

              <p className="v2-lead__legal">
                Нажимая кнопку, вы соглашаетесь с{' '}
                <Link href="/privacy">политикой конфиденциальности</Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
