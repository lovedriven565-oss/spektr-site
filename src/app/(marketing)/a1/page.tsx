import type { Metadata } from 'next'
import LeadCTA from '@/platform-v2/components/LeadCTA'
import V2Footer from '@/platform-v2/components/V2Footer'
import Reveal from '@/platform-v2/components/Reveal'
import { generateBreadcrumbSchema } from '@/lib/seo'
import { Smartphone, CheckCircle, Sparkles, Sofa } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Эксклюзивная скидка −15% для абонентов А1 | Спектр Клининг',
  description:
    'Специальное предложение для абонентов A1: скидка −15% на генеральную уборку квартир и химчистку мягкой мебели по промокоду A1SPEKTR.',
  // Hidden partner landing: reachable only via the direct link from A1 campaigns.
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://spectrclean.by/a1' },
  openGraph: {
    title: 'Эксклюзивная скидка −15% для абонентов А1',
    description:
      'Скидка −15% на генеральную уборку и химчистку мягкой мебели по промокоду A1SPEKTR.',
    type: 'website',
    locale: 'ru_BY',
    siteName: 'Спектр Клининг',
    url: 'https://spectrclean.by/a1',
    images: [{ url: 'https://spectrclean.by/images/generalnaya-uborka-kuhnya.webp', width: 1200, height: 630, alt: 'Скидка −15% для абонентов А1' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Эксклюзивная скидка −15% для абонентов А1',
    description: 'Скидка −15% на уборку и химчистку по промокоду A1SPEKTR.',
    images: ['https://spectrclean.by/images/generalnaya-uborka-kuhnya.webp'],
  },
}

const benefits = [
  'Скидка −15% на генеральную уборку квартиры или дома',
  'Скидка −15% на выездную химчистку диванов, кресел и матрасов',
  'Промокод A1SPEKTR действует при заказе от 200 BYN',
  'Не суммируется с другими акциями и подарками сайта',
]

export default function A1Page() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
    { name: 'Акция для абонентов А1', url: 'https://spectrclean.by/a1' },
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section
        className="v2-section"
        style={{ paddingTop: 'calc(76px + clamp(40px, 5vw, 80px))', paddingBottom: 'clamp(40px, 5vw, 64px)' }}
      >
        <div className="v2-container" style={{ maxWidth: 720 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
            <Smartphone size={18} strokeWidth={2} style={{ color: 'var(--v2-accent)' }} />
            <p className="v2-eyebrow" style={{ margin: 0 }}>Эксклюзивно для абонентов А1</p>
          </div>
          <h1 className="v2-display" style={{ marginBottom: 20 }}>
            Скидка −15% на уборку и химчистку
          </h1>
          <p className="v2-lede" style={{ marginBottom: 32, color: 'var(--v2-ink-soft)' }}>
            Специальное партнёрское предложение. Укажите промокод <strong>A1SPEKTR</strong> при оформлении заявки —
            и получите скидку 15% на генеральную уборку или химчистку мягкой мебели.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 14,
              marginBottom: 32,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 14,
                padding: 22,
                borderRadius: 16,
                background: 'var(--v2-surface)',
                border: '1px solid var(--v2-hairline)',
              }}
            >
              <Sparkles size={28} strokeWidth={1.8} style={{ color: 'var(--v2-accent)', flexShrink: 0 }} />
              <div>
                <p style={{ fontWeight: 600, margin: '0 0 6px' }}>Генеральная уборка</p>
                <p style={{ fontSize: 14, color: 'var(--v2-ink-soft)', margin: 0 }}>
                  Квартиры и дома от 6 BYN/м² — с −15% по промокоду.
                </p>
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 14,
                padding: 22,
                borderRadius: 16,
                background: 'var(--v2-surface)',
                border: '1px solid var(--v2-hairline)',
              }}
            >
              <Sofa size={28} strokeWidth={1.8} style={{ color: 'var(--v2-accent)', flexShrink: 0 }} />
              <div>
                <p style={{ fontWeight: 600, margin: '0 0 6px' }}>Химчистка мебели</p>
                <p style={{ fontSize: 14, color: 'var(--v2-ink-soft)', margin: 0 }}>
                  Диваны, кресла и матрасы с выездом на дом.
                </p>
              </div>
            </div>
          </div>

          <ul
            style={{
              listStyle: 'none',
              padding: 0,
              margin: '0 0 36px',
              display: 'grid',
              gap: 12,
            }}
          >
            {benefits.map((b) => (
              <li key={b} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 15, color: 'var(--v2-ink)' }}>
                <CheckCircle size={18} strokeWidth={2} style={{ color: 'var(--v2-accent)' }} />
                {b}
              </li>
            ))}
          </ul>

          <p
            style={{
              fontSize: 13,
              color: 'var(--v2-muted)',
              borderTop: '1px solid var(--v2-hairline)',
              paddingTop: 20,
              margin: 0,
            }}
          >
            Скидка предоставляется при оформлении заказа от 200 BYN и не суммируется с другими акциями,
            подарками и скидками сайта. Промокод действует до момента окончания партнёрской кампании.
          </p>
        </div>
      </section>

      <Reveal>
        <LeadCTA
          source="a1-landing"
          prefillService="Скидка −15% для абонентов А1 (A1SPEKTR)"
          prefillPromo="A1SPEKTR"
        />
      </Reveal>

      <V2Footer />
    </>
  )
}
