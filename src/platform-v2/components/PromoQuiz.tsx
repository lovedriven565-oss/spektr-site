'use client'

import '../styles/Promotions.css'
import { useState } from 'react'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { quizOptions, promotions, type Promotion } from '../data/promotions'

interface PromoQuizProps {
  onResult: (promotion: Promotion) => void
}

/**
 * Deterministic 1-step "quiz" — no randomness, no lead-gate.
 * Picks a matching offer based on the answer and hands it to the parent,
 * which highlights the card and prefills the lead form.
 */
export default function PromoQuiz({ onResult }: PromoQuizProps) {
  const [result, setResult] = useState<Promotion | null>(null)

  const choose = (tag: (typeof quizOptions)[number]['tag']) => {
    const match = promotions.find((p) => p.tag === tag)
    if (!match) return
    setResult(match)
    onResult(match)
  }

  const reset = () => setResult(null)

  return (
    <div className="v2-promo-quiz" aria-label="Подбор акции">
      <p className="v2-promo-quiz__label">Что вам нужно?</p>

      {!result ? (
        <div className="v2-promo-quiz__options" role="group" aria-label="Тип уборки">
          {quizOptions.map((o) => (
            <button
              key={o.tag}
              type="button"
              className="v2-promo-quiz__option"
              onClick={() => choose(o.tag)}
            >
              <span className="v2-promo-quiz__option-title">{o.label}</span>
              <span className="v2-promo-quiz__option-hint">{o.hint}</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="v2-promo-quiz__result">
          <p className="v2-promo-quiz__result-lede">Подходящее предложение:</p>
          <p className="v2-promo-quiz__result-title">
            {result.title} <span className="v2-promo-quiz__result-discount">{result.discount}</span>
          </p>
          <div className="v2-promo-quiz__result-actions">
            <a href={`#promo-${result.id}`} className="v2-btn v2-btn--accent">
              Смотреть условия
              <ArrowRight size={16} />
            </a>
            <button type="button" className="v2-promo-quiz__reset" onClick={reset}>
              <RotateCcw size={14} />
              Выбрать другое
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
