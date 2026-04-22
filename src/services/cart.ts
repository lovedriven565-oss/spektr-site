'use client'

import type { Cart, CartLine, CartLineProduct, Product } from '@/types/marketplace'

const STORAGE_KEY = 'spektr:cart'

function getCart(): Cart {
  if (typeof window === 'undefined') return { lines: [], updatedAt: new Date().toISOString() }
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return { lines: [], updatedAt: new Date().toISOString() }
  try {
    return JSON.parse(raw)
  } catch {
    return { lines: [], updatedAt: new Date().toISOString() }
  }
}

function setCart(cart: Cart) {
  if (typeof window === 'undefined') return
  cart.updatedAt = new Date().toISOString()
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  window.dispatchEvent(new CustomEvent('spektr:cart:update'))
}

export function getCartLines(): CartLine[] {
  return getCart().lines
}

export function getProductCount(): number {
  const cart = getCart()
  return cart.lines
    .filter((l): l is CartLineProduct => l.type === 'product')
    .reduce((sum, l) => sum + l.quantity, 0)
}

export function getProductTotal(): number {
  const cart = getCart()
  return cart.lines
    .filter((l): l is CartLineProduct => l.type === 'product')
    .reduce((sum, l) => sum + (l.unitPrice || 0) * l.quantity, 0)
}

export function addProduct(product: Product, qty = 1, tierPrice?: number) {
  const cart = getCart()
  const existing = cart.lines.find(
    (l): l is CartLineProduct => l.type === 'product' && l.productId === product.id
  )

  if (existing) {
    existing.quantity += qty
  } else {
    const line: CartLineProduct = {
      type: 'product',
      productId: product.id,
      quantity: qty,
      unitPrice: tierPrice ?? product.price,
      tierApplied: tierPrice,
      addedAt: new Date().toISOString(),
    }
    cart.lines.push(line)
  }
  setCart(cart)
}

export function removeProduct(productId: string) {
  const cart = getCart()
  cart.lines = cart.lines.filter(
    (l) => !(l.type === 'product' && l.productId === productId)
  )
  setCart(cart)
}

export function updateProductQty(productId: string, qty: number) {
  const cart = getCart()
  const line = cart.lines.find(
    (l): l is CartLineProduct => l.type === 'product' && l.productId === productId
  )
  if (line) {
    line.quantity = Math.max(0, qty)
    if (line.quantity === 0) {
      cart.lines = cart.lines.filter(
        (l) => !(l.type === 'product' && l.productId === productId)
      )
    }
  }
  setCart(cart)
}

export function clearCart() {
  setCart({ lines: [], updatedAt: new Date().toISOString() })
}

export function isInCart(productId: string): boolean {
  return getCart().lines.some(
    (l): l is CartLineProduct => l.type === 'product' && l.productId === productId
  )
}
