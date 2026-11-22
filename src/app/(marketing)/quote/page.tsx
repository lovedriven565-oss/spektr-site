import type { Metadata } from 'next'
import LeadCTA from '@/platform-v2/components/LeadCTA'
import V2Footer from '@/platform-v2/components/V2Footer'
import { contact, telegramBotUrl } from '@/platform-v2/data/home'
import { generateBreadcrumbSchema } from '@/lib/seo'
import { Phone, MessageCircle, Clock, ShieldCheck, FileCheck } from 'lucide-react'

export const runtime = 'edge'

export const metadata: Metadata = {
  title: 'Рассчитать стоимость клининга — Спектр Клининг',
  description: 'Бесплатный расчёт стоимости клининга в Минске. Оставьте заявку — перезвоним за 15 минут, выезд специалиста бесплатно. Фиксируем цену в договоре.',
  alternates: { canonical: 'https://spectrclean.by/quote' },
  openGraph: {
    title: 'Рассчитать стоимость клининга — Спектр Клининг',
    description: 'Бесплатный расчёт стоимости клининга в Минске. Оставьте заявку — перезвоним за 15 минут, выезд специалиста бесплатно.',
    type: 'website',
    locale: 'ru_BY',
    siteName: 'Спектр Клининг',
    url: 'https://spectrclean.by/quote',
    images: [{ url: 'https://spectrclean.by/images/covers/hero-main.webp', width: 1200, height: 630, alt: 'Рассчитать стоимость клининга — Спектр Клининг' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Рассчитать стоимость клининга — Спектр Клининг',
    description: 'Бесплатный расчёт стоимости клининга в Минске. Перезвоним за 15 минут.',
    images: ['https://spectrclean.by/images/covers/hero-main.webp'],
  },
}

const trust = [
  { icon: Clock, text: 'Перезвоним за 15 минут' },
  { icon: ShieldCheck, text: 'Бесплатный выезд и оценка' },
  { icon: FileCheck, text: 'Фиксируем цену в договоре' },
]

export default function QuotePage({
  searchParams,
}: {
  searchParams?: { service?: string; segment?: string }
}) {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
    { name: 'Расчёт стоимости', url: 'https://spectrclean.by/quote' },
  ])

  const prefillService = typeof searchParams?.service === 'string'
    ? decodeURIComponent(searchParams.service)
    : undefined

  const defaultSegment =
    searchParams?.segment === 'home' || searchParams?.segment === 'business'
      ? searchParams.segment
      : undefined

  const tel = `tel:${contact.phone.replace(/[^+\d]/g, '')}`

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section className="v2-section" style={{ paddingTop: 'calc(76px + clamp(40px, 5vw, 80px))' }}>
        <div className="v2-container">
          <p className="v2-eyebrow">Расчёт стоимости</p>
          <h1 className="v2-display">Узнайте стоимость за 15 минут</h1>
          <p className="v2-lede" style={{ maxWidth: 640, marginTop: 16 }}>
            Оставьте заявку — менеджер перезвонит, уточнит детали и бесплатно приедет на объект.
            Финальную цену фиксируем в договоре. Никаких скрытых платежей.
          </p>

          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', gap: 24, flexWrap: 'wrap', marginTop: 32 }}>
            {trust.map((t) => (
              <li key={t.text} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 15, color: 'var(--v2-ink-soft)' }}>
                <t.icon size={18} strokeWidth={2} style={{ color: 'var(--v2-accent)' }} />
                {t.text}
              </li>
            ))}
          </ul>

          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 32 }}>
            <a href={tel} className="v2-btn v2-btn--solid">
              <Phone size={18} />
              {contact.phone}
            </a>
            <a href={telegramBotUrl} target="_blank" rel="noopener noreferrer" className="v2-btn v2-btn--ghost">
              <MessageCircle size={18} />
              Telegram
            </a>
          </div>
        </div>
      </section>
      <LeadCTA source="quote-page" defaultSegment={defaultSegment} prefillService={prefillService} />
      <V2Footer />
    </>
  )
}
