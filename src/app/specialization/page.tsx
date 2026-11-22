import type { Metadata } from 'next'
import Link from 'next/link'
import V2Footer from '@/platform-v2/components/V2Footer'
import LeadCTA from '@/platform-v2/components/LeadCTA'
import { specializations } from '@/content/site'
import { generateBreadcrumbSchema } from '@/lib/seo'

const specDetails: Record<string, { price: string; features: string[]; relatedSlug?: string }> = {
  food: {
    price: 'от 4.50 BYN/м²',
    features: [
      'Цветовая кодировка инвентаря по зонам (сырьё, готовка, упаковка)',
      'Химия с пищевыми допусками и сертификатами HACCP',
      'Дезинфекция поверхностей по графику',
      'Документация для проверок СанПиН',
    ],
    relatedSlug: 'uborka-skladov',
  },
  server: {
    price: 'от 250 BYN/выезд',
    features: [
      'Антистатические средства и HEPA-фильтры',
      'Обеспыливание стоек, кабельных каналов и фальшполов',
      'Работа в чистой зоне без нарушения температурного режима',
      'Ночные смены — без простоя оборудования',
    ],
  },
  industrial: {
    price: 'от 1.10 BYN/м²',
    features: [
      'Механизированная уборка роторными и райдерными машинами',
      'Удаление ГСМ, масел и технических загрязнений',
      'Обеспыливание высотных конструкций и стеллажей',
      'Ночные смены — производство не останавливается',
    ],
    relatedSlug: 'uborka-parkingov',
  },
}

export const metadata: Metadata = {
  title: 'Специализации клининга — пищевое производство, серверные, промышленность | Спектр Клининг',
  description: 'Специализированный клининг в Минске: уборка пищевых производств по HACCP, обеспыливание серверных с антистатикой, промышленный клининг складов и заводов. Договор, фото-отчёты.',
  alternates: { canonical: 'https://spectrclean.by/specialization' },
  openGraph: {
    title: 'Специализации клининга — пищевое производство, серверные, промышленность | Спектр Клининг',
    description: 'Специализированный клининг в Минске: пищевые производства, серверные, промышленные объекты. Договор, фото-отчёты.',
    type: 'website',
    locale: 'ru_BY',
    siteName: 'Спектр Клининг',
    url: 'https://spectrclean.by/specialization',
    images: [{ url: 'https://spectrclean.by/images/covers/b2b-header.webp', width: 1200, height: 630, alt: 'Специализации клининга — Спектр Клининг' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Специализации клининга | Спектр Клининг',
    description: 'Специализированный клининг: пищевые производства, серверные, промышленные объекты.',
    images: ['https://spectrclean.by/images/covers/b2b-header.webp'],
  },
}

export default function SpecializationPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
    { name: 'Специализации', url: 'https://spectrclean.by/specialization' },
  ])

  return (
    <div className="v2-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <main className="v2-container v2-section">
        <h1 className="v2-h1">Специализации</h1>
        <div className="v2-content">
          <p className="v2-lede">Мы специализируемся на сложных объектах с особыми требованиями к чистоте и безопасности. Каждая специализация — это отдельный технологический процесс, обученный персонал и сертифицированная химия.</p>

          <div className="v2-grid">
            {specializations.map((spec) => {
              const details = specDetails[spec.id]
              return (
                <div key={spec.id} className="v2-card">
                  <h2 className="v2-h2">{spec.title}</h2>
                  <p>{spec.description}</p>
                  {details && (
                    <>
                      <p style={{ marginTop: 12, fontWeight: 600, color: 'var(--v2-accent)' }}>{details.price}</p>
                      <ul style={{ marginTop: 12, paddingLeft: 20 }}>
                        {details.features.map((f) => (
                          <li key={f} style={{ marginBottom: 6 }}>{f}</li>
                        ))}
                      </ul>
                      {details.relatedSlug && (
                        <Link href={`/services/${details.relatedSlug}`} style={{ display: 'inline-block', marginTop: 12, fontWeight: 500 }}>
                          Подробнее →
                        </Link>
                      )}
                    </>
                  )}
                </div>
              )
            })}
          </div>

          <h2 className="v2-h2" style={{ marginTop: 40 }}>Почему доверяют нам</h2>
          <ul>
            <li><strong>Опыт с 2019 года</strong> — более 350 клиентов, 150 000+ м² убранных площадей</li>
            <li><strong>Договор и материальная ответственность</strong> — фиксируем цену, несём ответственность за имущество</li>
            <li><strong>Фото-отчёты</strong> — цифровая отчётность по чек-листу после каждой смены</li>
            <li><strong>Своё оборудование</strong> — профессиональные пылесосы с HEPA-фильтрами, роторные и райдерные машины</li>
          </ul>

          <p style={{ marginTop: 24 }}>
            Посмотрите наши <Link href="/portfolio">примеры работ</Link> или <Link href="/quote">закажите бесплатный расчёт</Link> стоимости для вашего объекта.
          </p>
        </div>
      </main>
      <LeadCTA source="specialization-page" defaultSegment="business" />
      <V2Footer />
    </div>
  )
}
