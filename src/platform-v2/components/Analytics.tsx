'use client'

import Script from 'next/script'
import { usePathname, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'

export default function Analytics() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const ymId = process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID
  const gaId = process.env.NEXT_PUBLIC_GA_ID

  // Track page views in Yandex.Metrika when route changes
  useEffect(() => {
    if (!ymId || typeof window === 'undefined' || !(window as any).ym) return
    const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : '')
    ;(window as any).ym(parseInt(ymId), 'hit', url)
  }, [pathname, searchParams, ymId])

  // Track page views in Google Analytics when route changes
  useEffect(() => {
    if (!gaId || typeof window === 'undefined' || !(window as any).gtag) return
    const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : '')
    ;(window as any).gtag('config', gaId, {
      page_path: url,
    })
  }, [pathname, searchParams, gaId])

  // Global tel: click listener — fires Google Ads phone conversion for ALL tel: links
  useEffect(() => {
    if (typeof window === 'undefined') return
    const handler = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest('a[href^="tel:"]') as HTMLAnchorElement | null
      if (target) {
        if (typeof (window as any).gtag_report_conversion === 'function') {
          ;(window as any).gtag_report_conversion()
        }
        if (ymId && typeof (window as any).ym === 'function') {
          ;(window as any).ym(parseInt(ymId, 10), 'reachGoal', 'phone_click', { href: target.getAttribute('href') })
        }
      }
    }
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [ymId])

  return (
    <>
      {/* Yandex Metrika */}
      {ymId && (
        <>
          <Script id="yandex-metrika" strategy="afterInteractive">
            {`
              // Метрика тяжёлая (~850мс CPU на мобильном). Шим ym() ставим сразу,
              // чтобы вызовы (init, hit, reachGoal) ставились в очередь без потерь,
              // но сам tag.js (~90КБ) грузим только после первого взаимодействия
              // или через 4с — что придёт раньше.
              (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
              m[i].l=1*new Date();
              for (var j = 0; j < e.length; j++) {if (e[j].src === r) { return; }}
              m.__ymTagLoad=function(){if(m.__ymTagLoaded)return;m.__ymTagLoaded=true;
              k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)}})
              (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");

              ym(${ymId}, "init", {
                clickmap:true,
                trackLinks:true,
                accurateTrackBounce:true,
                webvisor:true
              });

              (function(){
                var events=['pointerdown','keydown','touchstart','scroll'];
                var trigger=function(){window.__ymTagLoad()};
                events.forEach(function(e){window.addEventListener(e,trigger,{once:true,passive:true})});
                setTimeout(function(){window.__ymTagLoad()}, 4000);
              })();
            `}
          </Script>
          <noscript>
            <div>
              <img
                src={`https://mc.yandex.ru/watch/${ymId}`}
                style={{ position: 'absolute', left: '-9999px' }}
                alt=""
              />
            </div>
          </noscript>
        </>
      )}

      {/* Google Analytics route tracking — gtag.js loaded once in layout.tsx */}
    </>
  )
}
