import type { Product, ScoredProduct, RecommendationRequest } from '@/types/marketplace'
import type { RecommendationEngine } from './types'

// =====================================================================
// AI Recommendation Engine (stub for future API integration)
// Replace isAvailable() and recommend() when AI backend is ready
// =====================================================================

const AI_API_URL = process.env.NEXT_PUBLIC_RECOMMENDATION_API_URL || ''

export class AIEngine implements RecommendationEngine {
  name = 'ai' as const

  async recommend(
    request: RecommendationRequest,
    products: Product[],
  ): Promise<ScoredProduct[]> {
    if (!this.isAvailable()) return []

    try {
      const response = await fetch(AI_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          context: request.context,
          productId: request.productId,
          serviceId: request.serviceId,
          cartProductIds: request.cartProductIds,
          contextTags: request.contextTags,
          customerType: request.customerType,
          limit: request.limit || 6,
          productIds: products.map(p => p.id),
        }),
      })

      if (!response.ok) return []

      const data = await response.json() as { productIds: string[]; scores: number[] }

      const results: ScoredProduct[] = []
      for (let i = 0; i < data.productIds.length; i++) {
        const product = products.find(p => p.id === data.productIds[i])
        if (product) {
          results.push({
            product,
            score: data.scores[i] || 0,
            reason: 'tag_match',
          })
        }
      }
      return results
    } catch {
      return []
    }
  }

  isAvailable(): boolean {
    return Boolean(AI_API_URL && AI_API_URL.startsWith('http'))
  }
}
