'use client'

import dynamic from 'next/dynamic'

const ChatWidget = dynamic(() => import('@/platform-v2/components/ChatWidgetWrapper'), { ssr: false })
const WebVitals = dynamic(() => import('@/platform-v2/components/WebVitals'), { ssr: false })
const UtmCapture = dynamic(() => import('@/platform-v2/components/UtmCapture'), { ssr: false })

export function ClientRuntime() {
  return (
    <>
      <WebVitals />
      <UtmCapture />
    </>
  )
}

export function LazyChatWidget() {
  return <ChatWidget />
}
