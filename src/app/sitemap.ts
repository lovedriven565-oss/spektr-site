import { MetadataRoute } from 'next'
import { serviceLandings } from '@/content/serviceLandings'
import { loadProducts, loadBrands, loadCategories } from '@/data/loadProducts'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://spektrclean.by'

  const staticPages = [
    '',
    '/services',
    '/b2b',
    '/shop',
    '/cart',
    '/prices',
    '/specialization',
    '/how',
    '/portfolio',
    '/documents',
    '/private',
    '/quote',
    '/contacts',
    '/privacy',
    '/terms',
  ]

  const servicePages = serviceLandings.map(s => `/services/${s.slug}`)
  const productPages = loadProducts().map(p => `/shop/product/${p.slug}`)
  const categoryPages = loadCategories().map(c => `/shop/category/${c.slug}`)
  const brandPages = loadBrands().map(b => `/shop/brand/${b.slug}`)

  const allPaths = [...staticPages, ...servicePages, ...productPages, ...categoryPages, ...brandPages]

  return allPaths.map(path => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '' || path === '/shop' ? 'weekly' as const : 'monthly' as const,
    priority: path === '' ? 1.0
      : path === '/shop' || path === '/b2b' ? 0.9
      : path.startsWith('/shop/product/') ? 0.8
      : path.startsWith('/services/') ? 0.8
      : path.startsWith('/shop/') ? 0.7
      : 0.7,
  }))
}
