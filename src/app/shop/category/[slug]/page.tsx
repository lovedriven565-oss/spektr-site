import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { loadProducts, loadBrands, loadCategories, getCategoryBySlug, getProductsByCategory } from '@/data/loadProducts'
import Breadcrumbs from '@/components/Breadcrumbs'
import ShopCatalog from '@/components/shop/ShopCatalog'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return loadCategories().map(c => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cat = getCategoryBySlug(params.slug)
  if (!cat) return {}
  return {
    title: `${cat.seoTitle || cat.name} — Магазин SPEKTR`,
    description: cat.seoDescription || `Купить ${cat.name.toLowerCase()} для профессионального клининга. Доставка по Минску.`,
    alternates: { canonical: `/shop/category/${cat.slug}` },
  }
}

export default function CategoryPage({ params }: Props) {
  const category = getCategoryBySlug(params.slug)
  if (!category) notFound()

  const products = getProductsByCategory(params.slug)
  const brands = loadBrands()
  const categories = loadCategories()

  return (
    <div className="bg-white">
      <Breadcrumbs items={[
        { label: 'Магазин средств', href: '/shop' },
        { label: category.name },
      ]} />

      <section className="hero-gradient py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 gradient-text">{category.name}</h1>
            {category.description && (
              <p className="text-lg text-slate-300">{category.description}</p>
            )}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-10 md:py-16">
        <div className="container-custom">
          <ShopCatalog
            products={products}
            brands={brands}
            categories={categories}
            initialCategory={params.slug}
          />
        </div>
      </section>
    </div>
  )
}
