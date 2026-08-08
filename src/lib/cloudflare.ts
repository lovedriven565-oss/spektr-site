/**
 * Cloudflare API client utility.
 *
 * Makes authenticated requests to the Cloudflare v4 REST API.
 * Uses CLOUDFLARE_API_TOKEN environment variable for Authorization header in 'Bearer <token>' format
 * and passes 'Content-Type: application/json'.
 */

const CLOUDFLARE_API_BASE_URL = 'https://api.cloudflare.com/client/v4'

export interface CloudflareApiOptions extends RequestInit {
  token?: string
  params?: Record<string, string>
}

export interface CloudflareApiResponse<T = unknown> {
  success: boolean
  errors: Array<{ code: number; message: string }>
  messages: Array<{ code: number; message: string }>
  result: T
}

/**
 * Executes a request to the Cloudflare v4 REST API with required Bearer token and JSON headers.
 *
 * @param endpoint - Relative endpoint path (e.g. '/zones') or full URL
 * @param options - RequestInit options including custom token or URL query params
 */
export async function cloudflareApiFetch<T = unknown>(
  endpoint: string,
  options: CloudflareApiOptions = {}
): Promise<CloudflareApiResponse<T>> {
  const { token: customToken, params, headers: customHeaders, ...init } = options

  const token = customToken || process.env.CLOUDFLARE_API_TOKEN

  if (!token) {
    throw new Error(
      'Missing CLOUDFLARE_API_TOKEN environment variable. Cloudflare API calls require a valid Bearer token.'
    )
  }

  let url = endpoint.startsWith('http://') || endpoint.startsWith('https://')
    ? endpoint
    : `${CLOUDFLARE_API_BASE_URL}${endpoint.startsWith('/') ? '' : '/'}${endpoint}`

  if (params && Object.keys(params).length > 0) {
    const searchParams = new URLSearchParams(params)
    url += `${url.includes('?') ? '&' : '?'}${searchParams.toString()}`
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
    ...((customHeaders as Record<string, string>) || {}),
  }

  const response = await fetch(url, {
    ...init,
    headers,
  })

  const data = (await response.json()) as CloudflareApiResponse<T>

  if (!response.ok || !data.success) {
    const errorMsg =
      data.errors?.map((e) => e.message).join('; ') ||
      `Cloudflare API HTTP error ${response.status}: ${response.statusText}`
    throw new Error(`Cloudflare API Error: ${errorMsg}`)
  }

  return data
}

/**
 * Verifies that the configured CLOUDFLARE_API_TOKEN is valid.
 */
export async function verifyCloudflareToken(token?: string): Promise<boolean> {
  try {
    const res = await cloudflareApiFetch<{ id: string; status: string }>('/user/tokens/verify', { token })
    return res.success && res.result?.status === 'active'
  } catch (err) {
    console.error('[Cloudflare API] Token verification failed:', err)
    return false
  }
}

/**
 * Purges cache for a given zone ID.
 */
export async function purgeCloudflareCache(
  zoneId?: string,
  options: { purgeEverything?: boolean; files?: string[] } = { purgeEverything: true }
): Promise<CloudflareApiResponse<{ id: string }>> {
  const targetZoneId = zoneId || process.env.CLOUDFLARE_ZONE_ID

  if (!targetZoneId) {
    throw new Error('Missing CLOUDFLARE_ZONE_ID environment variable or zoneId parameter.')
  }

  const body = options.files?.length
    ? { files: options.files }
    : { purge_everything: options.purgeEverything ?? true }

  return cloudflareApiFetch<{ id: string }>(`/zones/${targetZoneId}/purge_cache`, {
    method: 'POST',
    body: JSON.stringify(body),
  })
}
