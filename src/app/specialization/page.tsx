import type { Metadata } from 'next'
import V2Footer from '@/platform-v2/components/V2Footer'
import V2Header from '@/platform-v2/components/V2Header'
import { specializations } from '@/content/site'

export const metadata: Metadata = {
  title: 'Специализации — Спектр Клининг',
  description: 'Специализированные услуги клининга: пищевое производство, серверные, промышленные объекты.',
}

export default function SpecializationPage() {
  return (
    <div className="v2-page">
      <V2Header />
      <main className="v2-container v2-section">
        <h1 className="v2-h1">Специализации</h1>
        <div className="v2-content">
          <p className="v2-lede">Мы специализируемся на сложных объектах с особыми требованиями к чистоте и безопасности.</p>
          
          <div className="v2-grid">
            {specializations.map((spec) => (
              <div key={spec.id} className="v2-card">
                <h2 className="v2-h2">{spec.title}</h2>
                <p>{spec.description}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <V2Footer />
    </div>
  )
}
