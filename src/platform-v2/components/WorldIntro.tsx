import Link from 'next/link'
import { ArrowDown, ArrowUpRight, Calculator, Check, FileText } from 'lucide-react'
import type { WorldDef } from '../data/home'
import { responsiveSrcSet } from '@/lib/responsive'
import '../styles/HomeBento.css'

const secondaryRoutes: Record<string, { href: string; title: string; description: string }> = {
  home: { href: '/prices', title: 'Прайс на услуги', description: 'Фиксированные расценки по видам работ' },
  business: { href: '/services', title: 'Услуги для бизнеса', description: 'Офисы, склады, торговые залы' },
}

export default function WorldIntro({ world, calcHref }: { world: WorldDef; calcHref: string }) {
  const secondary = secondaryRoutes[world.id]
  return (
    <section className={`v2-intro v2-intro--world v2-intro--${world.id}`} aria-labelledby={`${world.id}-intro-title`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="v2-intro__bg"
        src={world.cover}
        srcSet={responsiveSrcSet(world.cover)}
        sizes="(max-width: 1240px) 100vw, 1160px"
        alt=""
        aria-hidden="true"
        loading="eager"
        fetchPriority="high"
      />
      <div className="v2-intro__scrim" aria-hidden="true" />
      <div className="v2-intro__inner">
        <div className="v2-intro__copy">
          <p className="v2-intro__location">{world.eyebrow} · Минск и область</p>
          <h1 id={`${world.id}-intro-title`}>{world.title}</h1>
          <p className="v2-intro__summary">{world.subtitle}</p>
          <ul className="v2-intro__checks">
            {world.bullets.map((b) => (
              <li key={b}><Check size={16} aria-hidden="true" />{b}</li>
            ))}
          </ul>
          <a href="#services" className="v2-intro__services">
            Смотреть услуги <ArrowDown size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="v2-intro__estimate">
          <h2>Получить расчёт</h2>
          <p>Калькулятор покажет ориентировочную стоимость, точную — после осмотра объекта.</p>
          <ul className="v2-intro__routes">
            <li>
              <Link href={calcHref} className="v2-intro__route">
                <span className="v2-intro__route-icon"><Calculator size={20} aria-hidden="true" /></span>
                <span>
                  <strong>Калькулятор</strong>
                  <small>Предварительная оценка онлайн</small>
                </span>
                <ArrowUpRight size={18} className="v2-intro__arrow" aria-hidden="true" />
              </Link>
            </li>
            {secondary && (
              <li>
                <Link href={secondary.href} className="v2-intro__route">
                  <span className="v2-intro__route-icon"><FileText size={20} aria-hidden="true" /></span>
                  <span>
                    <strong>{secondary.title}</strong>
                    <small>{secondary.description}</small>
                  </span>
                  <ArrowUpRight size={18} className="v2-intro__arrow" aria-hidden="true" />
                </Link>
              </li>
            )}
          </ul>
          <a href="#cta" className="v2-intro__request">
            {world.cta}<ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
