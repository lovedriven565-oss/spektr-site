'use client'

import { useState, useEffect, useCallback } from 'react'
import type { WishlistItem } from '@/types/marketplace'

// =====================================================================
// Wishlist Store — localStorage-based
// Used for partner products (can't add to cart) and general favorites
// =====================================================================

const STORAGE_KEY = 'spektr_wishlist'

function getItems(): WishlistItem[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as WishlistItem[]) : []
  } catch {
    return []
  }
}

function saveItems(items: WishlistItem[]): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  window.dispatchEvent(new CustomEvent('spektr:wishlist:update', { detail: items }))
}

export function addToWishlist(productId: string, notify?: boolean): void {
  const items = getItems()
  if (items.some(i => i.productId === productId)) return
  items.push({
    productId,
    addedAt: new Date().toISOString(),
    notifyOnInternalAvailability: notify,
  })
  saveItems(items)
}

export function removeFromWishlist(productId: string): void {
  const items = getItems().filter(i => i.productId !== productId)
  saveItems(items)
}

export function isInWishlist(productId: string): boolean {
  return getItems().some(i => i.productId === productId)
}

export function getWishlistItems(): WishlistItem[] {
  return getItems()
}

export function clearWishlist(): void {
  saveItems([])
}

// ===================== React Hook ==================================

export function useWishlist() {
  const [items, setItems] = useState<WishlistItem[]>([])

  const refresh = useCallback(() => {
    setItems(getItems())
  }, [])

  useEffect(() => {
    refresh()
    const handler = () => refresh()
    window.addEventListener('spektr:wishlist:update', handler)
    return () => window.removeEventListener('spektr:wishlist:update', handler)
  }, [refresh])

  const add = useCallback((productId: string, notify?: boolean) => {
    addToWishlist(productId, notify)
  }, [])

  const remove = useCallback((productId: string) => {
    removeFromWishlist(productId)
  }, [])

  const isWished = useCallback((productId: string) => {
    return items.some(i => i.productId === productId)
  }, [items])

  return {
    items,
    count: items.length,
    add,
    remove,
    isWished,
    clear: clearWishlist,
  }
}
