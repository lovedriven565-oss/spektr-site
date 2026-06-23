import type { Metadata } from 'next'
import V2Footer from '@/platform-v2/components/V2Footer'
import V2Header from '@/platform-v2/components/V2Header'
import { prices } from '@/content/site'
import PriceCalcTabs from '@/platform-v2/components/PriceCalcTabs'

export const metadata: Metadata = {
  title: 'Цены — Спектр Клининг',
  description: 'Цены на клининговые услуги в Минске. Контрактный клининг, генеральная уборка, послестроительная уборка.',
}

export default function PricesPage() {
  return (
    <div className="v2-page">
      <V2Header />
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
