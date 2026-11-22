import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const APEX_HOST = 'spectrclean.by'

export function middleware(req: NextRequest) {
  const host = new URL(req.url).hostname

  // www → apex 301 (сработает, когда www появится в DNS и на Pages)
  if (host === `www.${APEX_HOST}`) {
    const url = req.nextUrl.clone()
    url.hostname = APEX_HOST
    url.protocol = 'https:'
    url.port = ''
    return NextResponse.redirect(url, 301)
  }

  // Технический хост Cloudflare Pages — закрываем от индексации
  if (host.endsWith('.pages.dev')) {
    const res = NextResponse.next()
    res.headers.set('X-Robots-Tag', 'noindex, nofollow')
    return res
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
