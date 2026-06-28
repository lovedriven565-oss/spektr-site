import type { Metadata } from 'next'
import V2Footer from '@/platform-v2/components/V2Footer'
import { generateBreadcrumbSchema } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Условия использования — Спектр Клининг',
  description: 'Условия использования сайта и услуг Спектр Клининг. Правила оказания услуг, оплата, гарантии, ответственность.',
  alternates: { canonical: 'https://spectrclean.by/terms' },
  openGraph: {
    title: 'Условия использования — Спектр Клининг',
    description: 'Условия использования сайта и услуг Спектр Клининг.',
    type: 'website',
    locale: 'ru_BY',
    siteName: 'Спектр Клининг',
    url: 'https://spectrclean.by/terms',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Условия использования — Спектр Клининг',
    description: 'Условия использования сайта и услуг Спектр Клининг.',
  },
}

export default function TermsPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
    { name: 'Условия использования', url: 'https://spectrclean.by/terms' },
  ])

  return (
    <div className="v2-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <main className="v2-container v2-section">
        <h1 className="v2-h1">Условия использования</h1>
        <div className="v2-content">
          <p>Последнее обновление: 2024</p>
          
          <h2>1. Общие положения</h2>
          <p>Используя сайт spectrclean.by, вы соглашаетесь с настоящими условиями использования.</p>
          
          <h2>2. Услуги</h2>
          <p>Мы предоставляем профессиональные клининговые услуги в Минске и Минском районе. Окончательная стоимость услуг определяется после бесплатного выезда специалиста на объект.</p>
          
          <h2>3. Оплата</h2>
          <p>Оплата производится после приемки работы. Для юридических лиц работаем по договору без НДС.</p>
          
          <h2>4. Гарантии</h2>
          <p>Мы предоставляем гарантию на уборку 24 часов для частных клиентов. Если качество работы не соответствует стандартам, мы переделаем работу бесплатно.</p>
          
          <h2>5. Ответственность</h2>
          <p>Мы несем материальную ответственность за сохранность вашего имущества. В случае повреждения по нашей вине, мы компенсируем ущерб.</p>
          
          <h2>6. Отмена заказа</h2>
          <p>Вы можете отменить заказ не менее чем за 24 часа до назначенного времени без штрафных санкций.</p>
          
          <h2>7. Контакты</h2>
          <p>По всем вопросам обращайтесь:</p>
          <p>Телефон: +375 29 186-98-88</p>
          <p>Email: info@spectrclean.by</p>
        </div>
      </main>
      <V2Footer />
    </div>
  )
}
