import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { loadProducts, getProductBySlug } from '@/data/loadProducts'
import Breadcrumbs from '@/components/Breadcrumbs'
import ProductDetail from '@/components/shop/ProductDetail'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return loadProducts().map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProductBySlug(params.slug)
  if (!product) return {}

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.shortDescription,
    image: product.images[0],
    brand: { '@type': 'Brand', name: product.brandName },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'BYN',
      price: product.price,
      availability: product.availability === 'in_stock'
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
  }

  return {
    title: `${product.name} — Магазин SPEKTR`,
    description: product.shortDescription,
    alternates: { canonical: `/shop/product/${product.slug}` },
    other: { 'script:ld+json': JSON.stringify(jsonLd) },
  }
}

export default function ProductPage({ params }: Props) {
  const product = getProductBySlug(params.slug)
  if (!product) notFound()

  const allProducts = loadProducts()

  return (
    <div className="bg-white">
      <Breadcrumbs items={[
        { label: 'Магазин средств', href: '/shop' },
        { label: product.categoryName, href: `/shop/category/${product.categoryId}` },
        { label: product.name },
      ]} />
      <ProductDetail product={product} allProducts={allProducts} />
    </div>
  )
}
