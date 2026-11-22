'use client'

import '../styles/LeadCTA.css'
import { useState, useRef } from 'react'
import Link from 'next/link'
import { Send, Phone, Clock, ShieldCheck, FileCheck, CheckCircle, Loader2, AlertTriangle, Check, Star } from 'lucide-react'
import { generateTelegramMessage } from '@/lib/quote-formatters'
import { contact, telegramBotUrl } from '../data/home'
import { getUtm, utmSummary } from '@/lib/utm'
import { getGlobalReviewStats } from '@/content/reviews'
import { serviceLandings } from '@/content/serviceLandings'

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

interface ApiDetails {
  telegram?: string
  email?: string
}

interface LeadCTAProps {
  source?: string
  defaultSegment?: string
  prefillService?: string
  prefillPromo?: string
}

const deviceClass = () => (typeof window !== 'undefined' && window.innerWidth < 768 ? 'mobile' : 'desktop')

const formatPhone = (value: string) => {
  let d = value.replace(/\D/g, '')
  if (d.startsWith('375')) d = d.slice(3)
  else if (d.startsWith('80')) d = d.slice(2)
  d = d.slice(0, 9)
  if (!d) return ''
  let out = `+375 (${d.slice(0, 2)}`
  if (d.length >= 2) out += `) ${d.slice(2, 5)}`
  if (d.length >= 5) out += `-${d.slice(5, 7)}`
  if (d.length >= 7) out += `-${d.slice(7, 9)}`
  return out
}

export default function LeadCTA({ source, defaultSegment, prefillService, prefillPromo }: LeadCTAProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState(prefillService ?? '')
  const [promoCode, setPromoCode] = useState(prefillPromo ?? '')
  const [segment, setSegment] = useState(
    defaultSegment === 'home' ? 'home' : 'business'
  )
  const [status, setStatus] = useState<Status>('idle')
  const [apiDetails, setApiDetails] = useState<ApiDetails | null>(null)
  const [apiChannels, setApiChannels] = useState<{ telegram?: boolean; email?: boolean }>({})
  const [nameTouched, setNameTouched] = useState(false)
  const [phoneTouched, setPhoneTouched] = useState(false)
  const [formStarted, setFormStarted] = useState(false)
  const [website, setWebsite] = useState('') // honeypot — invisible to humans
  const formStartedAt = useRef(0)
  const stats = getGlobalReviewStats()

  const nameValid = name.trim().length >= 2
  const phoneValid = phone.replace(/\D/g, '').length >= 12
  const valid = nameValid && phoneValid
  const tel = `tel:${contact.phone.replace(/[^+\d]/g, '')}`

  const trackFormStart = () => {
    if (formStarted) return
    setFormStarted(true)
    formStartedAt.current = Date.now()
    if (typeof window !== 'undefined' && (window as any).gtag) {
      ;(window as any).gtag('event', 'lead_form_start', { source: source ?? window.location.pathname, segment_id: segment, device: deviceClass() })
    }
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!valid || status === 'loading') return

    setStatus('loading')
    setApiDetails(null)
    setApiChannels({})
    const objectType = segments.find((s) => s.id === segment)?.label ?? ''
    const baseSource = source ?? (typeof window !== 'undefined' ? window.location.pathname : 'spectrclean.by')
    const chosenService = service || prefillService
    const pageSource = chosenService ? `${baseSource} — услуга: ${chosenService}` : baseSource

    try {
      const res = await fetch('/api/v2-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          segment: objectType,
          service: chosenService || undefined,
          source: pageSource,
          promoCode,
          website,
          elapsedSec: formStartedAt.current ? Math.round((Date.now() - formStartedAt.current) / 1000) : 0,
          utm: getUtm(),
        }),
      })

      const data = await res.json().catch(() => ({ ok: false, error: 'Invalid response' }))

      if (data.details) {
        setApiDetails(data.details)
      }
      if (data.channels) {
        setApiChannels(data.channels)
      }

      if (!res.ok || !data.ok) {
        throw new Error(data.error ?? `API ${res.status}`)
      }

      if (typeof window !== 'undefined' && (window as any).gtag) {
        ;(window as any).gtag('event', 'conversion', {
          send_to: 'AW-18247472491/7JAMCLW9nsMcEOuqif1D',
          value: 1.0,
          currency: 'USD',
        })
        ;(window as any).gtag('event', 'lead_form_submit_success', { source: pageSource, segment: objectType, segment_id: segment, device: deviceClass() })
      }

      setStatus('success')
    } catch {
      setStatus('error')
      if (typeof window !== 'undefined' && (window as any).gtag) {
        ;(window as any).gtag('event', 'lead_form_submit_error', { source: pageSource, segment: objectType, segment_id: segment, device: deviceClass() })
      }
    }
  }

  const openTelegram = () => {
    const objectType = segments.find((s) => s.id === segment)?.label ?? ''
    const baseSource = source ?? (typeof window !== 'undefined' ? window.location.pathname : 'spectrclean.by')
    const comment = [
      `Заявка с ${baseSource}`,
      promoCode ? `Промокод: ${promoCode}` : '',
    ].filter(Boolean).join(' · ')
    const text = generateTelegramMessage({
      name,
      phone,
      objectType,
      service: service || prefillService,
      comment,
    })
    if (typeof window !== 'undefined' && (window as any).gtag) {
      ;(window as any).gtag('event', 'lead_form_telegram_fallback', { source: baseSource })
    }
    window.open(`${telegramBotUrl}?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="v2-lead v2-section" id="cta">
      <div className="v2-container">
        <div className="v2-lead__inner">
          <div className="v2-lead__intro">
            <p className="v2-eyebrow v2-lead__eyebrow">Расчёт за 15 минут</p>
            {prefillService && (
              <p className="v2-lead__prefill">
                Выбрана услуга: <strong>{prefillService}</strong>
              </p>
            )}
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
            <p className="v2-lead__rating">
              <Star size={15} fill="currentColor" strokeWidth={0} />
              <strong>{stats.ratingValue}</strong> из 5 — {stats.reviewCount} отзывов от клиентов в Минске
            </p>
            <a href={telegramBotUrl} className="v2-lead__consult" target="_blank" rel="noopener noreferrer">
              <span className="v2-lead__consult-dot" />
              Онлайн-консультант — ответим за пару минут
            </a>
          </div>

          {status === 'success' ? (
            <div className="v2-lead__success">
              <CheckCircle size={44} strokeWidth={1.5} />
              <p className="v2-lead__success-title">Заявка принята!</p>
              <p className="v2-lead__success-sub">
                Мы получили вашу заявку. Перезвоним в течение 15 минут.
                {apiChannels.telegram === false && ' Уведомление в Telegram не удалось отправить — это не критично.'}
                {apiChannels.email === false && ' Email-уведомление не удалось отправить — перезвоним в любом случае.'}
              </p>
              <button
                className="v2-lead__submit"
                onClick={openTelegram}
                style={{ marginBottom: 12 }}
              >
                <Send size={18} />
                Открыть Telegram
              </button>
              <a href={tel} className="v2-lead__call" style={{ marginBottom: 16 }}>
                <Phone size={16} />
                {contact.phone}
              </a>
              <button
                className="v2-lead__success-reset"
                onClick={() => { setName(''); setPhone(''); setService(prefillService ?? ''); setStatus('idle'); setApiDetails(null); setApiChannels({}); setNameTouched(false); setPhoneTouched(false) }}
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
                    aria-pressed={segment === s.id}
                    onClick={() => setSegment(s.id)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <label className="v2-lead__field" data-valid={nameTouched ? nameValid : undefined} data-error={nameTouched && !nameValid}>
                <span>
                  Ваше имя
                  {nameTouched && nameValid && <span className="v2-lead__field-ok" aria-hidden="true"><Check size={13} strokeWidth={3} /></span>}
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onFocus={trackFormStart}
                  onBlur={() => setNameTouched(true)}
                  placeholder="Иван"
                  autoComplete="name"
                />
              </label>

              <label className="v2-lead__field" data-valid={phoneTouched ? phoneValid : undefined} data-error={phoneTouched && !phoneValid}>
                <span>
                  Телефон
                  {phoneTouched && phoneValid && <span className="v2-lead__field-ok" aria-hidden="true"><Check size={13} strokeWidth={3} /></span>}
                </span>
                <input
                  type="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(formatPhone(e.target.value))}
                  onFocus={() => {
                    trackFormStart()
                    if (!phone.trim()) setPhone('+375 (')
                  }}
                  onBlur={() => {
                    if (phone.replace(/\D/g, '').length <= 3) {
                      setPhone('')
                    } else {
                      setPhoneTouched(true)
                    }
                  }}
                  placeholder="+375 (29) ..."
                  autoComplete="tel"
                />
              </label>

              <label className="v2-lead__field">
                <span>Какая услуга? <em style={{ fontStyle: 'normal', color: 'var(--v2-faint)', fontWeight: 400 }}>(необязательно)</em></span>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  onFocus={trackFormStart}
                  className="v2-lead__select"
                >
                  <option value="">Нужна консультация</option>
                  {serviceLandings.map((s) => (
                    <option key={s.slug} value={s.title}>{s.title}</option>
                  ))}
                  {prefillService && !serviceLandings.some((s) => s.title === prefillService) && (
                    <option value={prefillService}>{prefillService}</option>
                  )}
                </select>
              </label>

              {prefillPromo !== undefined && (
                <label className="v2-lead__field">
                  <span>Промокод</span>
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    onFocus={trackFormStart}
                    placeholder="A1SPEKTR"
                    autoComplete="off"
                  />
                </label>
              )}

              {/* honeypot — invisible to humans, bots fill it */}
              <div className="v2-lead__hp" aria-hidden="true">
                <label>
                  Website
                  <input
                    type="text"
                    name="website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </label>
              </div>

              {status === 'error' && (
                <>
                  <p className="v2-lead__error">
                    <AlertTriangle size={16} />
                    Не удалось отправить заявку через сайт.
                    {apiDetails?.email && ` (${apiDetails.email})`}
                  </p>
                  <button
                    className="v2-lead__submit"
                    onClick={openTelegram}
                    style={{ background: 'var(--v2-ink)' }}
                  >
                    <Send size={18} />
                    Отправить в Telegram
                  </button>
                  <a href={tel} className="v2-lead__call" style={{ marginBottom: 12 }}>
                    <Phone size={16} />
                    {contact.phone}
                  </a>
                </>
              )}

              {!valid && (nameTouched || phoneTouched) && (
                <p className="v2-lead__hint">
                  {!nameValid ? 'Укажите имя' : 'Введите номер телефона'}
                </p>
              )}

              <button type="submit" className="v2-lead__submit" disabled={!valid || status === 'loading'}>
                {status === 'loading' ? (
                  <><Loader2 size={18} className="v2-lead__spinner" />Отправляем…</>
                ) : status === 'error' ? (
                  <><Send size={18} />Повторить отправку</>
                ) : (
                  <><Send size={18} />Получить расчёт бесплатно</>
                )}
              </button>

              {status !== 'error' && (
                <a href={tel} className="v2-lead__call">
                  <Phone size={16} />
                  {contact.phone}
                </a>
              )}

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
