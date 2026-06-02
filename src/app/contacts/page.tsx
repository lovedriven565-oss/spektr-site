import type { Metadata } from 'next'
import V2Footer from '@/platform-v2/components/V2Footer'
import V2Header from '@/platform-v2/components/V2Header'
import { contacts, siteConfig } from '@/content/site'

export const metadata: Metadata = {
  title: 'Контакты — Спектр Клининг',
  description: 'Контактная информация Спектр Клининг в Минске. Телефон, email, адрес.',
}

export default function ContactsPage() {
  return (
    <div className="v2-page">
      <V2Header />
      <main className="v2-container v2-section">
        <h1 className="v2-h1">Контакты</h1>
        <div className="v2-content">
          <h2 className="v2-h2">{siteConfig.name}</h2>
          <p><strong>Телефон:</strong> <a href={`tel:${contacts.phone.replace(/[^+\d]/g, '')}`}>{contacts.phone}</a></p>
          <p><strong>Email:</strong> <a href={`mailto:${contacts.email}`}>{contacts.email}</a></p>
          <p><strong>Локация:</strong> {contacts.location}</p>
          <p><strong>Telegram:</strong> <a href={siteConfig.Telegram} target="_blank" rel="noopener noreferrer">@Spektr_clean</a></p>
          
          <h2 className="v2-h2">Режим работы</h2>
          <p>Пн-Пт: 9:00 - 18:00</p>
          <p>Сб-Вс: по договоренности</p>
          
          <h2 className="v2-h2">Как заказать</h2>
          <p>Оставьте заявку на сайте или позвоните нам. Менеджер перезвонит в течение 15 минут.</p>
        </div>
      </main>
      <V2Footer />
    </div>
  )
}
