import type { Metadata } from 'next'
import Link from 'next/link'
import V2Footer from '@/platform-v2/components/V2Footer'
import { contacts, siteConfig } from '@/content/site'
import { generateBreadcrumbSchema, generateFAQSchema } from '@/lib/seo'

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

  const faqItems = [
    { q: 'В каком районе Минска вы работаете?', a: 'Мы работаем по всему Минску и Минскому району. Область — по согласованию. Выезд специалиста на объект бесплатный.' },
    { q: 'Как быстро вы приезжаете на объект?', a: 'Менеджер перезванивает в течение 15 минут после заявки. Выезд на объект для оценки — в течение 24 часов.' },
    { q: 'Работаете ли вы с юридическими лицами?', a: 'Да, мы работаем по договору с юридическими лицами и ИП. Предоставляем все закрывающие документы (без НДС).' },
    { q: 'Можно ли заказать уборку на выходных?', a: 'Да, мы работаем по договорённости в выходные дни. Ночные смены — для коммерческих объектов, чтобы не мешать работе.' },
  ]

  const faqSchema = generateFAQSchema(faqItems)

  return (
    <div className="v2-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <main className="v2-container v2-section">
        <h1 className="v2-h1">Контакты</h1>
        <div className="v2-content">
          <h2 className="v2-h2">{siteConfig.name}</h2>
          <p><strong>Телефон:</strong> <a href={`tel:${contacts.phone.replace(/[^+\d]/g, '')}`}>{contacts.phone}</a></p>
          <p><strong>Email:</strong> <a href={`mailto:${contacts.email}`}>{contacts.email}</a></p>
          <p><strong>Локация:</strong> {contacts.location}</p>
          <p><strong>Telegram:</strong> <a href={siteConfig.Telegram} target="_blank" rel="noopener noreferrer">@Spektr_clean</a></p>

          <h2 className="v2-h2">Режим работы</h2>
          <p>Пн-Пт: 9:00 - 18:00</p>
          <p>Сб-Вс: по договоренности</p>

          <h2 className="v2-h2">Реквизиты</h2>
          <p><strong>ИП Гущенков Иван Александрович</strong></p>
          <p>УНП 193209523</p>
          <p>Работаем с 2019 года</p>

          <h2 className="v2-h2">Как заказать</h2>
          <p>Оставьте заявку на сайте или позвоните нам. Менеджер перезвонит в течение 15 минут, уточнит площадь и детали объекта. Выезд специалиста для оценки — бесплатно в течение 24 часов.</p>
          <p>Также вы можете оформить заявку через <Link href="/quote">форму расчёта стоимости</Link> или выбрать нужную <Link href="/services">услугу</Link> из нашего прайс-листа.</p>

          <h2 className="v2-h2">Кому мы помогаем</h2>
          <p>Мы обслуживаем офисы, торговые центры, склады, производственные помещения, а также частные квартиры и дома. Подробнее смотрите на страницах <Link href="/business">клининг для бизнеса</Link> и <Link href="/home">клининг для дома</Link>.</p>

          <h2 className="v2-h2">Частые вопросы</h2>
          <div className="v2-faq">
            {faqItems.map((item, i) => (
              <div key={i} className="v2-faq__item">
                <h3 className="v2-faq__q">{item.q}</h3>
                <p className="v2-faq__a">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <V2Footer />
    </div>
  )
}
