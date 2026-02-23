'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart, ExternalLink, Heart, Tag, Minus, Plus, Check, Truck, Shield, ArrowRight } from 'lucide-react'
import type { Product } from '@/types/marketplace'
import { useCart } from '@/store/cart'
import { useWishlist } from '@/store/wishlist'
import { isBusiness } from '@/store/customer'
import { buildPartnerUrl, trackOutboundClick } from '@/services/analytics/outbound'
import { scoreRelatedProducts } from '@/services/recommendations/scoring'
import ProductCard from './ProductCard'

interface ProductDetailProps {
  product: Product
  allProducts: Product[]
}

export default function ProductDetail({ product, allProducts }: ProductDetailProps) {
  const [qty, setQty] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const { addProduct, isInCart } = useCart()
  const { add: addWish, remove: removeWish, isWished } = useWishlist()

  const inCart = isInCart(product.id)
  const wished = isWished(product.id)
  const showBusiness = isBusiness()

  const currentPrice = showBusiness && product.priceTiers
    ? product.priceTiers.reduce((best, tier) => qty >= tier.minQty ? tier.price : best, product.price)
    : product.price

  const related = scoreRelatedProducts(product, allProducts).slice(0, 4)

  const handleAddToCart = () => {
    if (product.purchaseMode !== 'partner') {
      addProduct(product, qty, currentPrice !== product.price ? currentPrice : undefined)
    }
  }

  const handlePartnerClick = () => {
    trackOutboundClick(product)
    window.open(buildPartnerUrl(product), '_blank', 'noopener')
  }

  return (
    <>
      <section className="py-10 md:py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
            {/* Images */}
            <div>
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100 mb-4">
                <Image
                  src={product.images[activeImage] || product.images[0]}
                  alt={product.name}
                  fill
                  className="object-contain p-8"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
              {product.images.length > 1 && (
                <div className="flex gap-3">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition ${
                        i === activeImage ? 'border-indigo-500' : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <Image src={img} alt="" fill className="object-contain p-2" sizes="80px" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div>
              <Link href={`/shop/brand/${product.brandId}`} className="text-sm text-indigo-500 font-medium hover:underline">
                {product.brandName}
              </Link>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mt-2 mb-3">{product.name}</h1>
              <p className="text-slate-600 mb-6">{product.description}</p>

              {/* Availability */}
              <div className="flex items-center gap-2 mb-4">
                {product.availability === 'in_stock' ? (
                  <span className="flex items-center gap-1.5 text-sm text-green-600">
                    <Check className="w-4 h-4" /> В наличии
                  </span>
                ) : product.availability === 'preorder' ? (
                  <span className="flex items-center gap-1.5 text-sm text-amber-600">
                    <Truck className="w-4 h-4" /> Предзаказ{product.leadTimeDays ? ` (${product.leadTimeDays} дн.)` : ''}
                  </span>
                ) : (
                  <span className="text-sm text-red-500">Нет в наличии</span>
                )}
              </div>

              {/* Price */}
              <div className="bg-slate-50 rounded-2xl p-6 mb-6">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-3xl font-bold text-slate-900">{currentPrice.toFixed(2)} BYN</span>
                  {product.compareAtPrice && product.compareAtPrice > product.price && (
                    <span className="text-lg text-slate-400 line-through">{product.compareAtPrice.toFixed(2)} BYN</span>
                  )}
                  <span className="text-sm text-slate-400">/ {product.unit}</span>
                </div>

                {/* Price tiers */}
                {product.priceTiers && product.priceTiers.length > 0 && (
                  <div className="mt-3 space-y-1">
                    <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-2">Оптовые цены</p>
                    <div className="grid grid-cols-2 gap-2">
                      {product.priceTiers.map((tier, i) => (
                        <div
                          key={i}
                          className={`text-sm px-3 py-2 rounded-lg border ${
                            qty >= tier.minQty
                              ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                              : 'bg-white border-slate-200 text-slate-600'
                          }`}
                        >
                          от {tier.minQty} шт — <span className="font-semibold">{tier.price.toFixed(2)} BYN</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Partner promo */}
                {product.partner?.promoCode && (
                  <div className="mt-4 bg-amber-50 border border-amber-200 text-amber-700 rounded-xl px-4 py-3 flex items-center gap-2">
                    <Tag className="w-4 h-4 flex-shrink-0" />
                    <div>
                      <span className="text-sm">Промокод: </span>
                      <span className="font-bold text-base">{product.partner.promoCode}</span>
                      {product.partner.termsNote && (
                        <p className="text-xs text-amber-600 mt-0.5">{product.partner.termsNote}</p>
                      )}
                    </div>
                  </div>
                )}

                {/* Qty + CTA */}
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  {product.purchaseMode !== 'partner' && (
                    <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden">
                      <button
                        onClick={() => setQty(Math.max(1, qty - 1))}
                        className="px-3 py-2.5 text-slate-600 hover:bg-slate-50 transition"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-4 py-2.5 text-sm font-semibold min-w-[3rem] text-center">{qty}</span>
                      <button
                        onClick={() => setQty(qty + 1)}
                        className="px-3 py-2.5 text-slate-600 hover:bg-slate-50 transition"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {product.purchaseMode === 'partner' ? (
                    <button
                      onClick={handlePartnerClick}
                      className="btn flex-1 text-center bg-amber-500 hover:bg-amber-600 text-white rounded-xl py-3 transition flex items-center justify-center"
                    >
                      <ExternalLink className="w-5 h-5 mr-2" />
                      Купить у {product.partner?.sellerName || 'партнёра'}
                    </button>
                  ) : (
                    <button
                      onClick={handleAddToCart}
                      disabled={inCart}
                      className={`btn flex-1 rounded-xl py-3 transition flex items-center justify-center ${
                        inCart ? 'bg-green-50 text-green-600 border border-green-200' : 'btn-primary'
                      }`}
                    >
                      <ShoppingCart className="w-5 h-5 mr-2" />
                      {inCart ? 'Уже в корзине' : `В корзину — ${(currentPrice * qty).toFixed(2)} BYN`}
                    </button>
                  )}

                  <button
                    onClick={() => wished ? removeWish(product.id) : addWish(product.id)}
                    className={`p-3 rounded-xl border transition ${
                      wished ? 'border-red-200 bg-red-50' : 'border-slate-200 hover:bg-slate-50'
                    }`}
                    aria-label="В избранное"
                  >
                    <Heart className={`w-5 h-5 ${wished ? 'fill-red-500 text-red-500' : 'text-slate-400'}`} />
                  </button>
                </div>
              </div>

              {/* Attributes */}
              {product.attributes.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-slate-800 mb-3">Характеристики</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {product.attributes.map(attr => (
                      <div key={attr.key} className="flex justify-between bg-slate-50 rounded-lg px-3 py-2">
                        <span className="text-xs text-slate-500">{attr.label}</span>
                        <span className="text-xs font-medium text-slate-800">
                          {attr.value}{attr.unit ? ` ${attr.unit}` : ''}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Trust badges */}
              <div className="flex flex-wrap gap-4 text-xs text-slate-500">
                <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5" /> Гарантия качества</span>
                <span className="flex items-center gap-1"><Truck className="w-3.5 h-3.5" /> Доставка по Минску</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <>
          <div className="section-divider" />
          <section className="py-10 md:py-16 bg-slate-50/50">
            <div className="container-custom">
              <h2 className="text-2xl font-bold mb-8 text-center">С этим товаром покупают</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {related.map(({ product: rp }) => (
                  <ProductCard key={rp.id} product={rp} />
                ))}
              </div>
              <div className="mt-8 text-center">
                <Link href="/shop" className="btn btn-outline text-sm">
                  Весь каталог <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>
        </>
      )}
    </>
  )
}
