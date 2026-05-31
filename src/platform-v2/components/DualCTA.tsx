import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { worlds } from '../data/home'

export default function DualCTA() {
  return (
    <section className="v2-dual v2-section">
      <div className="v2-container">
        <div className="v2-dual__inner">
          <h2 className="v2-h2 v2-dual__title">
            Узнайте стоимость за 15 минут
          </h2>
          <p className="v2-lede v2-dual__sub">
            Выберите ваш сценарий — мы подготовим расчёт и бесплатный выезд
            специалиста на объект.
          </p>
          <div className="v2-dual__actions">
            {worlds.map((w) => (
              <Link
                key={w.id}
                href={w.href}
                className={`v2-dual__btn v2-${w.id}`}
                data-world={w.id}
              >
                <span>{w.cta}</span>
                <ArrowUpRight size={20} />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
