import { MetadataRoute } from 'next'
import { serviceLandings } from '@/content/serviceLandings'
import { blogPosts } from '@/content/blog'
import { loadProducts, loadBrands, loadCategories } from '@/data/loadProducts'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://spektrclean.by'

  const staticPages = [
    '',
    '/services',
    '/b2b',
    '/prices',
    '/contacts',
    '/private',
    '/specialization',
    '/portfolio',
    '/how',
    '/quote',
    '/documents',
    '/blog',
    '/shop',
    '/cart',
    '/privacy',
    '/terms',
  ]

  const servicePages = serviceLandings.map(s => `/services/${s.slug}`)
  const blogPages = blogPosts.map(p => `/blog/${p.slug}`)
  const productPages = loadProducts().map(p => `/shop/product/${p.slug}`)
  const categoryPages = loadCategories().map(c => `/shop/category/${c.slug}`)
  const brandPages = loadBrands().map(b => `/shop/brand/${b.slug}`)

  const allPaths = [...staticPages, ...servicePages, ...blogPages, ...productPages, ...categoryPages, ...brandPages]

  const highPriority = new Set(['', '/services', '/b2b', '/prices', '/contacts'])
  const mediumHighPriority = new Set(['/private', '/specialization', '/portfolio', '/how', '/quote'])

  return allPaths.map(path => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: (path === '' || path === '/services' || path === '/shop')
      ? 'weekly' as const
      : path.startsWith('/blog/') ? 'monthly' as const
      : 'monthly' as const,
    priority: highPriority.has(path) ? (path === '' ? 1.0 : 0.9)
      : mediumHighPriority.has(path) ? 0.8
      : path.startsWith('/services/') ? 0.8
      : path.startsWith('/blog/') ? 0.6
      : path.startsWith('/shop/product/') ? 0.7
      : path.startsWith('/shop/') ? 0.6
      : 0.5,
  }))
}
