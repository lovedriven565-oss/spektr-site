'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import { ArrowRight, Package } from 'lucide-react'
import type { Product } from '@/types/marketplace'
import { marketplaceServices } from '@/services/recommendations/service-map'
import ProductCard from './ProductCard'

interface ServiceCrossSellProps {
  serviceSlug: string
  products: Product[]
  limit?: number
}

export default function ServiceCrossSell({ serviceSlug, products, limit = 4 }: ServiceCrossSellProps) {
  const recommended = useMemo(() => {
    const service = marketplaceServices.find(s => s.slug === serviceSlug)
    if (!service) return []

    const tagSet = new Set(service.tags)
    const brandSet = new Set(service.brandAffinities)

    const scored = products.map(product => {
      let score = 0
      const brandSlug = product.brandName.toLowerCase().replace(/\s+/g, '-').replace(/[äö]/g, m => m === 'ä' ? 'a' : 'o')

      // brand affinity +3
      if (brandSet.has(brandSlug)) score += 3

      // tag overlap +1 each
      for (const tag of product.tags) {
        if (tagSet.has(tag)) score += 1
      }

      // featured bonus
      if (product.featured) score += 1

      // internal products preferred
      if (product.purchaseMode === 'internal') score += 0.5

      return { product, score }
    })

    return scored
      .filter(s => s.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map(s => s.product)
  }, [serviceSlug, products, limit])

  if (recommended.length === 0) return null

  return (
    <section className="py-16 md:py-20 bg-slate-50/50">
      <div className="container-custom">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 bg-indigo-50 px-4 py-1.5 rounded-full mb-4">
              <Package className="w-4 h-4" /> Рекомендуем
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Профессиональные средства для этой услуги</h2>
            <p className="text-slate-500">Те же средства, которыми работают наши бригады — доступны для заказа</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommended.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link href="/shop" className="btn btn-outline text-sm">
              Весь каталог средств <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
