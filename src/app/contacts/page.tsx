import type { Metadata } from 'next'
import Link from 'next/link'
import '@/platform-v2/styles/ContactsPage.css'
import V2Footer from '@/platform-v2/components/V2Footer'
import LeadCTA from '@/platform-v2/components/LeadCTA'
import { contacts } from '@/content/site'
import { generateBreadcrumbSchema, ORGANIZATION_ID } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Контакты — Спектр Клининг | Минск',
  description: 'Свяжитесь со Спектр Клининг в Минске: телефон +375 29 186-98-88, email info@spectrclean.by, Telegram, Viber. Работаем с 2019 года, ИП Гущенков И.А., УНП 193209523.',
  alternates: { canonical: 'https://spectrclean.by/contacts' },
  openGraph: {
    title: 'Контакты — Спектр Клининг | Минск',
    description: 'Свяжитесь со Спектр Клининг в Минске: телефон, email, Telegram, Viber. Работаем с 2019 года.',
    type: 'website',
    locale: 'ru_BY',
    siteName: 'Спектр Клининг',
    url: 'https://spectrclean.by/contacts',
    images: [{ url: 'https://spectrclean.by/images/covers/hero-main.webp', width: 1200, height: 630, alt: 'Спектр Клининг — контакты в Минске' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Контакты — Спектр Клининг | Минск',
    description: 'Свяжитесь со Спектр Клининг в Минске: телефон, email, Telegram, Viber.',
    images: ['https://spectrclean.by/images/covers/hero-main.webp'],
  },
}

export default function ContactsPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
    { name: 'Контакты', url: 'https://spectrclean.by/contacts' },
  ])

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Контакты — Спектр Клининг',
    description: 'Контактная информация клининговой компании Спектр в Минске',
    mainEntity: {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: 'Спектр Клининг',
      telephone: '+375291869888',
      email: 'info@spectrclean.by',
      url: 'https://spectrclean.by',
      openingHours: 'Mo-Sa 09:00-21:00',
    },
  }

  const tel = contacts.phone.replace(/[^+\d]/g, '')

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <main className="contacts-page">
        <div className="v2-container contacts-page__inner">

          <div className="contacts-page__hero">
            <p className="v2-eyebrow">Связаться с нами</p>
            <h1 className="contacts-page__title">Контакты</h1>
            <p className="contacts-page__sub">Ответим в течение 15 минут в рабочее время</p>
          </div>

          <div className="contacts-page__grid">

            <a href={`tel:${tel}`} className="contacts-card contacts-card--phone">
              <div className="contacts-card__icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.07 12a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 3 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </div>
              <div className="contacts-card__body">
                <span className="contacts-card__label">Телефон</span>
                <span className="contacts-card__value">{contacts.phone}</span>
              </div>
              <div className="contacts-card__arrow">→</div>
            </a>

            <a href={`mailto:${contacts.email}`} className="contacts-card">
              <div className="contacts-card__icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              </div>
              <div className="contacts-card__body">
                <span className="contacts-card__label">Email</span>
                <span className="contacts-card__value">{contacts.email}</span>
              </div>
              <div className="contacts-card__arrow">→</div>
            </a>

            <a href="https://t.me/Spectr_Cleaning_Bot" target="_blank" rel="noopener noreferrer" className="contacts-card contacts-card--tg">
              <div className="contacts-card__icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.17 13.526l-2.965-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.983.033z"/></svg>
              </div>
              <div className="contacts-card__body">
                <span className="contacts-card__label">Telegram</span>
              </div>
              <div className="contacts-card__arrow">→</div>
            </a>

            <a href="https://viber.me/375291869888" target="_blank" rel="noopener noreferrer" className="contacts-card contacts-card--viber">
              <div className="contacts-card__icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M11.977 0C5.489 0 .187 4.93.187 11.19c0 2.91 1.324 5.674 3.675 7.722-.2.72-.755 2.57-.971 3.43a.38.38 0 0 0 .55.41c1.49-.72 3.52-1.73 4.5-2.23.89.23 1.83.36 2.79.36h.04c6.43 0 11.67-4.93 11.67-11.19C22.45 4.93 17.21 0 10.77 0h-.02zm.04 2.08h.02c5.21 0 9.45 4.07 9.45 9.08 0 5.02-4.22 9.11-9.41 9.11h-.04c-.85 0-1.68-.12-2.47-.35a.41.41 0 0 0-.34.04c-.74.37-2.25 1.16-3.38 1.7.27-.99.59-2.06.73-2.55a.38.38 0 0 0-.13-.41c-2.04-1.72-3.23-4.09-3.23-6.64 0-5.01 4.24-9.08 9.45-9.08h.38zm-3.09 4.78c-.2 0-.36.02-.52.07-.36.11-.61.35-.74.72-.1.27-.14.58-.1.94.04.35.18.83.44 1.39.5 1.06 1.34 2.14 2.21 2.9a.38.38 0 0 0 .2.1c-.03.05-.1.19-.32.46-.36.47-.93 1.18-1.7 1.96a.38.38 0 0 0 0 .53.37.37 0 0 0 .53 0c.78-.79 1.36-1.51 1.73-1.99.24-.31.39-.53.47-.69.04-.08.06-.14.07-.18a.37.37 0 0 0 .24-.1c.78-.66 1.52-1.58 1.97-2.55.26-.55.38-1.02.38-1.42 0-.44-.14-.8-.4-1.05a1.2 1.2 0 0 0-.83-.3zm-.07.74c.07 0 .15.02.22.06.11.08.17.2.17.37 0 .23-.08.56-.26.95-.36.75-.95 1.51-1.58 2.05-.64-.54-1.24-1.31-1.58-2.03-.17-.36-.25-.67-.27-.9-.02-.22 0-.38.05-.5.05-.14.13-.22.26-.26.07-.02.16-.03.27-.03h.07c.04 0 .07.02.1.03.16.05.3.17.36.33.03.08.04.17.04.27 0 .13-.04.27-.1.4-.03.07-.02.15.04.2.06.06.15.07.22.03.18-.1.33-.26.42-.45.1-.21.14-.43.14-.65 0-.31-.11-.58-.31-.77-.2-.19-.48-.29-.78-.29-.05 0-.1 0-.15.02zm2.3 3.06c-.08 0-.16.04-.2.11-.04.07-.03.16.02.22.1.13.22.25.35.36.1.08.23.09.33.03.1-.06.14-.19.1-.3-.03-.08-.08-.16-.15-.23-.1-.1-.2-.19-.32-.27a.29.29 0 0 0-.13-.03z"/></svg>
              </div>
              <div className="contacts-card__body">
                <span className="contacts-card__label">Viber</span>
              </div>
              <div className="contacts-card__arrow">→</div>
            </a>

            <div className="contacts-card contacts-card--geo">
              <div className="contacts-card__icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <div className="contacts-card__body">
                <span className="contacts-card__label">Локация</span>
                <span className="contacts-card__value">{contacts.location}</span>
              </div>
            </div>

          </div>

          <div className="contacts-page__bottom">

            <div className="contacts-info-card">
              <h2 className="contacts-info-card__title">Режим работы</h2>
              <div className="contacts-info-card__rows">
                <div className="contacts-info-card__row">
                  <span>Пн — Сб</span>
                  <span className="contacts-info-card__val">9:00 — 21:00</span>
                </div>
                <div className="contacts-info-card__row">
                  <span>Вс</span>
                  <span className="contacts-info-card__val">выходной</span>
                </div>
              </div>
            </div>

            <div className="contacts-cta-card">
              <p className="contacts-cta-card__text">Нужна уборка? Рассчитаем стоимость за 15 минут</p>
              <Link href="/quote" className="v2-btn v2-btn--accent contacts-cta-card__btn">Получить расчёт</Link>
            </div>

          </div>
        </div>
      </main>
      <LeadCTA source="contacts-page" />
      <V2Footer />
    </>
  )
}
