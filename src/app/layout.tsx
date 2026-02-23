import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import FloatingTelegram from '@/components/FloatingTelegram'
import MobileStickyBar from '@/components/MobileStickyBar'
import PageTransition from '@/components/PageTransition'
import ScrollProgress from '@/components/ScrollProgress'
import { siteConfig } from '@/content/site'

const inter = Inter({ 
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://spektrclean.by'),
  title: {
    default: 'SPEKTR — клининг коммерческой недвижимости в Минске | SLA • Проекты • Специализации',
    template: '%s | SPEKTR Cleaning',
  },
  description: siteConfig.description,
  keywords: 'клининг Минск, уборка офисов, контрактный клининг, послестроительная уборка, генеральная уборка, клининг коммерческой недвижимости, SPEKTR',
  openGraph: {
    title: 'SPEKTR — клининг коммерческой недвижимости в Минске | SLA • Проекты • Специализации',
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
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'SPEKTR Cleaning',
              description: siteConfig.description,
              telephone: '+375291869888',
              email: 'info@spectrclean.by',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Минск',
                addressRegion: 'Минская область',
                addressCountry: 'BY',
              },
              areaServed: {
                '@type': 'GeoCircle',
                geoMidpoint: { '@type': 'GeoCoordinates', latitude: 53.9, longitude: 27.5667 },
                geoRadius: '50000',
              },
              priceRange: 'от 1.10 BYN/м²',
              openingHours: 'Mo-Su 00:00-24:00',
              serviceType: [
                'Контрактное обслуживание (SLA)',
                'Генеральная уборка',
                'Послестроительная уборка',
                'Мойка окон и витрин',
                'Механизированная уборка полов',
                'Химчистка мебели и ковролина',
                'Food Industry Care',
                'Server Room Care (пилот)',
                'Industrial Heavy',
              ],
            }),
          }}
        />
      </head>
      <body className="flex flex-col min-h-screen">
        <ScrollProgress />
        <Header />
        <main className="flex-grow">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <FloatingTelegram />
        <MobileStickyBar />
      </body>
    </html>
  )
}
