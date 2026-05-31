import type { Metadata } from 'next'
import { Manrope } from 'next/font/google'
import '@/platform-v2/styles/world.css'
import V2Header from '@/platform-v2/components/V2Header'
import MobileCTABar from '@/platform-v2/components/MobileCTABar'

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--v2-font',
})

export const metadata: Metadata = {
  title: 'Спектр Клининг — Vision 2026 (превью)',
  description:
    'Прототип новой цифровой экосистемы Спектр Клининг: разделение потоков для бизнеса и дома, дизайн-система Surgical Calm.',
  robots: { index: false, follow: false },
}

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`v2-root ${manrope.variable}`}>
      <V2Header />
      {children}
      <MobileCTABar />
    </div>
  )
}
