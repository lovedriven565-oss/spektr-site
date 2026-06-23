'use client'

import '../styles/PromoBanner.css'
import { useState, useEffect, useCallback } from 'react'
import { X, Sparkles, ArrowUpRight } from 'lucide-react'

const STORAGE_KEY = 'promo_banner_v3'
const BANNER_H = 44
const DEADLINE = new Date('2026-07-31T23:59:00+03:00')

interface Countdown {
  d: number
  h: number
  m: number
  s: number
}

function getCountdown(deadline: Date): Countdown | null {
  const diff = deadline.getTime() - Date.now()
  if (diff <= 0) return null
  const total = Math.floor(diff / 1000)
  return {
    d: Math.floor(total / 86400),
    h: Math.floor((total % 86400) / 3600),
    m: Math.floor((total % 3600) / 60),
    s: total % 60,
  }
}

function pad(n: number) {
  return String(n).padStart(2, '0')
}

function setBannerHeight(px: number) {
  document.documentElement.style.setProperty('--v2-banner-h', `${px}px`)
}

export default function PromoBanner() {
  const [visible, setVisible] = useState(false)
  const [time, setTime] = useState<Countdown | null>(null)

  const dismiss = useCallback(() => {
    setVisible(false)
    setBannerHeight(0)
    try { localStorage.setItem(STORAGE_KEY, '1') } catch {}
  }, [])

  useEffect(() => {
    try { if (localStorage.getItem(STORAGE_KEY)) return } catch {}
    const t = getCountdown(DEADLINE)
    if (!t) return
    setTime(t)
    setVisible(true)
    setBannerHeight(BANNER_H)

    const id = setInterval(() => {
      const next = getCountdown(DEADLINE)
      if (!next) { dismiss(); clearInterval(id); return }
      setTime(next)
    }, 1000)

    return () => clearInterval(id)
  }, [dismiss])

  const handleCta = (e: React.MouseEvent) => {
    e.preventDefault()
    dismiss()
    const el = document.getElementById('cta')
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120)
  }

  if (!visible || !time) return null

  return (
    <div className="v2-pbanner" role="banner" aria-label="Акция: скидка на первый заказ">
      <div className="v2-pbanner__inner">

        <div className="v2-pbanner__left">
          <Sparkles size={14} className="v2-pbanner__spark" aria-hidden="true" />
          <span className="v2-pbanner__text">
            <span className="v2-pbanner__badge">−15%</span>
            на первый заказ
            <span className="v2-pbanner__sep">·</span>
            <span className="v2-pbanner__deadline">Только до 31 июля</span>
          </span>
        </div>

        <div
          className="v2-pbanner__cd"
          aria-live="polite"
          aria-label={`До конца акции: ${time.d} дн ${time.h} ч ${time.m} мин`}
        >
          <span className="v2-pbanner__unit">
            <span className="v2-pbanner__num">{pad(time.d)}</span>
            <span className="v2-pbanner__lbl">дн</span>
          </span>
          <span className="v2-pbanner__colon">:</span>
          <span className="v2-pbanner__unit">
            <span className="v2-pbanner__num">{pad(time.h)}</span>
            <span className="v2-pbanner__lbl">ч</span>
          </span>
          <span className="v2-pbanner__colon">:</span>
          <span className="v2-pbanner__unit">
            <span className="v2-pbanner__num">{pad(time.m)}</span>
            <span className="v2-pbanner__lbl">мин</span>
          </span>
          <span className="v2-pbanner__colon">:</span>
          <span className="v2-pbanner__unit">
            <span className="v2-pbanner__num">{pad(time.s)}</span>
            <span className="v2-pbanner__lbl">сек</span>
          </span>
        </div>

        <div className="v2-pbanner__right">
          <a href="#cta" className="v2-pbanner__cta" onClick={handleCta}>
            Записаться
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <button
            className="v2-pbanner__close"
            onClick={dismiss}
            aria-label="Закрыть баннер"
          >
            <X size={14} />
          </button>
        </div>

      </div>
    </div>
  )
}
