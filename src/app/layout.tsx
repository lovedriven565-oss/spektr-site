import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import FloatingTelegram from '@/components/FloatingTelegram'
import MobileStickyBar from '@/components/MobileStickyBar'
// Chat widget disabled - not functional
// import AIChatWidget from '@/components/AIChatWidget'
import PageTransition from '@/components/PageTransition'
import ScrollProgress from '@/components/ScrollProgress'
import { siteConfig } from '@/content/site'

const inter = Inter({ 
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://spectrclean.by'),
  title: {
    default: 'Спектр — клининг коммерческой недвижимости в Минске | SLA • Проекты • Специализации',
    template: '%s | Спектр Клининг',
  },
  description: siteConfig.description,
  keywords: [
    'клининг Минск', 'клининговая компания Минск', 'уборка офисов Минск',
    'контрактный клининг', 'контрактная уборка', 'послестроительная уборка Минск',
    'генеральная уборка офиса', 'клининг коммерческой недвижимости',
    'уборка складов', 'уборка торговых центров', 'клининг пищевого производства',
    'промышленный клининг', 'мойка окон Минск', 'химчистка мебели Минск',
    'Спектр клининг', 'клининг SLA Беларусь',
  ],
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Спектр — клининг коммерческой недвижимости в Минске | SLA • Проекты • Специализации',
    description: siteConfig.description,
    type: 'website',
    locale: 'be_BY',
    siteName: 'Спектр Клининг',
    url: 'https://spectrclean.by',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Спектр Клининг — профессиональный клининг в Минске' }],
  },
  alternates: { canonical: 'https://spectrclean.by' },
  twitter: {
    card: 'summary_large_image',
    title: 'Спектр — клининг коммерческой недвижимости в Минске | SLA • Проекты • Специализации',
    description: siteConfig.description,
    images: ['/og-image.png'],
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
              name: 'Спектр Клининг',
              url: 'https://spectrclean.by',
              description: siteConfig.description,
              telephone: '+375291869888',
              email: 'info@spectrclean.by',
              sameAs: [
                'https://t.me/Spektr_clean',
              ],
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Минск',
                addressRegion: 'Минская область',
                addressCountry: 'BY',
              },
              areaServed: [
                { '@type': 'City', name: 'Минск' },
                { '@type': 'AdministrativeArea', name: 'Минская область' },
              ],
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
        <meta name="google-site-verification" content="T_kZf3QxLCOtyQC8OsSQ0WIH5Qhljo3nbTnGNik2zpg" />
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
        {/* Chat widget disabled */}
        {/* <AIChatWidget /> */}
      </body>
    </html>
  )
}
