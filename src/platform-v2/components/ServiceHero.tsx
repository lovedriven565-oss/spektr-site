import '../styles/ServicePage.css'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, CheckCircle, Clock, ShieldCheck, FileCheck, Phone, Star } from 'lucide-react'
import type { ServiceLanding } from '@/content/serviceLandings'
import { contact } from '../data/home'
import SlotsCounter from './SlotsCounter'

const heroTrust = [
  { icon: Clock, text: 'Перезвоним за 15 минут' },
  { icon: ShieldCheck, text: 'Бесплатный выезд и оценка объекта' },
  { icon: FileCheck, text: 'Цена фиксируется в договоре' },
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

  const hasVideo = !!service.heroVideoMp4
  const hasPosterOnly = !hasVideo && !!service.heroPoster
  const isDarkHero = hasVideo || hasPosterOnly

  return (
    <section className={`v2-svc-hero${hasVideo ? ' v2-svc-hero--video' : ''}${hasPosterOnly ? ' v2-svc-hero--photo' : ''}`}>
      {hasVideo && (
        <>
          {service.heroPoster && (
            <Image
              src={service.heroPoster}
              alt=""
              fill
              priority
              sizes="100vw"
              className="v2-svc-hero__bg-poster"
              aria-hidden="true"
            />
          )}
          <video
            className="v2-svc-hero__bg-video"
            src={service.heroVideoMp4}
            poster={service.heroPoster}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />
          <div className="v2-svc-hero__bg-overlay" aria-hidden="true" />
        </>
      )}
      {hasPosterOnly && (
        <>
          <Image
            src={service.heroPoster!}
            alt=""
            fill
            priority
            sizes="100vw"
            className="v2-svc-hero__bg-poster"
            aria-hidden="true"
          />
          <div className="v2-svc-hero__bg-overlay" aria-hidden="true" />
        </>
      )}
      <div className="v2-container">
        <nav className="v2-svc-hero__breadcrumb" aria-label="Навигация">
          <Link href="/">Главная</Link>
          <span className="v2-svc-hero__sep" aria-hidden="true">/</span>
          <Link href="/#services">Услуги</Link>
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
              <a href="#cta" className="v2-btn v2-btn--solid">
                <ArrowRight size={18} />
                Получить расчёт
              </a>
              <a href={tel} className="v2-btn v2-btn--ghost">
                <Phone size={16} />
                Позвонить
              </a>
            </div>
          </div>

          <div className="v2-svc-hero__card v2-card">
            <p className="v2-svc-hero__card-label">Стоимость услуги</p>
            <p className="v2-svc-hero__card-price">{service.priceFrom}</p>
            <hr className="v2-hairline" style={{ margin: '24px 0' }} />
            <ul className="v2-svc-hero__card-trust">
              {heroTrust.map((t) => (
                <li key={t.text}>
                  <t.icon size={16} strokeWidth={2} />
                  {t.text}
                </li>
              ))}
            </ul>
            <a href="#cta" className="v2-svc-hero__card-btn">
              Заказать уборку
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
