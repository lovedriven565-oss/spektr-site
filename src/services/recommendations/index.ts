import type { Product, RecommendationRequest, RecommendationResult } from '@/types/marketplace'
import type { RecommendationEngine } from './types'
import { RuleBasedEngine } from './rule-based'
import { AIEngine } from './ai-engine'

// =====================================================================
// Recommendation Service — Facade with AI → RuleBased fallback
// Usage: const result = await recommend(request, products)
// =====================================================================

const aiEngine: RecommendationEngine = new AIEngine()
const ruleEngine: RecommendationEngine = new RuleBasedEngine()

export async function recommend(
  request: RecommendationRequest,
  products: Product[],
): Promise<RecommendationResult> {
  // Try AI engine first, fallback to rule-based
  if (aiEngine.isAvailable()) {
    try {
      const items = await aiEngine.recommend(request, products)
      if (items.length > 0) {
        return { items, engine: 'ai', cached: false }
      }
    } catch {
      // AI failed — fallback silently
    }
  }

  const items = await ruleEngine.recommend(request, products)
  return { items, engine: 'rule_based', cached: false }
}

export { marketplaceServices } from './service-map'
export { scoreProducts, scoreRelatedProducts, scoreCartUpsell } from './scoring'
export type { RecommendationEngine } from './types'
