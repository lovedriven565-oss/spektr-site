import type { Metadata } from 'next'

import { Inter } from 'next/font/google'

import { Suspense } from 'react'

import './globals.css'

import NewHeader from '@/components/NewHeader'

import NewFooter from '@/components/NewFooter'

import FloatingTelegram from '@/components/FloatingTelegram'

import MobileStickyBar from '@/components/MobileStickyBar'

// Chat widget disabled - not functional

// import AIChatWidget from '@/components/AIChatWidget'

import PageTransition from '@/components/PageTransition'

import ScrollProgress from '@/components/ScrollProgress'

import Analytics from '@/components/Analytics'

import { siteConfig } from '@/content/site'



const inter = Inter({ 

  subsets: ['latin', 'cyrillic'],

  display: 'swap',

  variable: '--font-inter',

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

  return (

    <html lang="ru" className={inter.className}>

      <body className="flex flex-col min-h-screen">

        <Suspense fallback={null}>

          <Analytics />

        </Suspense>

        <ScrollProgress />

        <NewHeader />

        <main className="flex-grow">

          <PageTransition>{children}</PageTransition>

        </main>

        <NewFooter />

        <FloatingTelegram />

        <MobileStickyBar />

        {/* Chat widget disabled */}

        {/* <AIChatWidget /> */}

      </body>

    </html>

  )

}

