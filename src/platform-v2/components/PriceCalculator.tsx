'use client'

import '../styles/PriceCalculator.css'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { Sparkles, Hammer, AppWindow, Minus, Plus, ChevronRight } from 'lucide-react'

type ServiceId = 'general' | 'renovation' | 'windows'

type Addon = {
  id: string;
  label: string;
  price: number;
  note?: string;
};

type WindowType = {
  id: 'std' | 'balc' | 'pano';
  label: string;
  price: number;
  note: string;
};

const SERVICES = [
  { id: 'general' as ServiceId, Icon: Sparkles, title: 'Генеральная уборка', sub: 'Квартира или дом' },
  { id: 'renovation' as ServiceId, Icon: Hammer, title: 'После ремонта', sub: 'Строительная пыль' },
  { id: 'windows' as ServiceId, Icon: AppWindow, title: 'Мойка окон', sub: 'Окна и балконы' },
]

const ROOMS = [
  { label: '1-комн.', base: { general: 200, renovation: 260 } },
  { label: '2-комн.', base: { general: 250, renovation: 330 } },
  { label: '3-комн.', base: { general: 300, renovation: 400 } },
  { label: '4+ комн.', base: { general: 390, renovation: 510 } },
]

const ADDONS: Addon[] = [
  { id: 'fridge',     label: 'Холодильник',  price: 35 },
  { id: 'oven',       label: 'Духовка',       price: 30 },
  { id: 'microwave',  label: 'Микроволновка', price: 20 },
  { id: 'chandelier', label: 'Люстры',        price: 25 },
]

const WINDOW_TYPES: WindowType[] = [
  { id: 'std',   label: 'Стандартное окно', price: 15, note: '2-3 створки' },
  { id: 'balc',  label: 'Балконный блок', price: 25, note: 'Дверь + окно' },
  { id: 'pano',  label: 'Панорамное окно', price: 40, note: 'Большое / в пол' },
]

const WINDOW_ADDONS: Addon[] = [
  { id: 'nets',  label: 'Москитные сетки', price: 5,  note: 'за шт.' },
  { id: 'deep_frames', label: 'Глубокая чистка рам', price: 10, note: 'за окно' },
  { id: 'two_sides', label: 'Мойка с 2-х сторон', price: 1.5, note: 'коэф.' },
]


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
    const dur = 360
    const tick = (now: number) => {
      const p = Math.min((now - t0) / dur, 1)
      const e = 1 - (1 - p) * (1 - p) * (1 - p)
      const next = Math.round(start + (end - start) * e)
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

export default function PriceCalculator() {
  const [svc, setSvc] = useState<ServiceId>('general')
  const [roomIdx, setRoomIdx] = useState(1)
  const [winCounts, setWinCounts] = useState({ std: 2, balc: 0, pano: 0 })
  const [extras, setExtras] = useState<Set<string>>(new Set())

  const isWin = svc === 'windows'

  const winBase = WINDOW_TYPES.reduce((sum, type) => sum + winCounts[type.id as keyof typeof winCounts] * type.price, 0)
  
  const extrasSource = isWin ? WINDOW_ADDONS : ADDONS;

  const extrasTotal = [...extras].reduce((s, id) => {
    const addon = extrasSource.find(a => a.id === id);
    if (!addon) return s;
    if (id === 'two_sides') return s; // Will be used as a multiplier
    const count = id === 'nets' ? Object.values(winCounts).reduce((a,b) => a + b, 0) : undefined;
    const price = count ? addon.price * count : addon.price;
    return s + price;
  }, 0)

  const base = isWin
    ? winBase
    : ROOMS[roomIdx].base[svc as 'general' | 'renovation']

  const totalMultiplier = (isWin && extras.has('two_sides')) ? 1.5 : 1;
  const total = (base + extrasTotal) * totalMultiplier;
  const animTotal = useCountUp(total)

  const toggle = (id: string) =>
    setExtras(p => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n })

  const changeSvc = (id: ServiceId) => { setSvc(id); setExtras(new Set()) }

  const handleGetQuote = async () => {
    const serviceName = SERVICES.find(s => s.id === svc)?.title;
    const objectDetails = isWin 
      ? WINDOW_TYPES.map(w => `${w.label}: ${winCounts[w.id as keyof typeof winCounts]}` ).join(', ')
      : ROOMS[roomIdx].label;
    const extrasList = [...extras].map(id => (isWin ? WINDOW_ADDONS : ADDONS).find(a => a.id === id)?.label).join(', ') || 'Нет';

    const notificationData = {
        service: `${serviceName} (${objectDetails})`,
        area: 'N/A',
        objectType: `Доп. услуги: ${extrasList}`,
        location: 'Расчет с калькулятора (дом/квартира)',
        price: total,
    };

    try {
        await fetch('/api/notify/telegram', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(notificationData),
        });
    } catch (error) {
        console.error('Failed to send Telegram notification:', error);
    }

    window.location.hash = "cta";
  };

  return (
    <section className="v2-calc v2-section" id="calculator">
      <div className="v2-container">
        <header className="v2-calc__head">
          <div>
            <p className="v2-eyebrow">Онлайн-калькулятор</p>
            <h2 className="v2-h2">Узнайте стоимость за&nbsp;10&nbsp;секунд</h2>
          </div>
          <p className="v2-lede v2-calc__lede">
            Выберите услугу и параметры объекта — ориентировочная цена обновляется мгновенно.
          </p>
        </header>

        <div className="v2-calc__layout">
          {/* ── Config ── */}
          <div className="v2-calc__config">

            <div className="v2-calc__block">
              <p className="v2-calc__blk-hd">
                <span className="v2-calc__blk-n">01</span>
                Тип услуги
              </p>
              <div className="v2-calc__svc-grid">
                {SERVICES.map(({ id, Icon, title, sub }) => (
                  <button
                    key={id}
                    type="button"
                    className="v2-calc__svc-card"
                    data-active={svc === id}
                    onClick={() => changeSvc(id)}
                  >
                    <span className="v2-calc__svc-ico"><Icon size={18} strokeWidth={1.8} /></span>
                    <span className="v2-calc__svc-name">{title}</span>
                    <span className="v2-calc__svc-sub">{sub}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="v2-calc__block">
              <p className="v2-calc__blk-hd">
                <span className="v2-calc__blk-n">02</span>
                {isWin ? 'Количество и тип окон' : 'Размер объекта'}
              </p>
              {
                isWin ? (
                  <div className="v2-calc__win-types">
                    {WINDOW_TYPES.map(w => (
                      <div key={w.id} className="v2-calc__win-type">
                        <div className="v2-calc__win-type-label">
                          <span>{w.label}</span>
                          <small>{w.note}</small>
                        </div>
                        <div className="v2-calc__stepper">
                          <button
                            className="v2-calc__stp-btn"
                            type="button"
                            onClick={() => setWinCounts(p => ({ ...p, [w.id]: Math.max(0, p[w.id as keyof typeof p] - 1) }))}
                            disabled={winCounts[w.id as keyof typeof winCounts] <= 0}
                            aria-label="Уменьшить"
                          >
                            <Minus size={14} strokeWidth={2.5} />
                          </button>
                          <span className="v2-calc__stp-val">
                            {winCounts[w.id as keyof typeof winCounts]}
                          </span>
                          <button
                            className="v2-calc__stp-btn"
                            type="button"
                            onClick={() => setWinCounts(p => ({ ...p, [w.id]: Math.min(30, p[w.id as keyof typeof p] + 1) }))}
                            disabled={winCounts[w.id as keyof typeof winCounts] >= 30}
                            aria-label="Увеличить"
                          >
                            <Plus size={14} strokeWidth={2.5} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="v2-calc__pills">
                    {ROOMS.map((r, i) => (
                      <button
                        key={i}
                        type="button"
                        className="v2-calc__pill"
                        data-active={roomIdx === i}
                        onClick={() => setRoomIdx(i)}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>
                )
              }
            </div>

            <div className="v2-calc__block v2-calc__block--last">
              <p className="v2-calc__blk-hd">
                <span className="v2-calc__blk-n">03</span>
                Дополнительные услуги
                <span className="v2-calc__blk-opt">Опционально</span>
              </p>
              <div className="v2-calc__extras">
                {(isWin ? WINDOW_ADDONS : ADDONS).map(a => (
                  <button
                    key={a.id}
                    type="button"
                    className="v2-calc__extra"
                    data-active={extras.has(a.id)}
                    onClick={() => toggle(a.id)}
                  >
                    <span className="v2-calc__extra-cb" />
                    <span className="v2-calc__extra-lbl">{a.label}</span>
                    <span className="v2-calc__extra-prc">
                      {a.id === 'two_sides' ? `x${a.price}` : `+${a.price} BYN`}
                      {a.note && <small style={{ display: 'block', opacity: 0.7 }}>{a.note}</small>}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ── Result panel ── */}
          <aside className="v2-calc__result">
            <div className="v2-calc__res-inner">
              <p className="v2-calc__res-cap">Ориентировочная стоимость</p>
              <div className="v2-calc__res-price">
                <span className="v2-calc__res-from">от</span>
                <span className="v2-calc__res-num">{animTotal.toLocaleString('ru')}</span>
                <span className="v2-calc__res-cur">BYN</span>
              </div>

              {extrasTotal > 0 && (
                <div className="v2-calc__res-rows">
                  <div className="v2-calc__res-row">
                    <span>Основная услуга</span>
                    <span>от {base} BYN</span>
                  </div>
                  <div className="v2-calc__res-row v2-calc__res-row--sub">
                    <span>Доп. услуги</span>
                    <span>+{extrasTotal} BYN</span>
                  </div>
                </div>
              )}

              <p className="v2-calc__res-note">
                Точную цену назовём после бесплатного выезда. Стоимость фиксируется в договоре.
              </p>

              <button type="button" onClick={handleGetQuote} className="v2-calc__res-cta">
                Получить точный расчёт
                <ChevronRight size={16} strokeWidth={2.5} />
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
