import '../styles/V2Footer.css'
import Link from 'next/link'
import { contact, site, telegramBotUrl, viberUrl } from '../data/home'
import { locations } from '../../content/locations'

export default function V2Footer() {
  const cityLocations = locations.filter((l) => l.type === 'city').slice(0, 8)

  return (
    <footer className="v2-foot">
      <div className="v2-container v2-foot__inner">
        <div className="v2-foot__brand">
          <span className="v2-foot__name">{site.name}</span>
          <p className="v2-foot__tag">
            Клининг коммерческой недвижимости и частных объектов в Минске.
            Работаем по договору без НДС с 2019 года.
          </p>
          <p className="v2-foot__tag" style={{ marginTop: 10, fontSize: 13 }}>
            ИП Гущенков Иван Александрович &middot; УНП 193209523
          </p>
          <p className="v2-foot__tag" style={{ marginTop: 4, fontSize: 13 }}>
            Гарантия качества: устраним недочёты бесплатно в течение 24 часов после приёмки.
          </p>
        </div>

        <nav className="v2-foot__nav" aria-label="Навигация по сайту">
          <Link href="/services" className="v2-foot__link">Услуги</Link>
          <Link href="/prices" className="v2-foot__link">Цены</Link>
          <Link href="/promotions" className="v2-foot__link">Акции</Link>
          <Link href="/portfolio" className="v2-foot__link">Портфолио</Link>
          <Link href="/specialization" className="v2-foot__link">Специализации</Link>
          <Link href="/how" className="v2-foot__link">Как мы работаем</Link>
          <Link href="/locations" className="v2-foot__link">Локации</Link>
          <Link href="/blog" className="v2-foot__link">Блог</Link>
          <Link href="/contacts" className="v2-foot__link">Контакты</Link>
        </nav>

        <div className="v2-foot__contacts">
          <a href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`} className="v2-foot__phone">
            {contact.phone}
          </a>
          <a href={`mailto:${contact.email}`} className="v2-foot__link">
            {contact.email}
          </a>
          <span className="v2-foot__geo">{contact.location}</span>
          <a
            href={telegramBotUrl}
            className="v2-foot__link"
            rel="noopener noreferrer"
            target="_blank"
          >
            Telegram
          </a>
          <a
            href={viberUrl}
            className="v2-foot__link"
            rel="noopener noreferrer"
            target="_blank"
          >
            Viber
          </a>
        </div>
      </div>

      {cityLocations.length > 0 && (
        <div className="v2-container v2-foot__locations">
          <p className="v2-foot__loc-title">Регионы обслуживания:</p>
          <nav aria-label="Локации">
            {cityLocations.map((loc) => (
              <Link key={loc.slug} href={`/locations/${loc.slug}`} className="v2-foot__link v2-foot__loc-link">
            {loc.name}
              </Link>
            ))}
          </nav>
        </div>
      )}

      <div className="v2-container v2-foot__bottom">
        <span>
          &copy; {new Date().getFullYear()} {site.name} &mdash; ИП Гущенков И.А. &middot; УНП 193209523 &middot; с 2019 г.
        </span>
        <div className="v2-foot__legal">
          <Link href="/privacy" className="v2-foot__link">
            Политика конфиденциальности
          </Link>
          <Link href="/terms" className="v2-foot__link">
            Условия
          </Link>
        </div>
      </div>
    </footer>
  )
}
