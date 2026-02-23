'use client'

import { useState, useEffect, useCallback } from 'react'
import type { CartLine, CartLineProduct, Product } from '@/types/marketplace'
import * as CartService from '@/services/cart'

// =====================================================================
// Cart React Hook — syncs with CartService via CustomEvent
// Usage: const { lines, productCount, total, add, remove, ... } = useCart()
// =====================================================================

export function useCart() {
  const [lines, setLines] = useState<CartLine[]>([])
  const [productCount, setProductCount] = useState(0)
  const [total, setTotal] = useState(0)

  const refresh = useCallback(() => {
    setLines(CartService.getCartLines())
    setProductCount(CartService.getProductCount())
    setTotal(CartService.getProductTotal())
  }, [])

  useEffect(() => {
    refresh()

    const handler = () => refresh()
    window.addEventListener('spektr:cart:update', handler)
    return () => window.removeEventListener('spektr:cart:update', handler)
  }, [refresh])

  const addProduct = useCallback((product: Product, qty?: number, tierPrice?: number) => {
    CartService.addProduct(product, qty, tierPrice)
  }, [])

  const removeProduct = useCallback((productId: string) => {
    CartService.removeProduct(productId)
  }, [])

  const updateQty = useCallback((productId: string, qty: number) => {
    CartService.updateProductQty(productId, qty)
  }, [])

  const clear = useCallback(() => {
    CartService.clearCart()
  }, [])

  const isInCart = useCallback((productId: string) => {
    return CartService.isInCart(productId)
  }, [])

  const productLines = lines.filter((l): l is CartLineProduct => l.type === 'product')
  const serviceLines = lines.filter(l => l.type === 'service')

  return {
    lines,
    productLines,
    serviceLines,
    productCount,
    total,
    addProduct,
    removeProduct,
    updateQty,
    clear,
    isInCart,
  }
}
