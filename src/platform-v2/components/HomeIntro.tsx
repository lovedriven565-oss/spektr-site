import Link from 'next/link'
import { ArrowDown, ArrowUpRight, Building2, Home } from 'lucide-react'
import { responsiveSrcSet } from '@/lib/responsive'

const estimates = [
  {
    href: '/home#calculator',
    title: 'Для дома',
    description: 'Квартиры, дома, окна и мебель',
    Icon: Home,
  },
  {
    href: '/business#b2b-calculator',
    title: 'Для бизнеса',
    description: 'Офисы и коммерческие помещения',
    Icon: Building2,
  },
]

export default function HomeIntro() {
  return (
    <section className="v2-intro v2-container" aria-labelledby="home-title">
      <div className="v2-intro__copy">
        <p className="v2-intro__location">Минск и область</p>
        <h1 id="home-title">Клининг в Минске <span>для дома и бизнеса</span></h1>
        <p className="v2-intro__summary">
          Убираем квартиры, офисы и коммерческие помещения. Согласуем стоимость до начала работ.
        </p>
        <ul className="v2-intro__chips" aria-label="Гарантии">
          <li className="v2-pill">Цена фиксируется в договоре</li>
          <li className="v2-pill">Фото-отчёт о выполнении</li>
          <li className="v2-pill">Переделываем при недочётах</li>
        </ul>
        <a href="#services" className="v2-intro__services">
          Смотреть услуги <ArrowDown size={17} aria-hidden="true" />
        </a>
      </div>

      <div className="v2-intro__estimate">
        <h2>Рассчитать стоимость</h2>
        <p>Выберите, где нужна уборка</p>
        <ul className="v2-intro__routes">
          {estimates.map(({ href, title, description, Icon }) => (
            <li key={href}>
              <Link href={href} className="v2-intro__route">
                <span className="v2-intro__route-icon"><Icon size={20} aria-hidden="true" /></span>
                <span>
                  <strong>{title}</strong>
                  <small>{description}</small>
                </span>
                <ArrowUpRight className="v2-intro__arrow" size={19} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <a href="#cta" className="v2-intro__request">
          Запросить точную стоимость <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>

      <figure className="v2-intro__media">
        <img
          src="/images/hero-kvartira-process.webp"
          srcSet={responsiveSrcSet('/images/hero-kvartira-process.webp')}
          sizes="(max-width: 740px) 100vw, 1180px"
          alt="Клинеры Спектр Клининг за работой: мойка панорамных окон и уборка квартиры в Минске"
          width={1344}
          height={756}
          loading="eager"
          fetchPriority="high"
        />
      </figure>
    </section>
  )
}
