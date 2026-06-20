import '../styles/Principles.css'
import { FileSignature, Leaf, ClipboardCheck } from 'lucide-react'
import { principles } from '../data/home'

const icons = [FileSignature, Leaf, ClipboardCheck]

export default function Principles() {
  return (
    <section className="v2-principles v2-section">
      <div className="v2-container">
        <header className="v2-principles__head">
          <p className="v2-eyebrow">Почему Спектр</p>
          <h2 className="v2-h2">
            Один стандарт качества — для бизнеса и для дома
          </h2>
        </header>

        <div className="v2-principles__grid">
          {principles.map((p, i) => {
            const Icon = icons[i] ?? FileSignature
            return (
              <article key={p.title} className="v2-principles__item">
                <span className="v2-principles__icon">
                  <Icon size={20} strokeWidth={1.8} />
                </span>
                <span className="v2-principles__num">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="v2-principles__title">{p.title}</h3>
                <p className="v2-principles__text">{p.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
