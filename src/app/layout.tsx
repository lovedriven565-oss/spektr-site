import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import FloatingTelegram from '@/components/FloatingTelegram'
import { siteConfig } from '@/content/site'

const inter = Inter({ 
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: 'SPEKTR — Профессиональный клининг в Минске',
  description: siteConfig.description,
  keywords: 'клининг Минск, уборка офисов, контрактный клининг, послестроительная уборка, генеральная уборка, клининг коммерческой недвижимости, SPEKTR',
  openGraph: {
    title: 'SPEKTR — Профессиональный клининг в Минске',
    description: siteConfig.description,
    type: 'website',
    locale: 'ru_BY',
    siteName: 'SPEKTR Cleaning',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru" className={inter.className}>
      <body className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <FloatingTelegram />
      </body>
    </html>
  )
}
