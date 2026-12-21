/** @type {import('next').NextConfig} */

const regionalCities = ['gomel', 'brest', 'grodno', 'vitebsk', 'mogilev']
const removedRegionalServices = [
  'uborka-kvartir',
  'generalnaya-uborka',
  'myte-okon-i-vitrin',
  'himchistka-mebeli',
  'himchistka-kovrov',
  'himchistka-divanov',
  'himchistka-matrasov',
  'uborka-kottedzhej',
  'chistka-basseinov',
  'uborka-posle-pozhara',
  'uborka-zapushennoj-kvartiry',
  'udalenie-zapahov-ozonirovanie',
]

const nextConfig = {
  // Cloudflare Pages compatibility
  experimental: {
    // This is required for Next.js on Cloudflare to work correctly with SSR
  },

  compress: true,
  poweredByHeader: false,

  images: {
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [390, 640, 828, 1080, 1200, 1920],
    minimumCacheTTL: 2592000,
  },

  async headers() {
    return [
      {
        source: '/_next/static/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/images/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' },
        ],
      },
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // s-maxage lets a CDN cache HTML at the edge (respect-origin TTL)
          // while browsers always revalidate. All dynamic blocks on the site
          // (PromoBanner, SlotsCounter, ChatWidget, lead forms) are client-side,
          // so cached HTML is safe.
          { key: 'Cache-Control', value: 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400' },
        ],
      },
      {
        // API routes must never be cached — lead posts, bot webhooks, chat.
        // Placed last so no-store wins over the s-maxage above.
        source: '/api/:path*',
        headers: [
          { key: 'Cache-Control', value: 'no-store' },
        ],
      },
    ]
  },

  // 301-редиректы для устаревших URL, которые отдают 404 в Google Search Console.
  // Важно: при @cloudflare/next-on-pages файл _redirects НЕ работает —
  // все запросы перехватывает Next.js Worker, поэтому редиректы должны быть здесь.
  async redirects() {
    return [
      // Удалённые региональные B2C/mixed-страницы матрицы → коммерческий hub города.
      // Эти URL почти не имели индексации, но 301 аккуратно переносит возможные
      // переходы и не оставляет пользователей на 404.
      ...regionalCities.flatMap((city) =>
        removedRegionalServices.map((service) => ({
          source: `/locations/${city}/${service}`,
          destination: `/locations/${city}`,
          permanent: true,
        })),
      ),
      // v2 → текущая версия
      { source: '/v2/services/:slug', destination: '/services/:slug', permanent: true },
      // старые английские / комбинированные slug услуг
      { source: '/services/furniture', destination: '/services/himchistka-mebeli', permanent: true },
      { source: '/services/windows', destination: '/services/myte-okon-i-vitrin', permanent: true },
      { source: '/services/contract', destination: '/services/uborka-ofisov-na-kontrakte', permanent: true },
      { source: '/services/floors', destination: '/services/mehanizirovannaya-uborka-polov', permanent: true },
      { source: '/services/general', destination: '/services/generalnaya-uborka', permanent: true },
      { source: '/services/himchistka-mebeli-i-kovrov', destination: '/services/himchistka-mebeli', permanent: true },
      // удалённые услуги → ближайшая действующая
      { source: '/services/vysotnyj-klining', destination: '/services/promyshlennyj-klining', permanent: true },
      { source: '/services/klining-pischevogo-proizvodstva', destination: '/business', permanent: true },
      // старые URL вида /[город]/[услуга] → /services/[услуга]
      { source: '/minsk/uborka-parkingov', destination: '/services/uborka-parkingov', permanent: true },
      { source: '/minsk/uborka-ofisov-na-kontrakte', destination: '/services/uborka-ofisov-na-kontrakte', permanent: true },
      { source: '/minsk/myte-okon-i-vitrin', destination: '/services/myte-okon-i-vitrin', permanent: true },
      { source: '/minsk/mehanizirovannaya-uborka-polov', destination: '/services/mehanizirovannaya-uborka-polov', permanent: true },
      // старый городской лендинг
      { source: '/minsk', destination: '/locations/minsk', permanent: true },
      // старый путь /location/ (единственное число) и удалённые районы → /locations/minsk
      { source: '/location/:slug*', destination: '/locations/minsk', permanent: true },
      // поиск (Sitelinks Searchbox и т.п.)
      { source: '/search', destination: '/', permanent: true },
      // удалённый раздел сканера → главная
      { source: '/ai-scan', destination: '/', permanent: true },
      // старый URL запущенных квартир → услуга уборки квартир
      { source: '/uborka-zapushchennyh-kvartir', destination: '/services/uborka-kvartir', permanent: true },
    ]
  },

  // ──────────────────────────────────────────────────────────────────────────
  // ABSOLUTE LAW: the backend must never sink the frontend build.
  //
  // `next build` type-checks and lints the WHOLE project as one unit, so a
  // single error in a Telegram bot / AI route (src/app/api/**) would normally
  // fail the entire production build and block the site deploy.
  //
  // We deliberately disable build-time TS/ESLint failures here. Type safety is
  // NOT lost — it is moved to scoped, layered gates instead:
  //   • Frontend (BLOCKING): `npm run typecheck:web` (tsconfig.web.json) runs
  //     before `next build` in the `build` script. Frontend regressions still
  //     fail the deploy — the frontend protects itself.
  //   • Backend (ADVISORY): `npm run typecheck:server` (tsconfig.server.json)
  //     surfaces bot/AI issues in dev/CI but NEVER gates the production build.
  //
  // Result: a green production build depends ONLY on frontend correctness.
  // See ARCHITECTURE.md for the full isolation model.
  // ──────────────────────────────────────────────────────────────────────────
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
}

module.exports = nextConfig

