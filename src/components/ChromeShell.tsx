'use client'

import { usePathname } from 'next/navigation'
import NewHeader from '@/components/NewHeader'
import NewFooter from '@/components/NewFooter'
import FloatingTelegram from '@/components/FloatingTelegram'
import MobileStickyBar from '@/components/MobileStickyBar'
import AIChatWidget from '@/components/AIChatWidget'
import PageTransition from '@/components/PageTransition'
import ScrollProgress from '@/components/ScrollProgress'
import TopBar from '@/components/TopBar'

const BARE_PATHS = ['/v2']

export default function ChromeShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const bare = pathname === '/' || BARE_PATHS.some((p) => pathname?.startsWith(p))

  if (bare) {
    return <main className="flex-grow">{children}</main>
  }

  return (
    <>
      <TopBar />
      <ScrollProgress />
      <NewHeader />
      <main className="flex-grow">
        <PageTransition>{children}</PageTransition>
      </main>
      <NewFooter />
      <FloatingTelegram />
      <MobileStickyBar />
      <AIChatWidget />
    </>
  )
}
