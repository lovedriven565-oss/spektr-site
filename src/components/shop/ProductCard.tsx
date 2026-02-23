'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ShoppingCart, ExternalLink, Heart, Tag } from 'lucide-react'
import type { Product } from '@/types/marketplace'
import { useCart } from '@/store/cart'
import { useWishlist } from '@/store/wishlist'
import { isBusiness } from '@/store/customer'

export default function ProductCard({ product }: { product: Product }) {
  const { addProduct, isInCart } = useCart()
  const { add: addWish, remove: removeWish, isWished } = useWishlist()
  const inCart = isInCart(product.id)
  const wished = isWished(product.id)

  const showTierPrice = isBusiness() && product.priceTiers && product.priceTiers.length > 0
  const lowestTier = showTierPrice
    ? product.priceTiers!.reduce((min, t) => t.price < min.price ? t : min, product.priceTiers![0])
    : null

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (product.purchaseMode !== 'partner') {
      addProduct(product)
    }
  }

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    wished ? removeWish(product.id) : addWish(product.id)
  }

  return (
    <div className="group card flex flex-col h-full relative">
      {/* Badges */}
      <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5">
        {product.featured && (
          <span className="text-[10px] font-bold bg-gradient-to-r from-indigo-600 to-cyan-500 text-white px-2 py-0.5 rounded-full">
            ХИТ
          </span>
        )}
        {product.compareAtPrice && product.compareAtPrice > product.price && (
          <span className="text-[10px] font-bold bg-red-500 text-white px-2 py-0.5 rounded-full">
            -{Math.round((1 - product.price / product.compareAtPrice) * 100)}%
          </span>
        )}
        {product.purchaseMode === 'partner' && (
          <span className="text-[10px] font-medium bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">
            Партнёр
          </span>
        )}
        {showTierPrice && (
          <span className="text-[10px] font-medium bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full">
            ОПТ
          </span>
        )}
      </div>

      {/* Wishlist */}
      <button
        onClick={handleWishlistToggle}
        className="absolute top-3 left-3 z-10 p-1.5 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white shadow-sm transition"
        aria-label={wished ? 'Убрать из избранного' : 'В избранное'}
      >
        <Heart className={`w-4 h-4 ${wished ? 'fill-red-500 text-red-500' : 'text-slate-400'}`} />
      </button>

      {/* Image */}
      <Link href={`/shop/product/${product.slug}`} className="block mb-4">
        <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-slate-100">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
        </div>
      </Link>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        <Link href={`/shop/brand/${product.brandId}`} className="text-xs text-indigo-500 font-medium mb-1 hover:underline">
          {product.brandName}
        </Link>
        <Link href={`/shop/product/${product.slug}`} className="text-sm font-semibold text-slate-800 mb-1 line-clamp-2 hover:text-indigo-600 transition">
          {product.name}
        </Link>
        <p className="text-xs text-slate-500 mb-3 line-clamp-2">{product.shortDescription}</p>

        {/* Tags */}
        {product.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {product.tags.slice(0, 3).map(tag => (
              <span key={tag} className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Price */}
        <div className="mt-auto">
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-lg font-bold text-slate-900">{product.price.toFixed(2)} BYN</span>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="text-sm text-slate-400 line-through">{product.compareAtPrice.toFixed(2)}</span>
            )}
            <span className="text-xs text-slate-400">/ {product.unit}</span>
          </div>

          {lowestTier && (
            <div className="text-xs text-indigo-600 mb-2 flex items-center gap-1">
              <Tag className="w-3 h-3" />
              от {lowestTier.minQty} шт — {lowestTier.price.toFixed(2)} BYN
            </div>
          )}

          {/* Promo Code */}
          {product.partner?.promoCode && (
            <div className="text-xs bg-amber-50 border border-amber-200 text-amber-700 rounded-lg px-2.5 py-1.5 mb-3 flex items-center gap-1.5">
              <Tag className="w-3 h-3" />
              Промокод: <span className="font-bold">{product.partner.promoCode}</span>
            </div>
          )}

          {/* CTA */}
          {product.purchaseMode === 'partner' ? (
            <Link
              href={`/shop/product/${product.slug}`}
              className="btn w-full text-center text-sm py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl transition"
            >
              <ExternalLink className="w-4 h-4 mr-1.5" /> Купить у партнёра
            </Link>
          ) : (
            <button
              onClick={handleAddToCart}
              disabled={inCart}
              className={`btn w-full text-sm py-2 rounded-xl transition flex items-center justify-center ${
                inCart
                  ? 'bg-green-50 text-green-600 border border-green-200 cursor-default'
                  : 'btn-primary'
              }`}
            >
              <ShoppingCart className="w-4 h-4 mr-1.5" />
              {inCart ? 'В корзине' : 'В корзину'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
