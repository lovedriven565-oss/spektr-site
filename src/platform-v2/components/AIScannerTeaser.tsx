'use client'

import '../styles/AIScannerTeaser.css'
import { ScanLine, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

export default function AIScannerTeaser() {
  return (
    <section className="v2-aiteaser" aria-label="ИИ-сканер пятен и составов">
      <div className="v2-container">
        <div className="v2-aiteaser__inner">
          <div className="v2-aiteaser__left">
            <span className="v2-aiteaser__badge">
              <ScanLine size={13} />
              AI-эксперт
            </span>
            <p className="v2-aiteaser__text">
              Сфотографируйте пятно или бирку средства — ИИ определит состав и способ чистки за 30 секунд.
            </p>
          </div>
          <Link href="/ai-scan" className="v2-aiteaser__cta">
            Открыть сканер
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
