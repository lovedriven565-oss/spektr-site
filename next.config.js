/** @type {import('next').NextConfig} */

const nextConfig = {
  // Cloudflare Pages compatibility
  experimental: {
    // This is required for Next.js on Cloudflare to work correctly with SSR
  },

  compress: true,
  poweredByHeader: false,

  images: {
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
        ],
      },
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

