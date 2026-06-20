import '../styles/V2Footer.css'
import Link from 'next/link'
import { contact, site, telegramBotUrl } from '../data/home'

export default function V2Footer() {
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
        </div>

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
        </div>
      </div>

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
