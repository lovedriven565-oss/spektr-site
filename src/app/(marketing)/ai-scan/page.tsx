import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { Camera, ScanLine, ArrowUpRight, ShieldCheck, Zap, Scale, MessageCircle } from 'lucide-react'
import V2Footer from '@/platform-v2/components/V2Footer'
import { generateBreadcrumbSchema } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'CleanScan AI — ИИ-сканер пятен и составов | Спектр Клининг',
  description: 'Бесплатный Telegram-бот определяет тип пятна по фото и расшифровывает состав любого чистящего средства за 30 секунд. Без регистрации.',
  alternates: { canonical: 'https://spectrclean.by/ai-scan' },
  openGraph: {
    title: 'CleanScan AI — ИИ-сканер пятен и составов',
    description: 'Сфотографируйте пятно или этикетку — ИИ подскажет способ чистки и оценит безопасность состава за 30 секунд.',
    type: 'website',
    locale: 'ru_BY',
    siteName: 'Спектр Клининг',
    url: 'https://spectrclean.by/ai-scan',
  },
}

const BOT_URL = 'https://t.me/CleanScan_Ai_bot'

const features = [
  {
    icon: ScanLine,
    title: 'Сканер пятен',
    desc: 'Сфотографируйте загрязнение — бот определит тип пятна (кофе, жир, ржавчина, плесень…) и порекомендует безопасный способ выведения.',
  },
  {
    icon: ShieldCheck,
    title: 'Анализ состава средства',
    desc: 'Отправьте фото этикетки — бот расшифрует состав, оценит уровень токсичности и скажет, безопасно ли средство для детей и животных.',
  },
  {
    icon: Scale,
    title: 'Сравнение двух средств',
    desc: 'Отправьте фото двух этикеток — бот сравнит составы и скажет, какое средство безопаснее и почему. Без рекламы и аффилиации с брендами.',
  },
  {
    icon: Zap,
    title: 'Ответ за 30 секунд',
    desc: 'Никаких звонков и ожиданий. ИИ анализирует фото мгновенно и присылает готовый вердикт прямо в Telegram.',
  },
]

const steps = [
  { num: '1', text: 'Откройте бота в Telegram по кнопке ниже' },
  { num: '2', text: 'Отправьте фото пятна или этикетки средства' },
  { num: '3', text: 'Получите вердикт и рекомендацию за 30 секунд' },
]

export default function AIScanPage() {
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
    { name: 'CleanScan AI', url: 'https://spectrclean.by/ai-scan' },
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      {/* Hero */}
      <section style={{ paddingTop: 'calc(76px + clamp(40px, 5vw, 80px))', paddingBottom: 'clamp(40px, 5vw, 80px)', background: 'var(--v2-canvas)', borderBottom: '1px solid var(--v2-hairline)' }}>
        <div className="v2-container">
          <nav style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 500, marginBottom: 48, color: 'var(--v2-muted)' }}>
            <Link href="/" style={{ color: 'var(--v2-muted)', textDecoration: 'none' }}>Главная</Link>
            <span style={{ color: 'var(--v2-faint)' }}>/</span>
            <span style={{ color: 'var(--v2-ink-soft)' }}>CleanScan AI</span>
          </nav>

          <div style={{ display: 'grid', gridTemplateColumns: 'clamp(300px, 55%, 640px) 1fr', gap: 'clamp(40px, 8vw, 100px)', alignItems: 'center' }}>
            <div>
              <span className="v2-eyebrow" style={{ color: 'var(--v2-accent)', marginBottom: 16, display: 'block' }}>
                <ScanLine size={14} style={{ display: 'inline', marginRight: 6, verticalAlign: 'middle' }} />
                Бесплатный ИИ-сканер
              </span>
              <h1 style={{ fontSize: 'clamp(36px, 5vw, 60px)', lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: 24 }}>
                Определяет пятна и составы по фото за 30 секунд
              </h1>
              <p className="v2-lede" style={{ marginBottom: 40 }}>
                CleanScan AI — Telegram-бот на базе Gemini AI. Сфотографируйте загрязнение или этикетку средства — бот подскажет способ чистки и оценит безопасность состава.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                <a
                  href={BOT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v2-btn v2-btn--solid"
                >
                  <Camera size={18} />
                  Открыть в Telegram
                  <ArrowUpRight size={16} />
                </a>
                <span style={{ fontSize: 14, color: 'var(--v2-muted)', fontWeight: 500 }}>Бесплатно · без регистрации</span>
              </div>
            </div>

            <div style={{ position: 'relative', aspectRatio: '3/4', borderRadius: 'var(--v2-radius-lg)', overflow: 'hidden', background: '#0a0f1e', maxHeight: 420 }}>
              <Image
                src="/images/bot-tg-primer.webp"
                alt="Пример работы CleanScan AI в Telegram"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                style={{ objectFit: 'contain', padding: 16 }}
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="v2-section" style={{ background: 'var(--v2-canvas)' }}>
        <div className="v2-container">
          <header style={{ textAlign: 'center', marginBottom: 56 }}>
            <p className="v2-eyebrow" style={{ marginBottom: 12 }}>Как это работает</p>
            <h2 className="v2-h2">Три шага до ответа</h2>
          </header>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, maxWidth: 800, margin: '0 auto' }}>
            {steps.map((s) => (
              <div key={s.num} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 16 }}>
                <span style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--v2-accent)', color: 'var(--v2-accent-ink)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 700, flexShrink: 0 }}>
                  {s.num}
                </span>
                <p style={{ fontSize: 15, fontWeight: 500, lineHeight: 1.5 }}>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="v2-section" style={{ background: 'var(--v2-surface)' }}>
        <div className="v2-container">
          <header style={{ textAlign: 'center', marginBottom: 56 }}>
            <p className="v2-eyebrow" style={{ marginBottom: 12 }}>Возможности</p>
            <h2 className="v2-h2">Что умеет CleanScan AI</h2>
          </header>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
            {features.map((f) => (
              <div key={f.title} className="v2-card" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 16 }}>
                <span style={{ color: 'var(--v2-accent)' }}>
                  <f.icon size={28} strokeWidth={1.5} />
                </span>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--v2-ink)' }}>{f.title}</h3>
                <p style={{ fontSize: 15, lineHeight: 1.6, color: 'var(--v2-ink-soft)' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="v2-section" style={{ background: '#0a0f1e' }}>
        <div className="v2-container" style={{ textAlign: 'center', maxWidth: 640 }}>
          <MessageCircle size={40} strokeWidth={1.5} style={{ color: 'rgba(255,255,255,0.4)', marginBottom: 24 }} />
          <h2 className="v2-h2" style={{ color: '#fff', marginBottom: 16 }}>Попробуйте прямо сейчас</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 17, lineHeight: 1.7, marginBottom: 40 }}>
            Бесплатно. Без регистрации. Только Telegram. До 3 сканирований в сутки на одного пользователя.
          </p>
          <a
            href={BOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="v2-btn v2-btn--accent"
          >
            <Camera size={18} />
            Открыть @CleanScan_Ai_bot
            <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      <V2Footer />
    </>
  )
}
