import {
  Check,
  CheckCircle,
  Star,
  Zap,
  ShieldCheck,
  Award,
  Clock,
  BadgeCheck,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ServiceLanding } from '@/content/serviceLandings'
import Reveal from './Reveal'
import BeforeAfter from './BeforeAfter'
import InteractiveProcessMap from './InteractiveProcessMap'

const benefitIcons: LucideIcon[] = [
  CheckCircle,
  ShieldCheck,
  Star,
  Zap,
  Award,
  BadgeCheck,
  Clock,
  Check,
]

export default function ServiceBody({ service }: { service: ServiceLanding }) {
  return (
    <>
      {/* Benefits */}
      <Reveal>
        <section className="v2-svc-benefits v2-section">
          <div className="v2-container">
            <header className="v2-svc-benefits__head">
              <p className="v2-eyebrow">Почему SPEKTR</p>
              <h2 className="v2-h2">Гарантии и преимущества</h2>
            </header>
            <div className="v2-svc-benefits__grid">
              {service.benefits.map((b, i) => {
                const Icon = benefitIcons[i % benefitIcons.length]
                return (
                  <div key={b} className="v2-svc-benefits__item">
                    <span className="v2-svc-benefits__icon">
                      <Icon size={20} strokeWidth={1.8} />
                    </span>
                    <p className="v2-svc-benefits__text">{b}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Includes */}
      <Reveal>
        <section className="v2-svc-includes v2-section">
          <div className="v2-container">
            <div className="v2-svc-includes__layout">
              <header className="v2-svc-includes__head">
                <p className="v2-eyebrow">Состав работ</p>
                <h2 className="v2-h2">Что входит в услугу</h2>
                <p className="v2-svc-includes__desc">
                  Полный перечень работ, которые выполняет наша бригада. Всё необходимое включено
                  в цену — без скрытых дополнений.
                </p>
              </header>
              <div className="v2-svc-includes__grid">
                {service.includes.map((item) => (
                  <div key={item} className="v2-svc-includes__item">
                    <Check size={15} strokeWidth={2.5} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Process Map */}
      {service.processMap && (
        <Reveal>
          <InteractiveProcessMap data={service.processMap} />
        </Reveal>
      )}

      {/* Pricing */}
      {service.prices && service.prices.length > 0 && (
        <Reveal>
          <section className="v2-svc-pricing v2-section">
            <div className="v2-container">
              <header className="v2-svc-pricing__head">
                <div>
                  <p className="v2-eyebrow">Прайс-лист</p>
                  <h2 className="v2-h2">Прозрачные цены</h2>
                </div>
                <p className="v2-svc-pricing__note">
                  Точная стоимость зависит от площади и условий объекта. После бесплатного выезда
                  фиксируем цену в договоре — без скрытых доплат.
                </p>
              </header>

              <div className="v2-svc-pricing__table">
                <div className="v2-svc-pricing__header">
                  <span>Услуга</span>
                  <span style={{ textAlign: 'center' }}>Единица</span>
                  <span style={{ textAlign: 'right' }}>Цена</span>
                </div>
                {service.prices.map((p) => (
                  <div key={p.service} className="v2-svc-pricing__row">
                    <div>
                      <p className="v2-svc-pricing__name">{p.service}</p>
                      {p.note && <p className="v2-svc-pricing__rownote">{p.note}</p>}
                    </div>
                    <span className="v2-svc-pricing__unit">{p.unit}</span>
                    <span className="v2-svc-pricing__price">{p.price}</span>
                  </div>
                ))}
              </div>

              {service.priceFactors && service.priceFactors.length > 0 && (
                <div className="v2-svc-pricing__factors">
                  <p className="v2-svc-pricing__factors-label">На цену влияет</p>
                  <div className="v2-svc-pricing__tags">
                    {service.priceFactors.map((f) => (
                      <span key={f} className="v2-svc-pricing__tag">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        </Reveal>
      )}

      {/* Cases */}
      {service.cases && service.cases.length > 0 && (
        <Reveal>
          <section className="v2-svc-cases v2-section">
            <div className="v2-container">
              <header className="v2-svc-cases__head">
                <p className="v2-eyebrow">Наши кейсы</p>
                <h2 className="v2-h2">Реальные объекты и результаты</h2>
              </header>
              <div className="v2-svc-cases__grid">
                {service.cases.map((c, i) => (
                  <div key={i} className="v2-svc-cases__card v2-card">
                    <div className="v2-svc-cases__meta">
                      <div className="v2-svc-cases__metarow">
                        <span className="v2-svc-cases__metalabel">Объект</span>
                        <span className="v2-svc-cases__metaval">{c.area}</span>
                      </div>
                      <div className="v2-svc-cases__metarow">
                        <span className="v2-svc-cases__metalabel">Сроки</span>
                        <span className="v2-svc-cases__metaval">{c.time}</span>
                      </div>
                      <div className="v2-svc-cases__metarow">
                        <span className="v2-svc-cases__metalabel">Команда</span>
                        <span className="v2-svc-cases__metaval">{c.team}</span>
                      </div>
                    </div>
                    <div className="v2-svc-cases__result">
                      <p className="v2-svc-cases__result-label">Результат</p>
                      <p className="v2-svc-cases__result-text">{c.result}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </Reveal>
      )}

      {/* Before / After */}
      {service.beforeAfter && service.beforeAfter.length >= 2 && (
        <Reveal>
          <BeforeAfter
            items={service.beforeAfter.map((pair, i) => ({
              id: `${service.slug}-${i}`,
              before: pair.before,
              after: pair.after,
              title: pair.alt,
            }))}
          />
        </Reveal>
      )}

      {/* Fallback: standard portfolio slider for services with only one pair */}
      {(!service.beforeAfter || service.beforeAfter.length < 2) && (
        <Reveal>
          <BeforeAfter />
        </Reveal>
      )}
    </>
  )
}
