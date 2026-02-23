import type {
  Product,
  ScoredProduct,
  RecommendationRequest,
  RecommendationResult,
} from '@/types/marketplace'

// =====================================================================
// Recommendation Engine Interface (AI-ready)
// Implementations: RuleBasedEngine (now), AIEngine (future)
// =====================================================================

export interface RecommendationEngine {
  name: 'rule_based' | 'ai'
  recommend(
    request: RecommendationRequest,
    products: Product[],
  ): Promise<ScoredProduct[]>
  isAvailable(): boolean
}

export type { RecommendationRequest, RecommendationResult, ScoredProduct }
