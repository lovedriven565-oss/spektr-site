'use client'

import { Camera, Send, MessageSquare, Clock, ShieldCheck, ArrowRight } from 'lucide-react'
import { telegramBotUrl, viberUrl } from '../data/home'

interface PhotoQuoteCTAProps {
  serviceTitle: string
}

export default function PhotoQuoteCTA({ serviceTitle }: PhotoQuoteCTAProps) {
  const defaultText = `Здравствуйте! Хочу узнать стоимость услуги "${serviceTitle}". Прикрепляю фото/параметры объекта:`
  const tgLink = `${telegramBotUrl}?text=${encodeURIComponent(defaultText)}`
  const viberLink = `${viberUrl}?text=${encodeURIComponent(defaultText)}`

  const trackClick = (channel: 'telegram' | 'viber') => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      ;(window as any).gtag('event', 'photo_quote_click', {
        service: serviceTitle,
        channel,
      })
    }
  }

  return (
    <section className="v2-photo-cta v2-section" aria-label="Оценка по фото">
      <div className="v2-container">
        <div className="v2-photo-cta__box">
          <div className="v2-photo-cta__content">
            <span className="v2-photo-cta__pill">
              <Camera size={14} />
              Экспресс-расчёт за 5 минут
            </span>
            <h2 className="v2-h2 v2-photo-cta__title">
              Оцените стоимость по фото — без звонков и ожидания
            </h2>
            <p className="v2-photo-cta__desc">
              Не уверены в точной площади или сложности загрязнения? Сделайте 1–2 фото и отправьте нам в мессенджер. Технолог SPEKTR рассчитает фиксированную цену до копейки за 5 минут.
            </p>

            <div className="v2-photo-cta__steps">
              <div className="v2-photo-cta__step">
                <span className="v2-photo-cta__step-num">1</span>
                <span>Сделайте 1–2 фото</span>
              </div>
              <div className="v2-photo-cta__step">
                <span className="v2-photo-cta__step-num">2</span>
                <span>Отправьте в Telegram или Viber</span>
              </div>
              <div className="v2-photo-cta__step">
                <span className="v2-photo-cta__step-num">3</span>
                <span>Получите фиксированную смету</span>
              </div>
            </div>

            <div className="v2-photo-cta__actions">
              <a
                href={tgLink}
                target="_blank"
                rel="noopener noreferrer"
                className="v2-photo-cta__btn v2-photo-cta__btn--tg"
                onClick={() => trackClick('telegram')}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.17 13.526l-2.965-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.983.033z" />
                </svg>
                <span>Оценить в Telegram</span>
              </a>

              <a
                href={viberLink}
                target="_blank"
                rel="noopener noreferrer"
                className="v2-photo-cta__btn v2-photo-cta__btn--viber"
                onClick={() => trackClick('viber')}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.977 0C5.489 0 .187 4.93.187 11.19c0 2.91 1.324 5.674 3.675 7.722-.2.72-.755 2.57-.971 3.43a.38.38 0 0 0 .55.41c1.49-.72 3.52-1.73 4.5-2.23.89.23 1.83.36 2.79.36h.04c6.43 0 11.67-4.93 11.67-11.19C22.45 4.93 17.21 0 10.77 0h-.02zm.04 2.08h.02c5.21 0 9.45 4.07 9.45 9.08 0 5.02-4.22 9.11-9.41 9.11h-.04c-.85 0-1.68-.12-2.47-.35a.41.41 0 0 0-.34.04c-.74.37-2.25 1.16-3.38 1.7.27-.99.59-2.06.73-2.55a.38.38 0 0 0-.13-.41c-2.04-1.72-3.23-4.09-3.23-6.64 0-5.01 4.24-9.08 9.45-9.08h.38z" />
                </svg>
                <span>Написать в Viber</span>
              </a>
            </div>

            <p className="v2-photo-cta__micro-trust">
              <ShieldCheck size={14} />
              Без спама. Фиксируем цену в переписке до выезда.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
