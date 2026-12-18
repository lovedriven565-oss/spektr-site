import { NextResponse } from 'next/server'
import {
  cloudflareApiFetch,
  verifyCloudflareToken,
  purgeCloudflareCache,
} from '@/lib/cloudflare'

export const runtime = 'edge'

interface CloudflareRequestBody {
  action?: string
  zoneId?: string
  endpoint?: string
  files?: string[]
  purgeEverything?: boolean
  payload?: unknown
}

export async function GET(request: Request) {
  const token = process.env.CLOUDFLARE_API_TOKEN

  if (!token) {
    return NextResponse.json(
      {
        success: false,
        error:
          'Missing CLOUDFLARE_API_TOKEN environment variable. Please set CLOUDFLARE_API_TOKEN in your environment or Cloudflare Pages settings.',
      },
      { status: 401 }
    )
  }

  const { searchParams } = new URL(request.url)
  const endpoint = searchParams.get('endpoint')

  try {
    if (endpoint) {
      const data = await cloudflareApiFetch(endpoint)
      return NextResponse.json(data)
    }

    const isValid = await verifyCloudflareToken()
    return NextResponse.json({
      success: true,
      tokenValid: isValid,
      message: isValid
        ? 'Cloudflare API token is active and valid.'
        : 'Cloudflare API token verification returned inactive or invalid.',
    })
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Error executing Cloudflare API request',
      },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  const token = process.env.CLOUDFLARE_API_TOKEN

  if (!token) {
    return NextResponse.json(
      {
        success: false,
        error:
          'Missing CLOUDFLARE_API_TOKEN environment variable. Please set CLOUDFLARE_API_TOKEN in your environment or Cloudflare Pages settings.',
      },
      { status: 401 }
    )
  }

  try {
    const body = await request.json() as CloudflareRequestBody | null
    const { action, zoneId, endpoint, files, purgeEverything, payload } = body || {}

    if (action === 'purge_cache') {
      const result = await purgeCloudflareCache(zoneId, {
        purgeEverything,
        files,
      })
      return NextResponse.json(result)
    }

    if (endpoint) {
      const result = await cloudflareApiFetch(endpoint, {
        method: 'POST',
        body: JSON.stringify(payload || {}),
      })
      return NextResponse.json(result)
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Invalid request. Specify "action": "purge_cache" or provide an "endpoint".',
      },
      { status: 400 }
    )
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Error processing Cloudflare API request',
      },
      { status: 500 }
    )
  }
}
