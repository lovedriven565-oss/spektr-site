import '../styles/AIScannerBanner.css'
import Image from 'next/image'
import { Camera, ArrowUpRight, ScanLine } from 'lucide-react'

const BOT_URL = 'https://t.me/CleanScan_Ai_bot'

export default function AIScannerBanner() {
  return (
    <section className="v2-aiscan" aria-label="ИИ-сканер пятен и составов">
      <div className="v2-aiscan__inner">
        <div className="v2-aiscan__content">
          <span className="v2-aiscan__badge">
            <ScanLine size={13} />
            AI-эксперт
          </span>
          <h2 className="v2-aiscan__title">
            Сфотографируйте пятно или ткань —<br />ИИ определит состав и способ чистки за 30 секунд
          </h2>
          <p className="v2-aiscan__sub">
            Бесплатный ИИ-сканер анализирует фото пятна или бирку средства и подсказывает безопасный способ чистки. Никаких звонков и ожиданий — мгновенный результат прямо в Telegram.
          </p>

          <div className="v2-aiscan__steps">
            <div className="v2-aiscan__step">
              <span className="v2-aiscan__step-num">1</span>
              <span className="v2-aiscan__step-text">Откройте бота<br />в Telegram</span>
            </div>
            <div className="v2-aiscan__step">
              <span className="v2-aiscan__step-num">2</span>
              <span className="v2-aiscan__step-text">Отправьте фото<br />пятна или бирки</span>
            </div>
            <div className="v2-aiscan__step">
              <span className="v2-aiscan__step-num">3</span>
              <span className="v2-aiscan__step-text">Получите вердикт<br />и рекомендацию</span>
            </div>
          </div>

          <a
            href={BOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="v2-aiscan__cta"
          >
            <Camera size={18} />
            Открыть ИИ-сканер
            <ArrowUpRight size={18} />
          </a>
          <span className="v2-aiscan__free">Бесплатно · без регистрации</span>
        </div>

        <div className="v2-aiscan__visual">
          <div className="v2-aiscan__scan-line" />
          <Image
            src="/images/bot-tg-primer.webp"
            alt="ИИ-сканер анализирует фото пятна"
            fill
            sizes="(max-width: 820px) 360px, 420px"
            className="v2-aiscan__img"
            style={{ objectFit: 'contain' }}
          />
          <div className="v2-aiscan__scan-badge">
            <span className="v2-aiscan__scan-dot" />
            <span>ИИ анализирует состав…</span>
          </div>
        </div>
      </div>
    </section>
  )
}
