'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import type { ServiceFAQ } from '@/content/serviceLandings'

interface ServiceFaqSectionProps {
  faq: ServiceFAQ[]
}

export default function ServiceFaqSection({ faq }: ServiceFaqSectionProps) {
  const [open, setOpen] = useState<number | null>(0)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <section className="v2-faq v2-section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="v2-container v2-faq__inner">
        <header className="v2-faq__head">
          <p className="v2-eyebrow">Часто спрашивают</p>
          <h2 className="v2-h2">Вопросы об услуге</h2>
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
