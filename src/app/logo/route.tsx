import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const contentType = 'image/png'

// Square brand mark for schema.org Organization/LocalBusiness `logo`.
// Google's structured-data guidelines want a real logo (square, min 112x112),
// not a wide hero photo — this mirrors the favicon's mark (see src/app/icon.tsx)
// at a size usable in Knowledge Panel / rich results.
export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0f172a',
        }}
      >
        <div
          style={{
            fontSize: 220,
            fontWeight: 700,
            color: '#10b981',
            lineHeight: 1,
          }}
        >
          S
        </div>
        <div
          style={{
            marginTop: 12,
            fontSize: 56,
            fontWeight: 700,
            letterSpacing: 4,
            color: '#ffffff',
          }}
        >
          СПЕКТР
        </div>
      </div>
    ),
    { width: 512, height: 512 }
  )
}
