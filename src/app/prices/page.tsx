import type { Metadata } from 'next'
import V2Footer from '@/platform-v2/components/V2Footer'
import { prices } from '@/content/site'
import PriceCalcTabs from '@/platform-v2/components/PriceCalcTabs'
import { generateBreadcrumbSchema } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Цены на клининг в Минске — прайс-лист | Спектр Клининг',
  description: 'Актуальные цены на клининговые услуги в Минске: контрактный клининг от 3.80 BYN/м², генеральная уборка от 6 BYN/м², мойка окон от 3 BYN/м². Фиксируем стоимость в договоре.',
  keywords: ['цены клининг Минск', 'прайс клининг', 'стоимость уборки', 'цена генеральной уборки', 'цена мойки окон', 'клининг цены Беларусь'],
  alternates: { canonical: 'https://spectrclean.by/prices' },
  openGraph: {
    title: 'Цены на клининг в Минске — прайс-лист | Спектр Клининг',
    description: 'Актуальные цены на клининговые услуги в Минске: контрактный клининг от 3.80 BYN/м², генеральная уборка от 6 BYN/м².',
    type: 'website',
    locale: 'ru_BY',
    siteName: 'Спектр Клининг',
    url: 'https://spectrclean.by/prices',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Цены на клининг в Минске — прайс-лист | Спектр Клининг',
    description: 'Актуальные цены на клининговые услуги в Минске. Фиксируем стоимость в договоре.',
  },
}

export default function PricesPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
    { name: 'Цены', url: 'https://spectrclean.by/prices' },
  ])

  return (
    <div className="v2-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <main className="v2-container v2-section">
        <h1 className="v2-h1">Цены</h1>
        <div className="v2-content">
          <p className="v2-lede">{prices.disclaimer}</p>
                    <p>{prices.explanation}</p>
          <p className="v2-note">{prices.note}</p>
          
          <table className="v2-table">
            <thead>
              <tr>
                <th>Категория</th>
                <th>Услуга</th>
                <th>Единица</th>
                <th>Цена</th>
                <th>Примечание</th>
              </tr>
            </thead>
            <tbody>
              {prices.items.map((item, index) => (
                <tr key={index}>
                  <td>{item.category}</td>
                  <td>{item.service}</td>
                  <td>{item.unit}</td>
                  <td>{item.price}</td>
                  <td>{item.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
      <PriceCalcTabs />
      <V2Footer />
    </div>
  )
}
