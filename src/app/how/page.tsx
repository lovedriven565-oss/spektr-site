import type { Metadata } from 'next'
import V2Footer from '@/platform-v2/components/V2Footer'
import V2Header from '@/platform-v2/components/V2Header'
import { workProcess } from '@/content/site'

export const metadata: Metadata = {
  title: 'Как мы работаем — Спектр Клининг',
  description: 'Процесс работы со Спектр Клининг: от заявки до чистых помещений.',
}

export default function HowPage() {
  return (
    <div className="v2-page">
      <V2Header />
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
        </div>
      </main>
      <V2Footer />
    </div>
  )
}
