// =====================================================================
// SPEKTR Marketplace — Domain Models (MVP)
// Single source of truth for all marketplace types
// =====================================================================

// ===================== BRAND (auto-generated from CSV) ===============
export interface Brand {
  id: string
  slug: string
  name: string
  logo?: string
  country?: string
  description?: string
  seoTitle?: string
  seoDescription?: string
}

// ===================== CATEGORY (auto-generated from CSV) ============
export interface Category {
  id: string
  slug: string
  name: string
  parentId: string | null
  icon?: string
  description?: string
  sortOrder: number
  seoTitle?: string
  seoDescription?: string
}

// ===================== PRODUCT ATTRIBUTES (atomic, filterable) =======
export type AttributeType = 'string' | 'number' | 'boolean'

export interface ProductAttribute {
  key: string
  label: string
  value: string
  valueNum?: number
  type: AttributeType
  unit?: string
  filterable: boolean
}

// ===================== PRICING =======================================
export interface PriceTier {
  minQty: number
  price: number
}

export interface ProductPack {
  value: number
  unit: 'ml' | 'l' | 'pcs'
}

// ===================== AVAILABILITY & FULFILLMENT ====================
export type ProductAvailability = 'in_stock' | 'out_of_stock' | 'preorder' | 'dropship'
export type FulfillmentType = 'spectrclean_stock' | 'seller_stock' | 'dropship'

// ===================== PARTNER (outbound monetization) ===============
export interface ProductPartner {
  sellerName: string
  buyUrl: string
  utm?: Record<string, string>
  promoCode?: string
  termsNote?: string
  logoUrl?: string
  commissionModel?: 'cpa' | 'cps' | 'promo_code' | 'flat_fee'
  commissionValue?: number
}

// ===================== PRODUCT =======================================
export type PurchaseMode = 'internal' | 'partner' | 'hybrid'

export interface Product {
  id: string
  slug: string
  sku: string
  name: string
  description: string
  shortDescription: string
  brandId: string
  brandName: string
  categoryId: string
  categoryName: string
  tags: string[]
  attributes: ProductAttribute[]
  images: string[]
  price: number
  currency: 'BYN'
  compareAtPrice?: number
  priceTiers?: PriceTier[]
  pack?: ProductPack
  availability: ProductAvailability
  stockQty: number
  leadTimeDays?: number
  fulfillment: FulfillmentType
  unit: string
  purchaseMode: PurchaseMode
  partner?: ProductPartner
  relatedServiceIds?: string[]
  featured: boolean
  createdAt: string
}

// ===================== MARKETPLACE SERVICE ===========================
// Wrapper over existing services from site.ts for product ↔ service linking
export interface MarketplaceService {
  id: string
  slug: string
  name: string
  tags: string[]
  brandAffinities: string[]
}

// ===================== CART (unified: products + services) ============
export interface CartLineProduct {
  type: 'product'
  productId: string
  quantity: number
  unitPrice?: number
  tierApplied?: number
  addedAt: string
}

export interface ServiceParams {
  area?: number
  frequency?: 'once' | 'weekly' | 'monthly' | 'daily'
  comment?: string
}

export interface CartLineService {
  type: 'service'
  serviceId: string
  serviceParams: ServiceParams
  addedAt: string
}

export type CartLine = CartLineProduct | CartLineService

export interface Cart {
  lines: CartLine[]
  updatedAt: string
}

// ===================== CHECKOUT (Belarus) ============================
export type PaymentMethod = 'invoice' | 'erip' | 'oplati' | 'card' | 'cash'
export type DeliveryMethod = 'pickup' | 'delivery'
export type CustomerType = 'private' | 'business'

export interface CheckoutCustomer {
  name: string
  phone: string
  email: string
  company?: string
  unp?: string
}

export interface CheckoutData {
  customerType: CustomerType
  customer: CheckoutCustomer
  delivery: DeliveryMethod
  address?: string
  comment?: string
  paymentMethod: PaymentMethod
}

// ===================== WISHLIST ======================================
export interface WishlistItem {
  productId: string
  addedAt: string
  notifyOnInternalAvailability?: boolean
}

// ===================== RECOMMENDATIONS (AI-ready) ====================
export interface RecommendationRequest {
  context: 'product_page' | 'cart' | 'service_landing' | 'homepage' | 'quiz'
  serviceId?: string
  productId?: string
  cartProductIds?: string[]
  customerType?: CustomerType
  contextTags?: string[]
  limit?: number
}

export interface ScoredProduct {
  product: Product
  score: number
  reason: 'brand_match' | 'tag_match' | 'featured' | 'popular' | 'cross_sell' | 'upsell'
}

export interface RecommendationResult {
  items: ScoredProduct[]
  engine: 'rule_based' | 'ai'
  cached: boolean
}

// ===================== ANALYTICS (outbound tracking MVP) ==============
export interface OutboundClick {
  productId: string
  partnerName: string
  finalUrl: string
  promoCode?: string
  timestamp: string
  sessionId: string
}

// ===================== CATALOG LOADER RESULT =========================
export interface CatalogData {
  products: Product[]
  brands: Brand[]
  categories: Category[]
}
