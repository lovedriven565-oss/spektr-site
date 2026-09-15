'use client'

import '../styles/ServicePage.css'
import Link from 'next/link'
import { ArrowRight, CheckCircle, Clock, ShieldCheck, FileCheck, Phone, Star, Camera, Shield } from 'lucide-react'
import type { ServiceLanding } from '@/content/serviceLandings'
import { contact, telegramBotUrl, viberUrl } from '../data/home'
import SlotsCounter from './SlotsCounter'
import DeferredVideo from './DeferredVideo'
import { responsiveSrcSet } from '@/lib/responsive'

const heroTrust = [
  { icon: ShieldCheck, text: 'Оплата 100% после приёмки' },
  { icon: FileCheck, text: 'Цена фиксируется в договоре' },
  { icon: Clock, text: 'Бесплатный выезд и расчёт за 15 мин' },
]

function reviewsLabel(count: number): string {
  const mod10 = count % 10
  const mod100 = count % 100
  if (mod10 === 1 && mod100 !== 11) return `${count} отзыв`
  if ([2, 3, 4].includes(mod10) && ![12, 13, 14].includes(mod100)) return `${count} отзыва`
  return `${count} отзывов`
}

interface ServiceRating {
  ratingValue: string
  reviewCount: number
}

export default function ServiceHero({ service, rating }: { service: ServiceLanding; rating?: ServiceRating }) {
  const tel = `tel:${contact.phone.replace(/[^+\d]/g, '')}`
  const defaultTgText = `Здравствуйте! Хочу узнать стоимость услуги "${service.title}". Прикрепляю фото/параметры:`
  const tgLink = `${telegramBotUrl}?text=${encodeURIComponent(defaultTgText)}`
  const viberLink = `${viberUrl}?text=${encodeURIComponent(defaultTgText)}`

  const hasVideo = !!service.heroVideoMp4
  const hasPosterOnly = !hasVideo && !!service.heroPoster
  const isDarkHero = hasVideo || hasPosterOnly

  const scrollToCalculatorOrCta = (e: React.MouseEvent) => {
    e.preventDefault()
    const calcEl = document.getElementById('calculator')
    if (calcEl) {
      calcEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    const ctaEl = document.getElementById('cta')
    if (ctaEl) {
      ctaEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const trackMessengerClick = (channel: 'telegram' | 'viber') => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      ;(window as any).gtag('event', 'messenger_click', {
        channel,
        source: `hero_${service.slug}`,
      })
    }
  }

  return (
    <section className={`v2-svc-hero${hasVideo ? ' v2-svc-hero--video' : ''}${hasPosterOnly ? ' v2-svc-hero--photo' : ''}`}>
      {hasVideo && (
        <>
          {service.heroPoster && (
            <img
              src={service.heroPoster}
              srcSet={responsiveSrcSet(service.heroPoster)}
              alt=""
              {...({ fetchpriority: 'high' } as Record<string, string>)}
              sizes="100vw"
              className="v2-svc-hero__bg-poster v2-fill-img"
              aria-hidden="true"
            />
          )}
          <DeferredVideo
            className="v2-svc-hero__bg-video v2-deferred-video"
            src={service.heroVideoMp4!}
            poster={service.heroPoster}
          />
          <div className="v2-svc-hero__bg-overlay" aria-hidden="true" />
        </>
      )}
      {hasPosterOnly && (
        <>
          <img
            src={service.heroPoster!}
            srcSet={responsiveSrcSet(service.heroPoster!)}
            alt=""
            {...({ fetchpriority: 'high' } as Record<string, string>)}
            sizes="100vw"
            className="v2-svc-hero__bg-poster v2-fill-img"
            aria-hidden="true"
          />
          <div className="v2-svc-hero__bg-overlay" aria-hidden="true" />
        </>
      )}
      <div className="v2-container">
        <nav className="v2-svc-hero__breadcrumb" aria-label="Навигация">
          <Link href="/">Главная</Link>
          <span className="v2-svc-hero__sep" aria-hidden="true">/</span>
          <Link href="/services">Услуги</Link>
          <span className="v2-svc-hero__sep" aria-hidden="true">/</span>
          <span aria-current="page">{service.title}</span>
        </nav>

        <div className="v2-svc-hero__layout">
          <div className="v2-svc-hero__copy">
            <div className="v2-svc-hero__eyebrow-row">
              <p className="v2-eyebrow v2-svc-hero__eyebrow">Клининговая услуга</p>
              {rating && (
                <div className="v2-svc-hero__rating">
                  <Star size={14} strokeWidth={0} fill="currentColor" />
                  <strong>{rating.ratingValue}</strong>
                  <span>· {reviewsLabel(rating.reviewCount)}</span>
                </div>
              )}
            </div>
            <h1 className="v2-svc-hero__h1">{service.h1}</h1>
            <p className="v2-lede v2-svc-hero__offer">{service.offer}</p>

            <ul className="v2-svc-hero__bullets">
              {service.benefits.slice(0, 3).map((b) => (
                <li key={b}>
                  <CheckCircle size={18} strokeWidth={2} />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="v2-svc-hero__slots">
              <SlotsCounter variant={isDarkHero ? 'light' : 'dark'} />
            </div>

            <div className="v2-svc-hero__ctas">
              <a href="#calculator" onClick={scrollToCalculatorOrCta} className="v2-btn v2-btn--solid">
                <ArrowRight size={18} />
                Рассчитать стоимость
              </a>
              <a
                href={tgLink}
                target="_blank"
                rel="noopener noreferrer"
                className="v2-btn v2-btn--tg"
                onClick={() => trackMessengerClick('telegram')}
              >
                <Camera size={16} />
                Оценить по фото
              </a>
              <a href={tel} className="v2-btn v2-btn--ghost">
                <Phone size={16} />
                Позвонить
              </a>
            </div>
          </div>

          <div className="v2-svc-hero__card v2-card">
            <div className="v2-svc-hero__card-badge">
              <Shield size={13} />
              Оплата после приёмки
            </div>
            <p className="v2-svc-hero__card-label">Стоимость услуги</p>
            <p className="v2-svc-hero__card-price">{service.priceFrom}</p>
            <hr className="v2-hairline" style={{ margin: '20px 0' }} />
            <ul className="v2-svc-hero__card-trust">
              {heroTrust.map((t) => (
                <li key={t.text}>
                  <t.icon size={16} strokeWidth={2} />
                  {t.text}
                </li>
              ))}
            </ul>
            <div className="v2-svc-hero__card-actions">
              <a href="#calculator" onClick={scrollToCalculatorOrCta} className="v2-svc-hero__card-btn">
                Заказать уборку
              </a>
              <a
                href={tgLink}
                target="_blank"
                rel="noopener noreferrer"
                className="v2-svc-hero__card-tg"
                onClick={() => trackMessengerClick('telegram')}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.17 13.526l-2.965-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.983.033z" />
                </svg>
                Оценить по фото в Telegram
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
