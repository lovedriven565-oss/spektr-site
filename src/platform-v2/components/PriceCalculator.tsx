'use client'

import '../styles/PriceCalculator.css'
import { useState, useEffect, useRef } from 'react'
import { Sparkles, Hammer, AppWindow, Minus, Plus, ChevronRight, Sofa, Layers, Calculator } from 'lucide-react'
import { trackEvent } from '@/lib/track'

type ServiceId = 'general' | 'renovation' | 'windows' | 'furniture' | 'carpet'

type Addon = { id: string; label: string; price: number; note?: string }
type WindowType = { id: 'std' | 'balc' | 'pano'; label: string; price: number; note: string }
type FurItem = { id: string; label: string; note: string; price: number }

const SERVICES = [
  { id: 'general' as ServiceId,   Icon: Sparkles, title: 'Генеральная уборка',   sub: 'Квартира или дом' },
  { id: 'renovation' as ServiceId,Icon: Hammer,   title: 'После ремонта',         sub: 'Строительная пыль' },
  { id: 'windows' as ServiceId,   Icon: AppWindow,title: 'Мойка окон',            sub: 'Окна и балконы' },
  { id: 'furniture' as ServiceId, Icon: Sofa,     title: 'Химчистка мебели',      sub: 'Диваны, кресла, матрасы' },
  { id: 'carpet' as ServiceId,    Icon: Layers,   title: 'Химчистка ковров',      sub: 'Любые виды ковров' },
]

const ROOMS = [
  { label: '1-комн.', base: { general: 200, renovation: 260 } },
  { label: '2-комн.', base: { general: 250, renovation: 330 } },
  { label: '3-комн.', base: { general: 300, renovation: 400 } },
  { label: '4+ комн.', base: { general: 390, renovation: 510 } },
  { label: 'Дом / м²', base: { general: -1, renovation: -1 } },
]
const HOUSE_RATE: Record<'general' | 'renovation', number> = { general: 6, renovation: 7 }

const ADDONS: Addon[] = [
  { id: 'fridge',     label: 'Холодильник',  price: 35 },
  { id: 'oven',       label: 'Духовка',       price: 30 },
  { id: 'microwave',  label: 'Микроволновка', price: 20 },
  { id: 'chandelier', label: 'Люстры',        price: 25 },
  { id: 'hood',       label: 'Мойка вытяжки внутри', price: 25 },
]

const WINDOW_TYPES: WindowType[] = [
  { id: 'std',  label: 'Стандартная створка',       price: 7,  note: 'Обычное остекление (за шт.)' },
  { id: 'balc', label: 'Балконная створка / дверь', price: 10, note: 'Высокое остекление (за шт.)' },
  { id: 'pano', label: 'Панорамная створка',        price: 15, note: 'В пол / витринная (за шт.)' },
]
const WINDOW_ADDONS: Addon[] = [
  { id: 'nets',       label: 'Москитные сетки',      price: 5,   note: 'за шт.' },
  { id: 'deep_frames',label: 'Глубокая чистка рам',  price: 5,   note: 'за створку' },
  { id: 'two_sides',  label: 'Мойка с 2-х сторон',   price: 1.5, note: 'коэф.' },
]

const FUR_ITEMS: FurItem[] = [
  { id: 'sofa2',     label: 'Диван 2-местный',  note: 'шт.',  price: 50 },
  { id: 'sofa3',     label: 'Диван 3-местный',  note: 'шт.',  price: 70 },
  { id: 'sofaCorner',label: 'Угловой диван',    note: 'шт.',  price: 90 },
  { id: 'chair',     label: 'Кресло / пуф',     note: 'шт.',  price: 25 },
  { id: 'mat1',      label: 'Матрас 1-сп.',     note: 'шт.',  price: 40 },
  { id: 'mat2',      label: 'Матрас 2-сп.',     note: 'шт.',  price: 60 },
]

const CARPET_PRESETS = [4, 9, 15, 20, 30, 50]
const MIN_ORDER_B2C = 150
// Keep in sync with `minOrderText` on the 'myte-okon-i-vitrin' entry in serviceLandings.ts
const MIN_ORDER_WINDOWS = 200

function carpetRate(area: number) {
  if (area < 10) return 8
  if (area < 30) return 7
  return 6
}

function useCountUp(target: number) {
  const [val, setVal] = useState(target)
  const cur = useRef(target)
  const raf = useRef<number | null>(null)
  useEffect(() => {
    if (raf.current != null) cancelAnimationFrame(raf.current)
    const start = cur.current; const end = target
    if (start === end) return
    const t0 = performance.now(); const dur = 360
    const tick = (now: number) => {
      const p = Math.min((now - t0) / dur, 1)
      const e = 1 - (1 - p) ** 3
      const next = Math.round(start + (end - start) * e)
      cur.current = next; setVal(next)
      if (p < 1) raf.current = requestAnimationFrame(tick)
      else { cur.current = end; raf.current = null }
    }
    raf.current = requestAnimationFrame(tick)
    return () => { if (raf.current != null) cancelAnimationFrame(raf.current) }
  }, [target])
  return val
}

interface Props { defaultService?: ServiceId; priceMultiplier?: number }

export default function PriceCalculator({ defaultService, priceMultiplier }: Props) {
  const pm = priceMultiplier ?? 1
  const sp = (n: number) => Math.round(n * pm)
  const [svc,          setSvc]         = useState<ServiceId>(defaultService ?? 'general')
  const [roomIdx,      setRoomIdx]     = useState(1)
  const [houseArea,    setHouseArea]   = useState(100)
  const [houseInput,   setHouseInput]  = useState('100')
  const [winCounts,    setWinCounts]   = useState({ std: 4, balc: 0, pano: 0 })
  const [furCounts,    setFurCounts]   = useState<Record<string,number>>({ sofa2:1, sofa3:0, sofaCorner:0, chair:0, mat1:0, mat2:0 })
  const [carpetArea,   setCarpetArea]  = useState(10)
  const [carpetInput,  setCarpetInput] = useState('10')
  const [extras,       setExtras]      = useState<Set<string>>(new Set())
  const [name,         setName]        = useState('')
  const [phone,        setPhone]       = useState('')
  // Онлайн-бронирование: необязательные дата и временной слот.
  // Закрывает разрыв с конкурентами (kitt.by, getclean.by) — заказ без звонка.
  const [bookingDate,  setBookingDate] = useState('')
  const [bookingSlot,  setBookingSlot] = useState('')
  // Локальная дата пользователя, не UTC: в Минске (UTC+3) toISOString до 03:00
  // ночи отдаёт «вчера», и min пропускал прошедшую дату.
  const localToday = () => {
    const d = new Date()
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
  }
  const SLOT_END_HOURS: Record<string, number> = { morning: 12, day: 16, evening: 20 }
  const isSlotElapsed = (slot: string) => {
    if (!bookingDate || bookingDate !== localToday()) return false
    return new Date().getHours() >= (SLOT_END_HOURS[slot] ?? 24)
  }
  const [status,       setStatus]      = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [hasInteracted, setHasInteracted] = useState(false)
  const [headerVisible, setHeaderVisible] = useState(true)
  const headRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = headRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => setHeaderVisible(entry.isIntersecting),
      { threshold: 0 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const interact = () => {
    if (!hasInteracted) {
      setHasInteracted(true)
      trackEvent('calculator_start', { service: svc })
    }
  }
  const showBar  = hasInteracted && !headerVisible

  const isWin  = svc === 'windows'
  const isFur  = svc === 'furniture'
  const isCar  = svc === 'carpet'
  const isRoom = svc === 'general' || svc === 'renovation'
  const isHouseMode = isRoom && roomIdx === 4

  // price calc
  const winBase     = WINDOW_TYPES.reduce((s, t) => s + winCounts[t.id] * t.price, 0)
  const extSrc      = isWin ? WINDOW_ADDONS : ADDONS
  const extrasTotal = [...extras].reduce((s, id) => {
    const a = extSrc.find(x => x.id === id); if (!a) return s
    if (id === 'two_sides') return s
    const cnt = (id === 'nets' || id === 'deep_frames') ? Object.values(winCounts).reduce((a,b)=>a+b,0) : undefined
    return s + (cnt ? a.price * cnt : a.price)
  }, 0)
  const furTotal = FUR_ITEMS.reduce((s, f) => s + (furCounts[f.id] ?? 0) * f.price, 0)
  const carpetTotal = Math.round(carpetArea * carpetRate(carpetArea))

  let base = 0
  if (isWin)           base = winBase
  else if (isFur)      base = furTotal
  else if (isCar)      base = carpetTotal
  else if (isHouseMode) base = Math.round(houseArea * HOUSE_RATE[svc as 'general'|'renovation'])
  else                 base = ROOMS[roomIdx].base[svc as 'general'|'renovation']

  // Regional pages pass priceMultiplier (location delta): it scales every quote
  // while the minimum order stays put — it covers logistics, not labour.
  const totalRaw = (isWin ? base * (extras.has('two_sides') ? 1.5 : 1) + extrasTotal : base + extrasTotal) * pm
  const minOrder = isWin ? MIN_ORDER_WINDOWS : MIN_ORDER_B2C
  const total    = Math.round(totalRaw)
  const hitMin   = (isFur || isCar || isWin) && totalRaw > 0 && totalRaw < minOrder

  const animTotal = useCountUp(total)

  const toggle   = (id: string) => { interact(); setExtras(p => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n }) }
  const changeSvc = (id: ServiceId) => { interact(); setSvc(id); setExtras(new Set()); setStatus('idle') }

  const handleHouseInput = (v: string) => {
    interact()
    setHouseInput(v)
    const n = parseInt(v, 10)
    if (!isNaN(n) && n >= 1 && n <= 9999) setHouseArea(n)
  }
  const handleCarpetInput = (v: string) => {
    interact()
    setCarpetInput(v)
    const n = parseInt(v, 10)
    if (!isNaN(n) && n >= 1 && n <= 9999) setCarpetArea(n)
  }

  const nameValid = name.trim().length >= 2
  const phoneDigits = phone.replace(/\D/g, '')
  const phoneValid = phoneDigits.length >= 9
  const canSubmit = nameValid && phoneValid

  const handleGetQuote = async () => {
    if (!canSubmit || status === 'loading') return

    let serviceLabel = SERVICES.find(s => s.id === svc)?.title ?? svc
    let details = ''
    if (isWin)       details = WINDOW_TYPES.map(w=>`${w.label}: ${winCounts[w.id]}`).join(', ')
    else if (isFur)  details = FUR_ITEMS.filter(f=>(furCounts[f.id]??0)>0).map(f=>`${f.label}×${furCounts[f.id]}`).join(', ') || 'не указано'
    else if (isCar)  details = `${carpetArea} м²`
    else if (isHouseMode) details = `Дом ${houseArea} м²`
    else             details = ROOMS[roomIdx].label

    const source = typeof window !== 'undefined' ? window.location.pathname : 'spectrclean.by'
    const segment = 'Для дома'
    const payable = (isFur || isCar || isWin) ? Math.max(total, minOrder) : total

    const SLOT_LABELS: Record<string, string> = { morning: '09:00–12:00', day: '12:00–16:00', evening: '16:00–20:00' }
    const validDate = bookingDate && bookingDate >= localToday() ? bookingDate : ''
    const validSlot = bookingSlot && !isSlotElapsed(bookingSlot) ? bookingSlot : ''
    const booking = validDate
      ? ` | БРОНИРОВАНИЕ: ${validDate}${validSlot ? `, ${SLOT_LABELS[validSlot] ?? validSlot}` : ''}`
      : ''

    setStatus('loading')
    try {
      const res = await fetch('/api/v2-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          segment,
          source: `${source} (калькулятор: ${serviceLabel} — ${details}, ~${payable} BYN${booking})`,
        }),
      })
      const data = await res.json().catch(() => ({ ok: false }))
      if (!res.ok || !data.ok) throw new Error(data.error ?? 'request failed')
      setStatus('success')
      trackEvent('calculator_lead_submit', { service: serviceLabel, value: total, currency: 'BYN' })
    } catch {
      setStatus('error')
    }
  }

  const stepFur = (id: string, delta: number) =>
    { interact(); setFurCounts(p => ({ ...p, [id]: Math.max(0, Math.min(20, (p[id] ?? 0) + delta)) })) }

  return (
    <section className="v2-calc v2-section" id="calculator">
      {/* ── Sticky mobile price bar ── */}
      <div className="v2-calc__mob-bar" data-visible={showBar} aria-live="polite">
        <div className="v2-calc__mob-bar-left">
          <Calculator size={16} strokeWidth={2} className="v2-calc__mob-bar-ico" />
          <span className="v2-calc__mob-bar-label">Стоимость</span>
        </div>
        <div className="v2-calc__mob-bar-price">
          <span className="v2-calc__mob-bar-from">{''}</span>
          <span className="v2-calc__mob-bar-num">{hasInteracted ? animTotal.toLocaleString('ru') : '—'}</span>
          <span className="v2-calc__mob-bar-cur">BYN</span>
        </div>
        {hitMin && <span className="v2-calc__mob-bar-min">мин. {minOrder} BYN</span>}
      </div>

      <div className="v2-container">
        <header ref={headRef} className="v2-calc__head">
          <div>
            <p className="v2-eyebrow">Онлайн-калькулятор</p>
            <h2 className="v2-h2">Узнайте стоимость за&nbsp;10&nbsp;секунд</h2>
          </div>
          <p className="v2-lede v2-calc__lede">
            Выберите услугу и параметры — ориентировочная цена обновляется мгновенно.
          </p>
        </header>

        <div className="v2-calc__layout">
          <div className="v2-calc__config">

            {/* 01 — Услуга */}
            <div className="v2-calc__block">
              <p className="v2-calc__blk-hd"><span className="v2-calc__blk-n">01</span>Тип услуги</p>
              <div className="v2-calc__svc-grid v2-calc__svc-grid--5">
                {SERVICES.map(({ id, Icon, title, sub }) => (
                  <button key={id} type="button" className="v2-calc__svc-card" data-active={svc === id} onClick={() => changeSvc(id)}>
                    <span className="v2-calc__svc-ico"><Icon size={18} strokeWidth={1.8} /></span>
                    <span className="v2-calc__svc-name">{title}</span>
                    <span className="v2-calc__svc-sub">{sub}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 02 — Параметры */}
            <div className="v2-calc__block">
              <p className="v2-calc__blk-hd">
                <span className="v2-calc__blk-n">02</span>
                {isWin ? 'Тип и количество окон' : isFur ? 'Состав мебели' : isCar ? 'Площадь ковра' : 'Размер объекта'}
              </p>

              {/* Windows */}
              {isWin && (
                <div className="v2-calc__win-types">
                  {WINDOW_TYPES.map(w => (
                    <div key={w.id} className="v2-calc__win-type">
                      <div className="v2-calc__win-type-label"><span>{w.label}</span><small>{w.note}</small></div>
                      <div className="v2-calc__stepper">
                        <button className="v2-calc__stp-btn" type="button" onClick={() => { interact(); setWinCounts(p=>({...p,[w.id]:Math.max(0,p[w.id]-1)})) }} disabled={winCounts[w.id]<=0} aria-label="−"><Minus size={14} strokeWidth={2.5}/></button>
                        <span className="v2-calc__stp-val">{winCounts[w.id]}</span>
                        <button className="v2-calc__stp-btn" type="button" onClick={() => { interact(); setWinCounts(p=>({...p,[w.id]:Math.min(30,p[w.id]+1)})) }} disabled={winCounts[w.id]>=30} aria-label="+"><Plus size={14} strokeWidth={2.5}/></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Furniture */}
              {isFur && (
                <div className="v2-calc__fur-grid">
                  {FUR_ITEMS.map(f => (
                    <div key={f.id} className="v2-calc__fur-row">
                      <div className="v2-calc__fur-label">
                        <span>{f.label}</span>
                        <small>от {sp(f.price)} BYN/{f.note}</small>
                      </div>
                      <div className="v2-calc__stepper">
                        <button className="v2-calc__stp-btn" type="button" onClick={() => stepFur(f.id,-1)} disabled={(furCounts[f.id]??0)<=0} aria-label="−"><Minus size={14} strokeWidth={2.5}/></button>
                        <span className="v2-calc__stp-val" style={{fontSize:'24px'}}>{furCounts[f.id]??0}</span>
                        <button className="v2-calc__stp-btn" type="button" onClick={() => stepFur(f.id,1)} disabled={(furCounts[f.id]??0)>=20} aria-label="+"><Plus size={14} strokeWidth={2.5}/></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Carpet */}
              {isCar && (
                <div className="v2-calc__carpet-area">
                  <div className="v2-b2bcalc__area-wrap">
                    <input type="number" inputMode="numeric" className="v2-b2bcalc__area-input" value={carpetInput} min={1} max={9999}
                      onChange={e => handleCarpetInput(e.target.value)} aria-label="Площадь ковра" />
                    <span className="v2-b2bcalc__area-unit">м²</span>
                  </div>
                  <div className="v2-calc__pills">
                    {CARPET_PRESETS.map(p => (
                      <button key={p} type="button" className="v2-calc__pill" data-active={carpetArea===p}
                        onClick={() => { interact(); setCarpetArea(p); setCarpetInput(String(p)) }}>{p}</button>
                    ))}
                  </div>
                  <p className="v2-calc__carpet-rate">
                    Ставка: {sp(carpetRate(carpetArea))} BYN/м²
                    {carpetArea<10?' (до 10 м²)':carpetArea<30?' (10–30 м²)':' (от 30 м²)'}
                  </p>
                </div>
              )}

              {/* Room / House */}
              {isRoom && (
                <>
                  <div className="v2-calc__pills">
                    {ROOMS.map((r, i) => (
                      <button key={i} type="button" className="v2-calc__pill" data-active={roomIdx===i} onClick={() => { interact(); setRoomIdx(i) }}>{r.label}</button>
                    ))}
                  </div>
                  {isHouseMode && (
                    <div className="v2-calc__house-area">
                      <div className="v2-b2bcalc__area-wrap">
                        <input type="number" inputMode="numeric" className="v2-b2bcalc__area-input" value={houseInput} min={1} max={9999}
                          onChange={e => handleHouseInput(e.target.value)} aria-label="Площадь дома" />
                        <span className="v2-b2bcalc__area-unit">м²</span>
                      </div>
                      <p className="v2-calc__carpet-rate">Ставка: {sp(HOUSE_RATE[svc as 'general'|'renovation'])} BYN/м²</p>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* 03 — Доп. услуги (windows / general / renovation) */}
            {(isWin || isRoom) && (
              <div className="v2-calc__block v2-calc__block--last">
                <p className="v2-calc__blk-hd">
                  <span className="v2-calc__blk-n">03</span>
                  Дополнительные услуги
                  <span className="v2-calc__blk-opt">Опционально</span>
                </p>
                <div className="v2-calc__extras">
                  {(isWin ? WINDOW_ADDONS : ADDONS).map(a => (
                    <button key={a.id} type="button" className="v2-calc__extra" data-active={extras.has(a.id)} onClick={() => toggle(a.id)}>
                      <span className="v2-calc__extra-cb" />
                      <span className="v2-calc__extra-lbl">{a.label}</span>
                      <span className="v2-calc__extra-prc">
                        {a.id==='two_sides' ? `×${a.price}` : `+${sp(a.price)} BYN`}
                        {a.note && <small style={{display:'block',opacity:.7}}>{a.note}</small>}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Last block spacer for furniture / carpet */}
            {(isFur || isCar) && <div className="v2-calc__block v2-calc__block--last" style={{padding:'0'}} />}

            {/* ── Mobile-only form block ── */}
            <div className="v2-calc__block v2-calc__block--last v2-calc__mob-form">
              <p className="v2-calc__blk-hd">
                <span className="v2-calc__blk-n">0{(isWin || isRoom) ? '4' : '3'}</span>
                Получить расчёт
              </p>
              <div className="v2-calc__mob-form-price">
                <span className="v2-calc__mob-form-cap">Итого</span>
                <div className="v2-calc__mob-form-total">
                  <span className="v2-calc__mob-form-from">{''}</span>
                  <span className="v2-calc__mob-form-num">{hasInteracted ? animTotal.toLocaleString('ru') : '—'}</span>
                  <span className="v2-calc__mob-form-cur">BYN</span>
                </div>
                {hitMin && (
                  <p className="v2-calc__mob-form-min">Мин. заказ — {minOrder} BYN</p>
                )}
              </div>
              <div className="v2-calc__phone-row v2-calc__phone-row--light">
                <label className="v2-calc__phone-label v2-calc__phone-label--dark" htmlFor="calc-name-m">Ваше имя</label>
                <input id="calc-name-m" type="text" className="v2-calc__phone-input v2-calc__phone-input--light"
                  placeholder="Иван" value={name}
                  onChange={e => setName(e.target.value)} autoComplete="name" />
              </div>
              <div className="v2-calc__phone-row v2-calc__phone-row--light">
                <label className="v2-calc__phone-label v2-calc__phone-label--dark" htmlFor="calc-phone-m">Телефон</label>
                <input id="calc-phone-m" type="tel" className="v2-calc__phone-input v2-calc__phone-input--light"
                  placeholder="+375 (__)  ___-__-__" value={phone}
                  onChange={e => setPhone(e.target.value)} autoComplete="tel" inputMode="tel" />
              </div>
              <div className="v2-calc__phone-row v2-calc__phone-row--light">
                <label className="v2-calc__phone-label v2-calc__phone-label--dark" htmlFor="calc-date-m">Дата уборки <span style={{ opacity: 0.6, fontWeight: 400 }}>(необязательно)</span></label>
                <input id="calc-date-m" type="date" className="v2-calc__phone-input v2-calc__phone-input--light"
                  value={bookingDate} min={localToday()}
                  onChange={e => setBookingDate(e.target.value)} />
              </div>
              {bookingDate && (
                <div className="v2-calc__phone-row v2-calc__phone-row--light">
                  <label className="v2-calc__phone-label v2-calc__phone-label--dark" htmlFor="calc-slot-m">Удобное время</label>
                  <select id="calc-slot-m" className="v2-calc__phone-input v2-calc__phone-input--light" value={bookingSlot}
                    onChange={e => setBookingSlot(e.target.value)}>
                    <option value="">Любое время</option>
                    <option value="morning" disabled={isSlotElapsed('morning')}>Утро, 09:00–12:00{isSlotElapsed('morning') ? ' (уже прошло)' : ''}</option>
                    <option value="day" disabled={isSlotElapsed('day')}>День, 12:00–16:00{isSlotElapsed('day') ? ' (уже прошло)' : ''}</option>
                    <option value="evening" disabled={isSlotElapsed('evening')}>Вечер, 16:00–20:00{isSlotElapsed('evening') ? ' (уже прошло)' : ''}</option>
                  </select>
                </div>
              )}
              {status === 'error' && (
                <p style={{ fontSize: '13px', color: 'var(--v2-error, #c53030)', marginBottom: '8px' }}>
                  Не удалось отправить. Попробуйте ещё раз или позвоните нам.
                </p>
              )}
              <button type="button" onClick={handleGetQuote} className="v2-calc__res-cta v2-calc__res-cta--light" disabled={!canSubmit || status === 'loading' || status === 'success'}>
                {status === 'loading' ? 'Отправляем…' : status === 'success' ? (bookingDate ? 'Принято! Подтвердим время по телефону ✓' : 'Заявка отправлена ✓') : bookingDate ? 'Забронировать уборку' : 'Получить точный расчёт'}
                {status === 'idle' && <ChevronRight size={16} strokeWidth={2.5} />}
              </button>
              <p style={{ fontSize: '12px', color: 'var(--v2-muted)', marginTop: '10px', lineHeight: '1.5' }}>
                Точную цену назовём после бесплатного выезда. Стоимость фиксируется в договоре.
              </p>
            </div>
          </div>

          {/* ── Result panel ── */}
          <aside className="v2-calc__result">
            <div className="v2-calc__res-inner">
              <p className="v2-calc__res-cap">Ориентировочная стоимость</p>
              <div className="v2-calc__res-price" aria-live="polite">
                <span className="v2-calc__res-from">{''}</span>
                <span className="v2-calc__res-num">{hasInteracted ? animTotal.toLocaleString('ru') : '—'}</span>
                <span className="v2-calc__res-cur">BYN</span>
              </div>

              {hitMin && (
                <div className="v2-calc__min-warn">
                  Мин. заказ — {minOrder} BYN. Добавьте позиции или совместите с другой услугой.
                </div>
              )}

              {(extrasTotal > 0 || isHouseMode) && !isFur && !isCar && (
                <div className="v2-calc__res-rows">
                  <div className="v2-calc__res-row"><span>Основная услуга</span><span>от {base} BYN</span></div>
                  {extrasTotal > 0 && <div className="v2-calc__res-row v2-calc__res-row--sub"><span>Доп. услуги</span><span>+{extrasTotal} BYN</span></div>}
                </div>
              )}

              {isFur && furTotal > 0 && (
                <div className="v2-calc__res-rows">
                  {FUR_ITEMS.filter(f=>(furCounts[f.id]??0)>0).map(f=>(
                    <div key={f.id} className="v2-calc__res-row v2-calc__res-row--sub">
                      <span>{f.label} ×{furCounts[f.id]}</span>
                      <span>{sp((furCounts[f.id]??0)*f.price)} BYN</span>
                    </div>
                  ))}
                </div>
              )}

              <p className="v2-calc__res-note">
                Точную цену назовём после бесплатного выезда. Стоимость фиксируется в договоре.
              </p>

              {/* Name + phone fields */}
              <div className="v2-calc__phone-row">
                <label className="v2-calc__phone-label" htmlFor="calc-name">Ваше имя</label>
                <input id="calc-name" type="text" className="v2-calc__phone-input"
                  placeholder="Иван" value={name}
                  onChange={e => setName(e.target.value)} autoComplete="name" />
              </div>
              <div className="v2-calc__phone-row">
                <label className="v2-calc__phone-label" htmlFor="calc-phone">Телефон</label>
                <input id="calc-phone" type="tel" className="v2-calc__phone-input"
                  placeholder="+375 (__)  ___-__-__" value={phone}
                  onChange={e => setPhone(e.target.value)} autoComplete="tel" inputMode="tel" />
              </div>
              <div className="v2-calc__phone-row">
                <label className="v2-calc__phone-label" htmlFor="calc-date">Дата уборки <span style={{ opacity: 0.6, fontWeight: 400 }}>(необязательно)</span></label>
                <input id="calc-date" type="date" className="v2-calc__phone-input"
                  value={bookingDate} min={localToday()}
                  onChange={e => setBookingDate(e.target.value)} />
              </div>
              {bookingDate && (
                <div className="v2-calc__phone-row">
                  <label className="v2-calc__phone-label" htmlFor="calc-slot">Удобное время</label>
                  <select id="calc-slot" className="v2-calc__phone-input" value={bookingSlot}
                    onChange={e => setBookingSlot(e.target.value)}>
                    <option value="">Любое время</option>
                    <option value="morning" disabled={isSlotElapsed('morning')}>Утро, 09:00–12:00{isSlotElapsed('morning') ? ' (уже прошло)' : ''}</option>
                    <option value="day" disabled={isSlotElapsed('day')}>День, 12:00–16:00{isSlotElapsed('day') ? ' (уже прошло)' : ''}</option>
                    <option value="evening" disabled={isSlotElapsed('evening')}>Вечер, 16:00–20:00{isSlotElapsed('evening') ? ' (уже прошло)' : ''}</option>
                  </select>
                </div>
              )}

              {status === 'error' && (
                <p className="v2-calc__res-note" style={{ color: 'var(--v2-error, #c53030)' }}>
                  Не удалось отправить. Попробуйте ещё раз или позвоните нам.
                </p>
              )}

              <button type="button" onClick={handleGetQuote} className="v2-calc__res-cta" disabled={!canSubmit || status === 'loading' || status === 'success'}>
                {status === 'loading' ? 'Отправляем…' : status === 'success' ? (bookingDate ? 'Принято! Подтвердим время по телефону ✓' : 'Заявка отправлена ✓') : bookingDate ? 'Забронировать уборку' : 'Получить точный расчёт'}
                {status === 'idle' && <ChevronRight size={16} strokeWidth={2.5} />}
              </button>

              <div className="v2-calc__res-chips">
                <span>Бесплатный выезд</span>
                <span>Договор</span>
                <span>Гарантия 24 ч</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
