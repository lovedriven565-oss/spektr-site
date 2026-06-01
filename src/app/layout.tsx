import type { Metadata } from 'next'
import { Manrope } from 'next/font/google'
import { Suspense } from 'react'
import './globals.css'
import '@/platform-v2/styles/world.css'
import Analytics from '@/platform-v2/components/Analytics'
import V2Header from '@/platform-v2/components/V2Header'
import MobileCTABar from '@/platform-v2/components/MobileCTABar'
import dynamic from 'next/dynamic'

const ChatWidget = dynamic(() => import('@/platform-v2/components/ChatWidgetWrapper'), { ssr: false })
import { siteConfig } from '@/content/site'

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--v2-font',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://spectrclean.by'),
  title: {
    default: 'Спектр — клининг коммерческой недвижимости в Минске | Договор • Проекты • Специализации',
    template: '%s | Спектр Клининг',
  },
  description: siteConfig.description,

  robots: { index: true, follow: true },
  openGraph: {
    title: 'Спектр — клининг коммерческой недвижимости в Минске | Договор • Проекты • Специализации',
    description: siteConfig.description,
    type: 'website',
    locale: 'ru_BY',
    siteName: 'Спектр Клининг',
    url: 'https://spectrclean.by',
    images: [{ url: '/images/covers/hero-main.webp', width: 1200, height: 630, alt: 'Спектр Клининг — профессиональный клининг в Минске' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Спектр — клининг коммерческой недвижимости в Минске | Договор • Проекты • Специализации',
    description: siteConfig.description,
    images: ['/images/covers/hero-main.webp'],
  },
  verification: {
    google: 'T_kZf3QxLCOtyQC8OsSQ0WIH5Qhljo3nbTnGNik2zpg',
    yandex: 'f39ce26715f2a1b9',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru" className={manrope.variable}>
      <body>
        <Suspense fallback={null}>
          <Analytics />
        </Suspense>
        <div className="v2-root">
          <V2Header />
          {children}
          <MobileCTABar />
          <ChatWidget />
        </div>
      </body>
    </html>
  )
}


