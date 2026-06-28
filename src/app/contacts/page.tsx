import type { Metadata } from 'next'
import Link from 'next/link'
import '@/platform-v2/styles/ContactsPage.css'
import V2Footer from '@/platform-v2/components/V2Footer'
import { contacts } from '@/content/site'
import { generateBreadcrumbSchema } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Контакты — Спектр Клининг | Минск',
  description: 'Свяжитесь со Спектр Клининг в Минске: телефон +375 29 186-98-88, email info@spectrclean.by, Telegram. Работаем с 2019 года, ИП Гущенков И.А., УНП 193209523.',
  keywords: ['контакты клининг Минск', 'телефон клининговой компании', 'Спектр Клининг контакты', 'заказать уборку Минск'],
  alternates: { canonical: 'https://spectrclean.by/contacts' },
  openGraph: {
    title: 'Контакты — Спектр Клининг | Минск',
    description: 'Свяжитесь со Спектр Клининг в Минске: телефон, email, Telegram. Работаем с 2019 года.',
    type: 'website',
    locale: 'ru_BY',
    siteName: 'Спектр Клининг',
    url: 'https://spectrclean.by/contacts',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Контакты — Спектр Клининг | Минск',
    description: 'Свяжитесь со Спектр Клининг в Минске: телефон, email, Telegram.',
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
      name: 'Спектр Клининг',
      telephone: '+375291869888',
      email: 'info@spectrclean.by',
      url: 'https://spectrclean.by',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Минск',
        addressRegion: 'Минская область',
        addressCountry: 'BY',
      },
      openingHours: 'Mo-Fr 09:00-18:00',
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

            <a href="https://t.me/Gushchenskov" target="_blank" rel="noopener noreferrer" className="contacts-card contacts-card--tg">
              <div className="contacts-card__icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.17 13.526l-2.965-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.983.033z"/></svg>
              </div>
              <div className="contacts-card__body">
                <span className="contacts-card__label">Telegram (личный)</span>
                <span className="contacts-card__value">@Gushchenskov</span>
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
                  <span>Пн — Пт</span>
                  <span className="contacts-info-card__val">9:00 — 18:00</span>
                </div>
                <div className="contacts-info-card__row">
                  <span>Сб — Вс</span>
                  <span className="contacts-info-card__val">по договорённости</span>
                </div>
              </div>
            </div>

            <div className="contacts-info-card">
              <h2 className="contacts-info-card__title">Реквизиты</h2>
              <div className="contacts-info-card__rows">
                <div className="contacts-info-card__row">
                  <span>Компания</span>
                  <span className="contacts-info-card__val">ИП Гущенков И.А.</span>
                </div>
                <div className="contacts-info-card__row">
                  <span>УНП</span>
                  <span className="contacts-info-card__val">193209523</span>
                </div>
                <div className="contacts-info-card__row">
                  <span>На рынке</span>
                  <span className="contacts-info-card__val">с 2019 года</span>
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
      <V2Footer />
    </>
  )
}
