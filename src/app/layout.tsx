import type { Metadata } from 'next'
import { Inter, Manrope } from 'next/font/google'
import { Suspense } from 'react'
import './globals.css'
import '@/platform-v2/styles/world.css'
import Analytics from '@/components/Analytics'
import { siteConfig } from '@/content/site'
import ChromeShell from '@/components/ChromeShell'

const inter = Inter({ 
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-inter',
})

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
  keywords: [
    'клининг Минск', 'клининговая компания Минск', 'уборка офисов Минск',
    'контрактный клининг', 'контрактная уборка', 'послестроительная уборка Минск',
    'генеральная уборка офиса', 'клининг коммерческой недвижимости',
    'уборка складов', 'уборка торговых центров', 'клининг пищевого производства',
    'промышленный клининг', 'мойка окон Минск', 'химчистка мебели Минск',
    'Спектр клининг', 'клининг по договору Беларусь',
  ],
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Спектр — клининг коммерческой недвижимости в Минске | Договор • Проекты • Специализации',
    description: siteConfig.description,
    type: 'website',
    locale: 'ru_BY',
    siteName: 'Спектр Клининг',
    url: 'https://spectrclean.by',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Спектр Клининг — профессиональный клининг в Минске' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Спектр — клининг коммерческой недвижимости в Минске | Договор • Проекты • Специализации',
    description: siteConfig.description,
    images: ['/og-image.png'],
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
    <html lang="ru" className={`${inter.variable} ${manrope.variable} ${inter.className}`}>
      <body>
        <Suspense fallback={null}>
          <Analytics />
        </Suspense>
        <ChromeShell>{children}</ChromeShell>
      </body>
    </html>
  )
}


