import type { Metadata } from 'next'
import { Playfair_Display, Outfit } from 'next/font/google'
import { Suspense } from 'react'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import FloatingTelegram from '@/components/FloatingTelegram'
import MobileStickyBar from '@/components/MobileStickyBar'
import AIChatWidget from '@/components/AIChatWidget'
import PageTransition from '@/components/PageTransition'
import ScrollProgress from '@/components/ScrollProgress'
import Analytics from '@/components/Analytics'
import { siteConfig, contacts } from '@/content/site'
import SmoothScrollProvider from '@/components/SmoothScrollProvider'

const playfair = Playfair_Display({
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700'],
})

const outfit = Outfit({
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-outfit',
  weight: ['300', '400', '500', '600', '700'],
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
  // alternates: { canonical: 'https://spectrclean.by' }, // Убрали глобальный каноникал, чтобы страницы сами его определяли
  twitter: {
    card: 'summary_large_image',
    title: 'Спектр — клининг коммерческой недвижимости в Минске | Договор • Проекты • Специализации',
    description: siteConfig.description,
    images: ['/og-image.png'],
  },
  verification: {
    google: 'T_kZf3QxLCOtyQC8OsSQ0WIH5Qhljo3nbTnGNik2zpg',
    yandex: 'f39ce26715f2a1b9', // Будет заменено владельцем на точный id при необходимости
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`, // Убедитесь, что logo.png существует
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: contacts.phone,
      contactType: 'customer service',
      areaServed: 'BY',
      availableLanguage: ['Russian'],
    },
    sameAs: [
      siteConfig.Telegram,
      // Добавить другие соцсети, если есть
    ],
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.url,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteConfig.url}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <html lang="ru" className={`${playfair.variable} ${outfit.variable} font-body`}>
      <body>
        <SmoothScrollProvider>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
          />
          <Suspense fallback={null}>
            <Analytics />
          </Suspense>
          <ScrollProgress />
          <Header />
          <main className="flex-grow">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <FloatingTelegram />
          <MobileStickyBar />
          <AIChatWidget />
        </SmoothScrollProvider>
      </body>
    </html>
  )
}
