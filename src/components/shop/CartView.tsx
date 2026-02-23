'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Minus, Plus, Trash2, ShoppingCart, ArrowRight, ArrowLeft } from 'lucide-react'
import { useCart } from '@/store/cart'
import type { Product } from '@/types/marketplace'

interface CartViewProps {
  products: Product[]
}

export default function CartView({ products }: CartViewProps) {
  const { productLines, productCount, total, updateQty, removeProduct, clear } = useCart()

  const getProduct = (id: string) => products.find(p => p.id === id)

  if (productCount === 0) {
    return (
      <section className="py-20">
        <div className="container-custom text-center">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="w-10 h-10 text-slate-300" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800 mb-3">Корзина пуста</h1>
          <p className="text-slate-500 mb-8">Добавьте товары из каталога</p>
          <Link href="/shop" className="btn btn-primary">
            Перейти в магазин <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="py-10 md:py-16">
      <div className="container-custom">
        <h1 className="text-2xl md:text-3xl font-bold mb-8">Корзина</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-4">
            {productLines.map(line => {
              const product = getProduct(line.productId)
              if (!product) return null
              const lineTotal = (line.unitPrice || product.price) * line.quantity

              return (
                <div key={line.productId} className="flex gap-4 p-4 rounded-2xl border border-slate-200/60 bg-white shadow-sm">
                  <Link href={`/shop/product/${product.slug}`} className="flex-shrink-0">
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-slate-100">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-contain p-2"
                        sizes="80px"
                      />
                    </div>
                  </Link>

                  <div className="flex-1 min-w-0">
                    <Link href={`/shop/product/${product.slug}`} className="text-sm font-semibold text-slate-800 hover:text-indigo-600 line-clamp-1 transition">
                      {product.name}
                    </Link>
                    <p className="text-xs text-slate-500 mt-0.5">{product.brandName}</p>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden">
                        <button
                          onClick={() => updateQty(line.productId, line.quantity - 1)}
                          className="px-2.5 py-1.5 text-slate-600 hover:bg-slate-50 transition"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 py-1.5 text-sm font-semibold min-w-[2.5rem] text-center">{line.quantity}</span>
                        <button
                          onClick={() => updateQty(line.productId, line.quantity + 1)}
                          className="px-2.5 py-1.5 text-slate-600 hover:bg-slate-50 transition"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="text-sm font-bold text-slate-900">{lineTotal.toFixed(2)} BYN</span>
                        <button
                          onClick={() => removeProduct(line.productId)}
                          className="p-1.5 text-slate-400 hover:text-red-500 transition"
                          aria-label="Удалить"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}

            <div className="flex items-center justify-between pt-4">
              <Link href="/shop" className="text-sm text-indigo-600 hover:underline flex items-center gap-1">
                <ArrowLeft className="w-4 h-4" /> Продолжить покупки
              </Link>
              <button onClick={clear} className="text-sm text-red-500 hover:text-red-600 transition">
                Очистить корзину
              </button>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-slate-50 rounded-2xl p-6 border border-slate-200/60">
              <h2 className="text-lg font-semibold mb-4">Итого</h2>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Товаров</span>
                  <span className="font-medium">{productCount} шт.</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Сумма</span>
                  <span className="font-medium">{total.toFixed(2)} BYN</span>
                </div>
                <div className="border-t border-slate-200 pt-3 flex justify-between">
                  <span className="font-semibold">К оплате</span>
                  <span className="text-xl font-bold text-slate-900">{total.toFixed(2)} BYN</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="btn btn-primary w-full text-center py-3 rounded-xl"
              >
                Оформить заказ
              </Link>

              <p className="text-[11px] text-slate-400 text-center mt-3">
                Доставка рассчитывается на этапе оформления
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
