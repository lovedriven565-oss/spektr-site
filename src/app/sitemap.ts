import { MetadataRoute } from 'next'
import { serviceLandings } from '@/content/serviceLandings'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://spektrclean.by'

  const staticPages = [
    '',
    '/services',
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

  return [...staticPages, ...servicePages].map(path => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '' ? 'weekly' : 'monthly' as const,
    priority: path === '' ? 1.0 : path.startsWith('/services/') ? 0.8 : 0.7,
  }))
}
