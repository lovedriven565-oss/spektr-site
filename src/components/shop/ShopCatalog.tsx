'use client'

import { useState, useMemo } from 'react'
import { Search } from 'lucide-react'
import type { Product, Brand, Category } from '@/types/marketplace'
import ProductCard from './ProductCard'
import ShopFilters from './ShopFilters'

interface ShopCatalogProps {
  products: Product[]
  brands: Brand[]
  categories: Category[]
  initialBrand?: string
  initialCategory?: string
}

export default function ShopCatalog({
  products,
  brands,
  categories,
  initialBrand,
  initialCategory,
}: ShopCatalogProps) {
  const [search, setSearch] = useState('')
  const [selectedBrand, setSelectedBrand] = useState<string | null>(initialBrand || null)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(initialCategory || null)
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [sortBy, setSortBy] = useState<'default' | 'price_asc' | 'price_desc' | 'name'>('default')

  const allTags = useMemo(() => {
    const tagCount = new Map<string, number>()
    products.forEach(p => p.tags.forEach(t => tagCount.set(t, (tagCount.get(t) || 0) + 1)))
    return Array.from(tagCount.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 15)
      .map(([tag]) => tag)
  }, [products])

  const filtered = useMemo(() => {
    let result = [...products]

    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.brandName.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      )
    }

    if (selectedBrand) {
      result = result.filter(p => p.brandId === selectedBrand)
    }

    if (selectedCategory) {
      result = result.filter(p => p.categoryId === selectedCategory)
    }

    if (selectedTags.length > 0) {
      result = result.filter(p => selectedTags.some(t => p.tags.includes(t)))
    }

    switch (sortBy) {
      case 'price_asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price_desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name))
        break
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }

    return result
  }, [products, search, selectedBrand, selectedCategory, selectedTags, sortBy])

  const handleTagToggle = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    )
  }

  const handleReset = () => {
    setSearch('')
    setSelectedBrand(null)
    setSelectedCategory(null)
    setSelectedTags([])
    setSortBy('default')
  }

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Sidebar */}
      <aside className="md:w-64 flex-shrink-0">
        <ShopFilters
          brands={brands}
          categories={categories}
          selectedBrand={selectedBrand}
          selectedCategory={selectedCategory}
          selectedTags={selectedTags}
          allTags={allTags}
          onBrandChange={setSelectedBrand}
          onCategoryChange={setSelectedCategory}
          onTagToggle={handleTagToggle}
          onReset={handleReset}
        />
      </aside>

      {/* Main */}
      <div className="flex-1">
        {/* Search + Sort bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Поиск по названию, бренду, тегу..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300 transition"
            />
          </div>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as typeof sortBy)}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value="default">По умолчанию</option>
            <option value="price_asc">Цена: по возрастанию</option>
            <option value="price_desc">Цена: по убыванию</option>
            <option value="name">По названию</option>
          </select>
        </div>

        {/* Results count */}
        <p className="text-sm text-slate-500 mb-4">
          {filtered.length === products.length
            ? `${products.length} товаров`
            : `${filtered.length} из ${products.length} товаров`}
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-slate-500 text-lg mb-2">Товары не найдены</p>
            <p className="text-sm text-slate-400 mb-4">Попробуйте изменить фильтры или поисковый запрос</p>
            <button onClick={handleReset} className="btn btn-outline text-sm">
              Сбросить фильтры
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
