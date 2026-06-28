import type { Metadata } from 'next'
import V2Footer from '@/platform-v2/components/V2Footer'
import { generateBreadcrumbSchema } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Политика конфиденциальности — Спектр Клининг',
  description: 'Политика конфиденциальности Спектр Клининг. Как мы обрабатываем и защищаем ваши персональные данные.',
  alternates: { canonical: 'https://spectrclean.by/privacy' },
  openGraph: {
    title: 'Политика конфиденциальности — Спектр Клининг',
    description: 'Как мы обрабатываем и защищаем ваши персональные данные.',
    type: 'website',
    locale: 'ru_BY',
    siteName: 'Спектр Клининг',
    url: 'https://spectrclean.by/privacy',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Политика конфиденциальности — Спектр Клининг',
    description: 'Как мы обрабатываем и защищаем ваши персональные данные.',
  },
}

export default function PrivacyPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
    { name: 'Политика конфиденциальности', url: 'https://spectrclean.by/privacy' },
  ])

  return (
    <div className="v2-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <main className="v2-container v2-section">
        <h1 className="v2-h1">Политика конфиденциальности</h1>
        <div className="v2-content">
          <p>Последнее обновление: 2024</p>
          
          <h2>1. Сбор информации</h2>
          <p>Мы собираем только необходимую информацию для предоставления наших услуг: имя, номер телефона, адрес объекта и детали заказа.</p>
          
          <h2>2. Использование информации</h2>
          <p>Ваши данные используются исключительно для связи с вами, обработки заказа и улучшения качества наших услуг.</p>
          
          <h2>3. Защита данных</h2>
          <p>Мы принимаем все необходимые меры для защиты вашей персональной информации от несанкционированного доступа.</p>
          
          <h2>4. Передача данных третьим лицам</h2>
          <p>Мы не передаем ваши персональные данные третьим лицам без вашего согласия, за исключением случаев, предусмотренных законодательством.</p>
          
          <h2>5. Ваши права</h2>
          <p>Вы имеете право запросить, изменить или удалить свои персональные данные. Для этого свяжитесь с нами по телефону или email.</p>
          
          <h2>6. Контакты</h2>
          <p>По всем вопросам, связанным с конфиденциальностью, обращайтесь:</p>
          <p>Телефон: +375 29 186-98-88</p>
          <p>Email: info@spectrclean.by</p>
        </div>
      </main>
      <V2Footer />
    </div>
  )
}
