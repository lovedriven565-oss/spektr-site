import type { Product, ScoredProduct, RecommendationRequest } from '@/types/marketplace'
import type { RecommendationEngine } from './types'
import { scoreProducts, scoreRelatedProducts, scoreCartUpsell } from './scoring'
import { marketplaceServices } from './service-map'

// =====================================================================
// Rule-Based Recommendation Engine (MVP)
// Uses tag/brand scoring — no external API needed
// =====================================================================

export class RuleBasedEngine implements RecommendationEngine {
  name = 'rule_based' as const

  async recommend(
    request: RecommendationRequest,
    products: Product[],
  ): Promise<ScoredProduct[]> {
    const limit = request.limit || 6
    const availableProducts = products.filter(p => p.availability !== 'out_of_stock')

    let scored: ScoredProduct[]

    switch (request.context) {
      case 'product_page': {
        const current = products.find(p => p.id === request.productId)
        if (!current) return []
        scored = scoreRelatedProducts(current, availableProducts)
        break
      }

      case 'cart': {
        scored = scoreCartUpsell(
          request.cartProductIds || [],
          availableProducts,
        )
        break
      }

      case 'service_landing': {
        scored = scoreProducts(availableProducts, {
          contextTags: request.contextTags || [],
          serviceId: request.serviceId,
          services: marketplaceServices,
        })
        break
      }

      case 'homepage': {
        scored = availableProducts
          .filter(p => p.featured)
          .map(p => ({ product: p, score: 1, reason: 'featured' as const }))

        if (scored.length < limit) {
          const featuredIds = new Set(scored.map(s => s.product.id))
          const extraContext = request.contextTags || []
          const extra = scoreProducts(availableProducts, {
            contextTags: extraContext,
            excludeProductIds: Array.from(featuredIds),
          })
          scored = [...scored, ...extra]
        }
        break
      }

      case 'quiz': {
        scored = scoreProducts(availableProducts, {
          contextTags: request.contextTags || [],
        })
        break
      }

      default:
        scored = []
    }

    return scored.slice(0, limit)
  }

  isAvailable(): boolean {
    return true
  }
}
