import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { loadProducts, loadBrands, loadCategories, getBrandBySlug, getProductsByBrand } from '@/data/loadProducts'
import Breadcrumbs from '@/components/Breadcrumbs'
import ShopCatalog from '@/components/shop/ShopCatalog'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return loadBrands().map(b => ({ slug: b.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const brand = getBrandBySlug(params.slug)
  if (!brand) return {}
  return {
    title: `${brand.seoTitle || brand.name} — Магазин SPEKTR`,
    description: brand.seoDescription || `Профессиональная продукция ${brand.name} для клининга. Купить в Минске с доставкой.`,
    alternates: { canonical: `/shop/brand/${brand.slug}` },
  }
}

export default function BrandPage({ params }: Props) {
  const brand = getBrandBySlug(params.slug)
  if (!brand) notFound()

  const products = getProductsByBrand(params.slug)
  const brands = loadBrands()
  const categories = loadCategories()

  return (
    <div className="bg-white">
      <Breadcrumbs items={[
        { label: 'Магазин средств', href: '/shop' },
        { label: brand.name },
      ]} />

      <section className="hero-gradient py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 gradient-text">{brand.name}</h1>
            {brand.description && (
              <p className="text-lg text-slate-300">{brand.description}</p>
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
            initialBrand={params.slug}
          />
        </div>
      </section>
    </div>
  )
}
