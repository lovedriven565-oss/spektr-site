'use client'

import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'
import { useCart } from '@/store/cart'

export default function CartBadge() {
  const { productCount } = useCart()

  return (
    <Link
      href="/cart"
      className="relative p-2 text-slate-700 hover:text-indigo-600 transition"
      aria-label={`Корзина: ${productCount} товаров`}
    >
      <ShoppingCart className="w-5 h-5" />
      {productCount > 0 && (
        <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-indigo-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
          {productCount > 99 ? '99+' : productCount}
        </span>
      )}
    </Link>
  )
}
