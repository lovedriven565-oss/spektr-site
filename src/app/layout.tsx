import type { Metadata } from 'next'
import { Onest, Unbounded } from 'next/font/google'
import { Suspense } from 'react'
import Script from 'next/script'
import './globals.css'
import '@/platform-v2/styles/base.css'
import Analytics from '@/platform-v2/components/Analytics'
import V2Header from '@/platform-v2/components/V2Header'
import MobileNavBar from '@/platform-v2/components/MobileNavBar'
import PromoBanner from '@/platform-v2/components/PromoBanner'
import { promotions, promoBannerStorageKey } from '@/platform-v2/data/promotions'
import dynamic from 'next/dynamic'

const ChatWidget = dynamic(() => import('@/platform-v2/components/ChatWidgetWrapper'), { ssr: false })
const WebVitals = dynamic(() => import('@/platform-v2/components/WebVitals'), { ssr: false })
const UtmCapture = dynamic(() => import('@/platform-v2/components/UtmCapture'), { ssr: false })
import { siteConfig } from '@/content/site'
import { generateOrganizationSchema, generateWebsiteSchema } from '@/lib/seo'

const onest = Onest({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--v2-font',
  preload: true,
})

const unbounded = Unbounded({
  subsets: ['latin', 'cyrillic'],
  weight: ['500', '600'],
  display: 'swap',
  variable: '--v2-display',
  preload: false,
})

export const metadata: Metadata = {
  metadataBase: new URL('https://spectrclean.by'),
  // No template: every page already carries the brand in its title —
  // a template would append "| Спектр Клининг" a second time in SERPs.
  title: 'Спектр — клининг коммерческой недвижимости в Минске | Договор • Проекты • Специализации',
  description: siteConfig.description,
  // Static PNGs in /public — served as free static assets, no Pages Function invocation.
  icons: {
    icon: '/icon.png',
    apple: '/apple-icon.png',
  },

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

const orgSchema = generateOrganizationSchema()
const websiteSchema = generateWebsiteSchema()

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru" className={`${onest.variable} ${unbounded.variable}`} suppressHydrationWarning>
      <head>
        {promotions.length > 0 && (
          <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem(${JSON.stringify(promoBannerStorageKey)})){document.documentElement.dataset.promoDismissed='true'}}catch{}` }} />
        )}
        <link rel="manifest" href="/site.webmanifest" />
        {/* next/font/google self-hosts Onest and Unbounded at build time — no runtime requests to
            fonts.googleapis.com/fonts.gstatic.com, so we don't waste an early connection on them. */}
        <link rel="preconnect" href="https://pub-457b609f26e84693b7fa5d6eafe22e8a.r2.dev" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://mc.yandex.ru" />
        <meta name="theme-color" content="#f7f6f2" />
        <meta name="geo.region" content="BY-MI" />
        <meta name="geo.placename" content="Минск" />
        <meta name="geo.position" content="53.9006;27.5590" />
        <meta name="ICBM" content="53.9006, 27.5590" />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        {/* Google tag — single gtag.js load for Ads + GA */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=GT-NBXPNWXV"
          strategy="lazyOnload"
        />
        <Script id="google-tag-config" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GT-NBXPNWXV', {
              'transport_url': 'https://spectrclean.by'
            });
            gtag('config', 'AW-18247472491', {
              'transport_url': 'https://spectrclean.by'
            });
            ${process.env.NEXT_PUBLIC_GA_ID ? `gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', { 'transport_url': 'https://spectrclean.by' });` : ''}

            window.gtag_report_conversion = function(url) {
              var callback = function () {
                if (typeof(url) != 'undefined') { window.location = url; }
              };
              gtag('event', 'conversion', {
                'send_to': 'AW-18247472491/RSTvCPOAisMcEOuqif1D',
                'value': 1.0,
                'currency': 'USD',
                'event_callback': callback
              });
              return false;
            };
          `}
        </Script>

        <Suspense fallback={null}>
          <Analytics />
        </Suspense>
        <WebVitals />
        <UtmCapture />
        <div className="v2-root" data-promo-available={promotions.length > 0}>
          <a href="#v2-content" className="v2-skiplink">Перейти к содержимому</a>
          <PromoBanner />
          <V2Header />
          <div id="v2-content">{children}</div>
          <MobileNavBar />
          <ChatWidget />
        </div>
      </body>
    </html>
  )
}

