import type {
  Cart,
  CartLine,
  CartLineProduct,
  CartLineService,
  ServiceParams,
  Product,
} from '@/types/marketplace'

// =====================================================================
// Cart Service — localStorage-based, unified products + services
// Only purchaseMode='internal' products can be added to cart
// =====================================================================

const STORAGE_KEY = 'spektr_cart'

function getCart(): Cart {
  if (typeof window === 'undefined') {
    return { lines: [], updatedAt: new Date().toISOString() }
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw) as Cart
  } catch {
    // corrupted data — reset
  }
  return { lines: [], updatedAt: new Date().toISOString() }
}

function saveCart(cart: Cart): void {
  if (typeof window === 'undefined') return
  cart.updatedAt = new Date().toISOString()
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  window.dispatchEvent(new CustomEvent('spektr:cart:update', { detail: cart }))
}

// ===================== PRODUCT OPERATIONS ============================

export function addProduct(
  product: Product,
  quantity: number = 1,
  tierPrice?: number,
): void {
  if (product.purchaseMode === 'partner') {
    console.warn(`[CartService] Cannot add partner product "${product.slug}" to cart`)
    return
  }

  const cart = getCart()
  const existing = cart.lines.find(
    (l): l is CartLineProduct => l.type === 'product' && l.productId === product.id
  )

  if (existing) {
    existing.quantity += quantity
    existing.unitPrice = tierPrice || product.price
    if (tierPrice) existing.tierApplied = tierPrice
  } else {
    const line: CartLineProduct = {
      type: 'product',
      productId: product.id,
      quantity,
      unitPrice: tierPrice || product.price,
      tierApplied: tierPrice,
      addedAt: new Date().toISOString(),
    }
    cart.lines.push(line)
  }

  saveCart(cart)
}

export function removeProduct(productId: string): void {
  const cart = getCart()
  cart.lines = cart.lines.filter(
    l => !(l.type === 'product' && l.productId === productId)
  )
  saveCart(cart)
}

export function updateProductQty(productId: string, quantity: number): void {
  if (quantity <= 0) {
    removeProduct(productId)
    return
  }

  const cart = getCart()
  const line = cart.lines.find(
    (l): l is CartLineProduct => l.type === 'product' && l.productId === productId
  )
  if (line) {
    line.quantity = quantity
    saveCart(cart)
  }
}

// ===================== SERVICE OPERATIONS ============================

export function addService(serviceId: string, params: ServiceParams): void {
  const cart = getCart()
  const existing = cart.lines.find(
    (l): l is CartLineService => l.type === 'service' && l.serviceId === serviceId
  )

  if (existing) {
    existing.serviceParams = params
  } else {
    const line: CartLineService = {
      type: 'service',
      serviceId,
      serviceParams: params,
      addedAt: new Date().toISOString(),
    }
    cart.lines.push(line)
  }

  saveCart(cart)
}

export function removeService(serviceId: string): void {
  const cart = getCart()
  cart.lines = cart.lines.filter(
    l => !(l.type === 'service' && l.serviceId === serviceId)
  )
  saveCart(cart)
}

// ===================== GENERAL OPERATIONS ============================

export function getCartLines(): CartLine[] {
  return getCart().lines
}

export function getProductLines(): CartLineProduct[] {
  return getCart().lines.filter((l): l is CartLineProduct => l.type === 'product')
}

export function getServiceLines(): CartLineService[] {
  return getCart().lines.filter((l): l is CartLineService => l.type === 'service')
}

export function getCartProductIds(): string[] {
  return getProductLines().map(l => l.productId)
}

export function getProductCount(): number {
  return getProductLines().reduce((sum, l) => sum + l.quantity, 0)
}

export function getProductTotal(): number {
  return getProductLines().reduce((sum, l) => sum + (l.unitPrice || 0) * l.quantity, 0)
}

export function clearCart(): void {
  saveCart({ lines: [], updatedAt: new Date().toISOString() })
}

export function isInCart(productId: string): boolean {
  return getCart().lines.some(
    l => l.type === 'product' && l.productId === productId
  )
}
