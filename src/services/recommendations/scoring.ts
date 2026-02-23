import type { Product, ScoredProduct, MarketplaceService } from '@/types/marketplace'

// =====================================================================
// Scoring Engine — priority logic for recommendations
// Brand match between product and service = highest boost
// =====================================================================

const TAG_WEIGHT = 0.15
const BRAND_BOOST = 0.30
const FEATURED_BOOST = 0.10
const RATING_WEIGHT = 0.05
const INTERNAL_BOOST = 0.05
const PARTNER_REVENUE_BOOST = 0.03
const DISCOUNT_BOOST = 0.08

export interface ScoringContext {
  contextTags: string[]
  serviceId?: string
  services?: MarketplaceService[]
  excludeProductIds?: string[]
}

export function scoreProducts(
  products: Product[],
  context: ScoringContext,
): ScoredProduct[] {
  const service = context.serviceId && context.services
    ? context.services.find(s => s.id === context.serviceId)
    : undefined

  const contextTags = new Set([
    ...context.contextTags,
    ...(service?.tags || []),
  ])

  const scored: ScoredProduct[] = []

  for (const product of products) {
    if (context.excludeProductIds?.includes(product.id)) continue

    let score = 0
    let topReason: ScoredProduct['reason'] = 'popular'

    // --- Tag matching ---
    const productTags = new Set(product.tags)
    let tagOverlap = 0
    Array.from(contextTags).forEach(tag => {
      if (productTags.has(tag)) tagOverlap++
    })
    if (tagOverlap > 0) {
      score += tagOverlap * TAG_WEIGHT
      topReason = 'tag_match'
    }

    // --- Brand affinity (highest priority signal) ---
    if (service?.brandAffinities?.includes(product.brandId)) {
      score += BRAND_BOOST
      topReason = 'brand_match'
    }

    // --- Featured boost ---
    if (product.featured) {
      score += FEATURED_BOOST
      if (topReason === 'popular') topReason = 'featured'
    }

    // --- Discount boost (compareAtPrice present) ---
    if (product.compareAtPrice && product.compareAtPrice > product.price) {
      score += DISCOUNT_BOOST
    }

    // --- Purchase mode adjustments ---
    if (product.purchaseMode === 'internal') {
      score += INTERNAL_BOOST
    } else if (product.purchaseMode === 'partner' && product.partner?.commissionModel === 'cps') {
      score += PARTNER_REVENUE_BOOST
    }

    // --- Only include if there is some relevance ---
    if (score > 0 || contextTags.size === 0) {
      scored.push({ product, score, reason: topReason })
    }
  }

  return scored.sort((a, b) => b.score - a.score)
}

export function scoreRelatedProducts(
  currentProduct: Product,
  allProducts: Product[],
): ScoredProduct[] {
  return scoreProducts(allProducts, {
    contextTags: currentProduct.tags,
    excludeProductIds: [currentProduct.id],
  })
}

export function scoreCartUpsell(
  cartProductIds: string[],
  allProducts: Product[],
): ScoredProduct[] {
  const cartProducts = allProducts.filter(p => cartProductIds.includes(p.id))
  const allTags = new Set<string>()
  for (const p of cartProducts) {
    for (const t of p.tags) allTags.add(t)
  }

  return scoreProducts(allProducts, {
    contextTags: Array.from(allTags),
    excludeProductIds: cartProductIds,
  }).map(sp => ({ ...sp, reason: 'cross_sell' as const }))
}
