'use client'

import '../styles/PriceCalculator.css'
import '../styles/B2BPriceCalculator.css'
import { useState, useEffect, useRef } from 'react'
import {
  Building2, Hammer, AppWindow, Warehouse, Store,
  Sparkles, Utensils, Package, ChevronRight, Info, Layers, ParkingSquare,
  Brush, Droplets,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { calculatePrice } from '@/lib/pricing'
import { locations } from '@/content/locations'
import { trackEvent } from '@/lib/track'

/* ── Static data ─────────────────────────────────────────────────────────── */

type B2BSvc = { id: string; Icon: LucideIcon; title: string; sub: string }

const B2B_SERVICES: B2BSvc[] = [
  { id: 'contract',          Icon: Building2,  title: 'Регулярная уборка',    sub: 'По договору · от 3.80 BYN/м²' },
  { id: 'general',           Icon: Sparkles,   title: 'Генеральная уборка',   sub: 'Разовая · от 6.00 BYN/м²' },
  { id: 'post-construction', Icon: Hammer,     title: 'После ремонта',        sub: 'Стройпыль · от 7.00 BYN/м²' },
  { id: 'windows',           Icon: AppWindow,  title: 'Мойка окон',           sub: 'Витрины · от 3.00 BYN/м²' },
  { id: 'industrial',        Icon: Warehouse,  title: 'Пром. клининг',        sub: 'Цехи · от 1.10 BYN/м²' },
  { id: 'warehouse',         Icon: Package,    title: 'Уборка складов',       sub: 'Большие площади · от 1.10 BYN/м²' },
  { id: 'shops',             Icon: Store,         title: 'Мойка магазинов',      sub: 'Торговые залы · от 1.50 BYN/м²' },
  { id: 'parking',           Icon: ParkingSquare, title: 'Уборка паркингов',     sub: 'Паркинги · от 0.80 BYN/м²' },
  { id: 'food',              Icon: Utensils,      title: 'Пищ. производство',    sub: 'HACCP · от 4.50 BYN/м²' },
  { id: 'carpets',           Icon: Layers,     title: 'Химчистка ковров',     sub: 'Ковролин · от 4.00 BYN/м²' },
  { id: 'floors',            Icon: Brush,      title: 'Размывка полов',       sub: 'Механизированная · от 3.50 BYN/м²' },
  { id: 'pool',              Icon: Droplets,   title: 'Чистка бассейнов',     sub: 'Вода и чаша · от 5.00 BYN/м²' },
]

const OBJECT_TYPES = [
  { id: 'office',     label: 'Офис / БЦ' },
  { id: 'retail',     label: 'Торговый зал / ТЦ' },
  { id: 'food',       label: 'Пищевое производство' },
  { id: 'server',     label: 'Серверная / ИТ' },
  { id: 'industrial', label: 'Пром. объект' },
  { id: 'medical',    label: 'Медицинский объект' },
  { id: 'parking',    label: 'Паркинг' },
  { id: 'other',      label: 'Другое' },
]

const AREA_PRESETS = [50, 100, 250, 500, 1000, 2500]

const URGENCIES = [
  { id: 'standard', label: 'Стандарт',    sub: '3–5 дней',    alpha: 1.0 },
  { id: 'express',  label: 'Экспресс',    sub: '1–2 дня',     alpha: 1.15 },
  { id: 'urgent',   label: 'Срочно',      sub: 'В день',      alpha: 1.35 },
  { id: 'night',    label: 'Ночная смена', sub: '22:00–06:00', alpha: 1.5 },
  { id: 'holiday',  label: 'Выходной / праздник', sub: 'Праздничный выезд', alpha: 1.6 },
]

const PERIODICITIES = [
  { id: 'once',        label: 'Разовый заказ' },
  { id: 'monthly',     label: '1× в месяц (−5%)' },
  { id: 'weekly',      label: '1–2× в неделю (−12%)' },
  { id: '5days',       label: '5 раз в нед. (−18%)' },
  { id: '7days',       label: '7 раз в нед. (−22%)' },
  { id: 'contract3m',  label: 'Контракт 3 мес. (−15%)' },
  { id: 'contract6m',  label: 'Контракт 6 мес. (−25%)' },
  { id: 'contract12m', label: 'Контракт 12 мес. (−32%)' },
]

const CITIES = locations
  .filter((l) => l.type === 'city')
  .map((l) => ({ slug: l.slug, name: l.name }))

/* ── useCountUp ───────────────────────────────────────────────────────────── */

function useCountUp(target: number) {
  const [val, setVal] = useState(target)
  const currentVal = useRef(target)
  const raf = useRef<number | null>(null)

  useEffect(() => {
    if (raf.current != null) cancelAnimationFrame(raf.current)
    const start = currentVal.current
    const end = target
    if (start === end) return
    const t0 = performance.now()
    const dur = 380
    const tick = (now: number) => {
      const p = Math.min((now - t0) / dur, 1)
      const ease = 1 - Math.pow(1 - p, 3)
      const next = Math.round(start + (end - start) * ease)
      currentVal.current = next
      setVal(next)
      if (p < 1) raf.current = requestAnimationFrame(tick)
      else { currentVal.current = end; raf.current = null }
    }
    raf.current = requestAnimationFrame(tick)
    return () => { if (raf.current != null) cancelAnimationFrame(raf.current) }
  }, [target])

  return val
}

/* ── Component ────────────────────────────────────────────────────────────── */

interface B2BProps { defaultService?: string; defaultLocation?: string }

export default function B2BPriceCalculator({ defaultService, defaultLocation }: B2BProps) {
  const [svcId,        setSvcId]        = useState(defaultService ?? 'contract')
  const [area,         setArea]         = useState(300)
  const [areaInput,    setAreaInput]    = useState('300')
  const [objectTypeId, setObjectTypeId] = useState('office')
  const [urgencyId,    setUrgencyId]    = useState('standard')
  const [periodicityId,setPeriodicityId]= useState('once')
  const [locationId,   setLocationId]   = useState(defaultLocation ?? 'minsk')
  const [name,         setName]         = useState('')
  const [phone,        setPhone]        = useState('')
  const [sent,         setSent]         = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError,  setSubmitError]  = useState(false)

  const safeArea = Math.max(1, area)
  const oneTimeService = svcId === 'post-construction'

  let breakdown = null
  try {
    breakdown = calculatePrice({
      area:          safeArea,
      serviceId:     svcId,
      objectTypeId,
      locationId,
      urgencyId,
      periodicityId: oneTimeService ? 'once' : periodicityId,
    })
  } catch {
    breakdown = null
  }

  const total    = breakdown?.total ?? 0
  const payable  = breakdown ? Math.max(total, breakdown.minOrder) : 0
  const animTotal = useCountUp(total)
  const availablePeriodicities = oneTimeService
    ? PERIODICITIES.filter((p) => p.id === 'once')
    : PERIODICITIES

  useEffect(() => {
    if (oneTimeService && periodicityId !== 'once') setPeriodicityId('once')
  }, [oneTimeService, periodicityId])

  const handleAreaInput = (v: string) => {
    setAreaInput(v)
    const n = parseInt(v, 10)
    if (!isNaN(n) && n >= 1 && n <= 999999) setArea(n)
  }

  const nameValid = name.trim().length >= 2
  const phoneValid = phone.replace(/\D/g, '').length >= 9

  const handleGetQuote = async () => {
    if (sent || isSubmitting) return
    if (!nameValid || !phoneValid) {
      setSubmitError(true)
      return
    }
    const svcLabel = B2B_SERVICES.find(s => s.id === svcId)?.title ?? svcId
    const objLabel = OBJECT_TYPES.find(o => o.id === objectTypeId)?.label ?? objectTypeId
    const cityLabel = CITIES.find(c => c.slug === locationId)?.name ?? locationId
    const sourcePath = typeof window !== 'undefined' ? window.location.pathname : 'spectrclean.by'
    setIsSubmitting(true)
    setSubmitError(false)
    try {
      const res = await fetch('/api/v2-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone,
          segment: 'Для бизнеса',
          service: svcLabel,
          source: `${sourcePath} (B2B-калькулятор: ${svcLabel}, ${objLabel}, ${cityLabel}, ${safeArea} м², ~${payable.toLocaleString('ru')} BYN${breakdown?.isContract ? '/мес' : ''})`,
        }),
      })
      const data = await res.json().catch(() => ({ ok: false }))
      if (!res.ok || !data.ok) throw new Error('lead delivery failed')
    } catch {
      setIsSubmitting(false)
      setSubmitError(true)
      return
    }
    setIsSubmitting(false)
    setSent(true)
    trackEvent('calculator_lead_submit', { service: svcLabel, value: total, currency: 'BYN' })
    const el = document.getElementById('cta')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    else window.location.hash = 'cta'
  }

  const unit = breakdown?.unit.split('/')[0] ?? 'м²'
  const showMinOrderRow = breakdown != null && total < breakdown.minOrder && safeArea > 0

  return (
    <section className="v2-calc v2-section" id="b2b-calculator">
      <div className="v2-container">

        <header className="v2-calc__head">
          <div>
            <p className="v2-eyebrow">Ориентировочный расчёт</p>
            <h2 className="v2-h2">Калькулятор стоимости для бизнеса</h2>
          </div>
          <p className="v2-lede v2-calc__lede">
            Укажите параметры — цена обновляется мгновенно. Точная стоимость фиксируется в договоре после осмотра специалистом.
          </p>
        </header>

        <div className="v2-calc__layout">

          {/* ── Config panel ── */}
          <div className="v2-calc__config">

            {/* 01 — Тип услуги */}
            <div className="v2-calc__block">
              <p className="v2-calc__blk-hd">
                <span className="v2-calc__blk-n">01</span>
                Тип услуги
              </p>
              <div className="v2-b2bcalc__svc-grid">
                {B2B_SERVICES.map(({ id, Icon, title, sub }) => (
                  <button
                    key={id}
                    type="button"
                    className="v2-calc__svc-card"
                    data-active={svcId === id}
                    onClick={() => setSvcId(id)}
                  >
                    <span className="v2-calc__svc-ico"><Icon size={18} strokeWidth={1.8} /></span>
                    <span className="v2-calc__svc-name">{title}</span>
                    <span className="v2-calc__svc-sub">{sub}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 02 — Площадь */}
            <div className="v2-calc__block">
              <p className="v2-calc__blk-hd">
                <span className="v2-calc__blk-n">02</span>
                Площадь объекта
              </p>
              <div className="v2-b2bcalc__area">
                <div className="v2-b2bcalc__area-wrap">
                  <input
                    type="number"
                    inputMode="numeric"
                    className="v2-b2bcalc__area-input"
                    value={areaInput}
                    min={1}
                    max={999999}
                    onChange={(e) => handleAreaInput(e.target.value)}
                    aria-label="Площадь объекта в квадратных метрах"
                  />
                  <span className="v2-b2bcalc__area-unit">м²</span>
                </div>
                <div className="v2-calc__pills">
                  {AREA_PRESETS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      className="v2-calc__pill"
                      data-active={area === p}
                      onClick={() => { setArea(p); setAreaInput(String(p)) }}
                    >
                      {p.toLocaleString('ru')}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 03 — Тип объекта */}
            <div className="v2-calc__block">
              <p className="v2-calc__blk-hd">
                <span className="v2-calc__blk-n">03</span>
                Тип объекта
              </p>
              <div className="v2-b2bcalc__obj-grid">
                {OBJECT_TYPES.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    className="v2-b2bcalc__obj-btn"
                    data-active={objectTypeId === o.id}
                    onClick={() => setObjectTypeId(o.id)}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 04 — Срочность */}
            <div className="v2-calc__block">
              <p className="v2-calc__blk-hd">
                <span className="v2-calc__blk-n">04</span>
                Срочность
              </p>
              <div className="v2-b2bcalc__urgency-grid">
                {URGENCIES.map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    className="v2-b2bcalc__urgency-btn"
                    data-active={urgencyId === u.id}
                    onClick={() => setUrgencyId(u.id)}
                  >
                    <span className="v2-b2bcalc__urgency-name">{u.label}</span>
                    <span className="v2-b2bcalc__urgency-sub">{u.sub}</span>
                    {u.alpha > 1 && (
                      <span className="v2-b2bcalc__urgency-coef">×{u.alpha}</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* 05 — Периодичность */}
            <div className="v2-calc__block v2-calc__block--last">
              <p className="v2-calc__blk-hd">
                <span className="v2-calc__blk-n">05</span>
                Периодичность
                <span className="v2-calc__blk-opt">{oneTimeService ? 'Разовая услуга' : 'Скидка за контракт'}</span>
              </p>
              <div className="v2-b2bcalc__period-grid">
                {availablePeriodicities.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className="v2-b2bcalc__period-btn"
                    data-active={periodicityId === p.id}
                    onClick={() => setPeriodicityId(p.id)}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* ── Result panel ── */}
          <aside className="v2-calc__result">
            <div className="v2-calc__res-inner">

              {/* City selector */}
              <div className="v2-b2bcalc__city-row">
                <span className="v2-b2bcalc__city-label">Город</span>
                <select
                  className="v2-b2bcalc__city-select"
                  value={locationId}
                  onChange={(e) => setLocationId(e.target.value)}
                  aria-label="Выберите город"
                >
                  {CITIES.map((c) => (
                    <option key={c.slug} value={c.slug}>{c.name}</option>
                  ))}
                </select>
              </div>

              <p className="v2-calc__res-cap">Ориентировочная стоимость</p>
              <div className="v2-calc__res-price">
                <span className="v2-calc__res-from">{''}</span>
                <span className="v2-calc__res-num">{animTotal.toLocaleString('ru')}</span>
                <span className="v2-calc__res-cur">BYN{breakdown?.isContract ? '/мес' : ''}</span>
              </div>

              {/* Breakdown */}
              {breakdown && (
                <div className="v2-calc__res-rows">
                  <div className="v2-calc__res-row">
                    <span>Базовая ставка</span>
                    <span>{breakdown.basePrice.toFixed(2)} BYN/{breakdown.unit}</span>
                  </div>
                  <div className="v2-calc__res-row">
                    <span>Площадь</span>
                    <span>{safeArea.toLocaleString('ru')} {unit}</span>
                  </div>
                  {breakdown.complexityBeta !== 1 && (
                    <div className="v2-calc__res-row v2-calc__res-row--sub">
                      <span>Тип объекта ({breakdown.complexityLabel})</span>
                      <span>×{breakdown.complexityBeta.toFixed(2)}</span>
                    </div>
                  )}
                  {breakdown.urgencyAlpha !== 1 && (
                    <div className="v2-calc__res-row v2-calc__res-row--sub">
                      <span>Срочность</span>
                      <span>×{breakdown.urgencyAlpha.toFixed(2)}</span>
                    </div>
                  )}
                  {breakdown.recurringGamma !== 1 && (
                    <div className="v2-calc__res-row v2-calc__res-row--sub v2-b2bcalc__res-row--highlight">
                      <span>Скидка по контракту</span>
                      <span>×{breakdown.recurringGamma.toFixed(2)}</span>
                    </div>
                  )}
                  {breakdown.locationDelta !== 1 && (
                    <div className="v2-calc__res-row v2-calc__res-row--sub">
                      <span>Регион ({breakdown.locationLabel})</span>
                      <span>×{breakdown.locationDelta.toFixed(2)}</span>
                    </div>
                  )}
                  {showMinOrderRow && (
                    <>
                      <hr className="v2-b2bcalc__res-divider" />
                      <div className="v2-calc__res-row">
                        <span>Мин. заказ</span>
                        <span>{breakdown.minOrder} BYN</span>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Min order always-visible badge */}
              <div className="v2-b2bcalc__min-badge">
                <span>Мин. заказ</span>
                <span>{breakdown?.minOrder ?? 200} BYN</span>
              </div>

              {/* Disclaimer */}
              <div className="v2-b2bcalc__disclaimer">
                <Info size={14} strokeWidth={2} />
                <p>
                  Расчёт ориентировочный. Окончательная цена называется после бесплатного осмотра объекта специалистом и фиксируется в договоре.
                </p>
              </div>

              {/* Contact fields */}
              <div className="v2-calc__phone-row">
                <label className="v2-calc__phone-label" htmlFor="b2b-calc-name">Ваше имя</label>
                <input id="b2b-calc-name" type="text" className="v2-calc__phone-input"
                  placeholder="Как к вам обращаться" value={name}
                  onChange={e => setName(e.target.value)} />
              </div>
              <div className="v2-calc__phone-row">
                <label className="v2-calc__phone-label" htmlFor="b2b-calc-phone">Ваш телефон</label>
                <input id="b2b-calc-phone" type="tel" className="v2-calc__phone-input"
                  placeholder="+375 (__)  ___-__-__" value={phone}
                  onChange={e => setPhone(e.target.value)} />
              </div>

              <button type="button" onClick={handleGetQuote} className="v2-calc__res-cta" disabled={sent || isSubmitting}>
                {sent ? 'Заявка отправлена ✓' : isSubmitting ? 'Отправляем…' : 'Получить точный расчёт'}
                {!sent && !isSubmitting && <ChevronRight size={16} strokeWidth={2.5} />}
              </button>
              {submitError && (
                <p style={{ margin: '8px 0 0', color: '#dc2626', fontSize: '13px' }}>
                  {!nameValid || !phoneValid
                    ? 'Укажите имя и телефон — без них мы не сможем связаться.'
                    : 'Заявка не отправилась. Попробуйте ещё раз или позвоните нам.'}
                </p>
              )}

              <div className="v2-calc__res-chips">
                <span>Бесплатный осмотр</span>
                <span>Договор</span>
                <span>Цена фиксируется письменно</span>
              </div>

            </div>
          </aside>

        </div>
      </div>
    </section>
  )
}
