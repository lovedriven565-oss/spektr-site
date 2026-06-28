import Link from 'next/link'
import V2Footer from '@/platform-v2/components/V2Footer'

export default function NotFound() {
  return (
    <div className="v2-page">
      <main className="v2-container v2-section" style={{ textAlign: 'center', minHeight: '50vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <p className="v2-eyebrow" style={{ marginBottom: 16 }}>Ошибка 404</p>
        <h1 className="v2-display" style={{ marginBottom: 16 }}>Страница не найдена</h1>
        <p className="v2-lede" style={{ maxWidth: 480, margin: '0 auto 32px' }}>
          Возможно, страница была перемещена или удалена. Воспользуйтесь навигацией или вернитесь на главную.
        </p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/" className="v2-btn v2-btn--solid">
            На главную
          </Link>
          <Link href="/services" className="v2-btn v2-btn--ghost">
            Услуги
          </Link>
          <Link href="/contacts" className="v2-btn v2-btn--ghost">
            Контакты
          </Link>
        </div>
      </main>
      <V2Footer />
    </div>
  )
}
