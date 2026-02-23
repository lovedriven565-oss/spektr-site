'use client'

import { useState } from 'react'
import { SlidersHorizontal, X } from 'lucide-react'
import type { Brand, Category } from '@/types/marketplace'

interface ShopFiltersProps {
  brands: Brand[]
  categories: Category[]
  selectedBrand: string | null
  selectedCategory: string | null
  selectedTags: string[]
  allTags: string[]
  onBrandChange: (brandSlug: string | null) => void
  onCategoryChange: (catSlug: string | null) => void
  onTagToggle: (tag: string) => void
  onReset: () => void
}

export default function ShopFilters({
  brands,
  categories,
  selectedBrand,
  selectedCategory,
  selectedTags,
  allTags,
  onBrandChange,
  onCategoryChange,
  onTagToggle,
  onReset,
}: ShopFiltersProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const hasActiveFilters = selectedBrand || selectedCategory || selectedTags.length > 0

  const filtersContent = (
    <div className="space-y-6">
      {/* Reset */}
      {hasActiveFilters && (
        <button
          onClick={onReset}
          className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-600 transition"
        >
          <X className="w-4 h-4" /> Сбросить фильтры
        </button>
      )}

      {/* Categories */}
      <div>
        <h3 className="text-sm font-semibold text-slate-800 mb-3">Категория</h3>
        <div className="space-y-1.5">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(selectedCategory === cat.slug ? null : cat.slug)}
              className={`block w-full text-left text-sm px-3 py-2 rounded-lg transition ${
                selectedCategory === cat.slug
                  ? 'bg-indigo-50 text-indigo-600 font-medium'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Brands */}
      <div>
        <h3 className="text-sm font-semibold text-slate-800 mb-3">Бренд</h3>
        <div className="space-y-1.5">
          {brands.map(brand => (
            <button
              key={brand.id}
              onClick={() => onBrandChange(selectedBrand === brand.slug ? null : brand.slug)}
              className={`block w-full text-left text-sm px-3 py-2 rounded-lg transition ${
                selectedBrand === brand.slug
                  ? 'bg-indigo-50 text-indigo-600 font-medium'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {brand.name}
            </button>
          ))}
        </div>
      </div>

      {/* Tags */}
      {allTags.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-slate-800 mb-3">Теги</h3>
          <div className="flex flex-wrap gap-2">
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => onTagToggle(tag)}
                className={`text-xs px-2.5 py-1 rounded-full border transition ${
                  selectedTags.includes(tag)
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )

  return (
    <>
      {/* Mobile trigger */}
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden flex items-center gap-2 text-sm text-slate-700 border border-slate-200 rounded-xl px-4 py-2.5 hover:bg-slate-50 transition"
      >
        <SlidersHorizontal className="w-4 h-4" />
        Фильтры
        {hasActiveFilters && (
          <span className="w-5 h-5 bg-indigo-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
            {(selectedBrand ? 1 : 0) + (selectedCategory ? 1 : 0) + selectedTags.length}
          </span>
        )}
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/30" onClick={() => setMobileOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white p-6 overflow-y-auto shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">Фильтры</h2>
              <button onClick={() => setMobileOpen(false)} className="p-1 text-slate-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            {filtersContent}
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <div className="hidden md:block">
        {filtersContent}
      </div>
    </>
  )
}
