'use client'

import '../styles/Faq.css'
import { useState } from 'react'
import { Plus } from 'lucide-react'
import type { ServiceFAQ } from '@/content/serviceLandings'

interface ServiceFaqSectionProps {
  faq: ServiceFAQ[]
  eyebrow?: string
  title?: string
}

export default function ServiceFaqSection({ faq, eyebrow = 'Часто спрашивают', title = 'Вопросы об услуге' }: ServiceFaqSectionProps) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="v2-faq v2-section">
      <div className="v2-container v2-faq__inner">
        <header className="v2-faq__head">
          <p className="v2-eyebrow">{eyebrow}</p>
          <h2 className="v2-h2">{title}</h2>
        </header>

        <div className="v2-faq__list">
          {faq.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className="v2-faq__item" data-open={isOpen}>
                <button
                  className="v2-faq__q"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span>{f.q}</span>
                  <Plus className="v2-faq__icon" size={20} />
                </button>
                <div className="v2-faq__a" hidden={!isOpen}>
                  <p>{f.a}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
