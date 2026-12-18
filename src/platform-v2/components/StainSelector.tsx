'use client'

import '../styles/StainSelector.css'
import { useEffect, useState } from 'react'
import { Wrench, Sparkles } from 'lucide-react'
import { responsiveSrcSet } from '@/lib/responsive'

interface StainType {
  id: string
  label: string
  emoji: string
  color: string
  method: string
}

const STAINS: StainType[] = [
  {
    id: 'wine',
    label: 'Вино',
    emoji: '🍷',
    color: '#7c1d3f',
    method: 'Энзимный пре-спрей расщепляет пигмент, затем горячая экстракция 95°C вымывает его из глубины ворса, а не размазывает по поверхности.',
  },
  {
    id: 'zelenka',
    label: 'Зелёнка',
    emoji: '🧪',
    color: '#0d9488',
    method: 'Точечный окислительный пятновыводитель нейтрализует краситель — без отбеливания и повреждения структуры ткани вокруг пятна.',
  },
  {
    id: 'marker',
    label: 'Маркер',
    emoji: '🖊️',
    color: '#1e3a8a',
    method: 'Растворитель на спиртовой основе точечно снимает несмываемый пигмент, зона довыводится общим пре-спреем вместе с остальной поверхностью.',
  },
  {
    id: 'slime',
    label: 'Слайм',
    emoji: '🟢',
    color: '#65a30d',
    method: 'Полимерная масса охлаждается и удаляется механически, затем обезжиривающий пре-спрей убирает липкие остатки из ворса.',
  },
  {
    id: 'grease',
    label: 'Жир',
    emoji: '🍔',
    color: '#92400e',
    method: 'Щелочной обезжириватель разрушает жировую плёнку, горячая экстракция вымывает остатки под давлением.',
  },
]

const AUTOPLAY_MS = 4200

export default function StainSelector() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [playKey, setPlayKey] = useState(0)
  const [interacted, setInteracted] = useState(false)

  const active = STAINS[activeIndex]

  useEffect(() => {
    if (interacted) return
    const id = setInterval(() => {
      setActiveIndex((i) => (i + 1) % STAINS.length)
      setPlayKey((k) => k + 1)
    }, AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [interacted])

  const select = (index: number) => {
    setInteracted(true)
    setActiveIndex(index)
    setPlayKey((k) => k + 1)
  }

  const goToCta = () => {
    const el = document.getElementById('cta')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    else window.location.hash = 'cta'
  }

  return (
    <section className="v2-stain v2-section" aria-label="Определитель пятен">
      <div className="v2-container">
        <header className="v2-stain__head">
          <p className="v2-eyebrow">Определитель пятен</p>
          <h2 className="v2-h2">Какое у вас пятно? Покажем, как выводим</h2>
          <p className="v2-lede v2-stain__lede">
            Выберите тип загрязнения — увидите технологию удаления, которую применит наш технолог.
          </p>
        </header>

        <div className="v2-stain__layout">
          <div className="v2-stain__tabs" role="tablist" aria-label="Тип пятна">
            {STAINS.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={activeIndex === i}
                className="v2-stain__tab"
                data-active={activeIndex === i}
                onClick={() => select(i)}
              >
                <span className="v2-stain__tab-emoji" aria-hidden="true">{s.emoji}</span>
                {s.label}
              </button>
            ))}
          </div>

          <div className="v2-stain__demo">
            <div className="v2-stain__stage" key={playKey} aria-label={`Пятно: ${active.label} — до и после`}>
              <div className="v2-stain__base" aria-hidden="true">
                <img
                  src="/images/himchistka-kovrolina.webp"
                  srcSet={responsiveSrcSet('/images/himchistka-kovrolina.webp')}
                  alt="Пример чистого ковролина после химчистки"
                  sizes="(max-width: 860px) 100vw, 55vw"
                  loading="lazy"
                  decoding="async"
                  className="v2-stain__photo v2-fill-img"
                />
              </div>
              <div
                className="v2-stain__dirty"
                aria-hidden="true"
                style={{ ['--stain-color' as string]: active.color }}
              >
                <span className="v2-stain__blot" />
              </div>
              <span className="v2-stain__sweep" aria-hidden="true" />
              <span className="v2-stain__tag v2-stain__tag--before">До</span>
              <span className="v2-stain__tag v2-stain__tag--after">После</span>
            </div>

            <div className="v2-stain__info">
              <p className="v2-stain__info-label">
                <Sparkles size={15} strokeWidth={2} />
                Как выводим: {active.label.toLowerCase()}
              </p>
              <p className="v2-stain__info-text">{active.method}</p>
              <button type="button" className="v2-stain__cta" onClick={goToCta}>
                <Wrench size={18} strokeWidth={2.2} />
                Вызвать технолога с этим средством
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
