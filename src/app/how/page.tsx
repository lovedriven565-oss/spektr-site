import type { Metadata } from 'next'
import Link from 'next/link'
import V2Footer from '@/platform-v2/components/V2Footer'
import LeadCTA from '@/platform-v2/components/LeadCTA'
import { workProcess } from '@/content/site'
import { generateBreadcrumbSchema } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Как мы работаем — процесс клининга | Спектр Клининг',
  description: 'Прозрачный процесс работы: заявка, бесплатный осмотр, уборка со своей техникой и химией, приёмка по чек-листу с фото-отчётом. Фиксируем цену в договоре.',
  alternates: { canonical: 'https://spectrclean.by/how' },
  openGraph: {
    title: 'Как мы работаем — процесс клининга | Спектр Клининг',
    description: 'Прозрачный процесс: заявка, бесплатный осмотр, уборка, приёмка по чек-листу с фото-отчётом.',
    type: 'website',
    locale: 'ru_BY',
    siteName: 'Спектр Клининг',
    url: 'https://spectrclean.by/how',
    images: [{ url: 'https://spectrclean.by/images/covers/hero-main.webp', width: 1200, height: 630, alt: 'Как мы работаем — Спектр Клининг' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Как мы работаем — процесс клининга | Спектр Клининг',
    description: 'Прозрачный процесс: заявка, осмотр, уборка, приёмка по чек-листу.',
    images: ['https://spectrclean.by/images/covers/hero-main.webp'],
  },
}

export default function HowPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
    { name: 'Как мы работаем', url: 'https://spectrclean.by/how' },
  ])

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'Как мы работаем — процесс клининга Спектр',
    description: 'Прозрачный процесс работы: от заявки до чистых помещений.',
    step: workProcess.steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.title,
      text: step.description,
    })),
  }

  return (
    <div className="v2-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <main className="v2-container v2-section">
        <h1 className="v2-h1">{workProcess.title}</h1>
        <p className="v2-lede">{workProcess.intro}</p>
        
        <div className="v2-content">
          {workProcess.steps.map((step, index) => (
            <div key={index} className="v2-step">
              <h2 className="v2-h2">{step.title}</h2>
              <p>{step.description}</p>
            </div>
          ))}
          
          <div className="v2-standards">
            <h2 className="v2-h2">{workProcess.techCardExample.title}</h2>
            <ul>
              {workProcess.techCardExample.lines.map((line, index) => (
                <li key={index}>{line}</li>
              ))}
            </ul>
          </div>

          <h2 className="v2-h2" style={{ marginTop: 40 }}>Что дальше?</h2>
          <p>Готовы начать? <Link href="/quote">Оставьте заявку</Link> — перезвоним за 15 минут и бесплатно приедем на осмотр объекта.</p>
          <p>Хотите узнать стоимость? Посмотрите наш <Link href="/prices">прайс-лист</Link> или изучите <Link href="/services">полный список услуг</Link>.</p>
          <p>Нужны примеры? Посмотрите <Link href="/portfolio">портфолио наших работ</Link> — реальные фото до и после.</p>
        </div>
      </main>
      <LeadCTA source="how-page" />
      <V2Footer />
    </div>
  )
}
