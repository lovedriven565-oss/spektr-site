import { MetadataRoute } from 'next'
import { serviceLandings } from '@/content/serviceLandings'
import { blogPosts } from '@/content/blog'
import { locations } from '@/content/locations'

const baseUrl = 'https://spectrclean.by'

const SERVICE_BATCH_DATE = new Date('2026-07-01')
const SITE_REFRESH_DATE = new Date('2026-07-28')
const LEGAL_DATE = new Date('2024-09-01')

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}`,           lastModified: SITE_REFRESH_DATE, changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${baseUrl}/business`,  lastModified: SITE_REFRESH_DATE, changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${baseUrl}/home`,      lastModified: SITE_REFRESH_DATE, changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${baseUrl}/services`,  lastModified: SERVICE_BATCH_DATE, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/locations`, lastModified: SITE_REFRESH_DATE, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/quote`,     lastModified: SITE_REFRESH_DATE, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/portfolio`, lastModified: SERVICE_BATCH_DATE, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/promotions`, lastModified: SITE_REFRESH_DATE, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/blog`,      lastModified: SITE_REFRESH_DATE, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${baseUrl}/ai-scan`,   lastModified: SITE_REFRESH_DATE, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/a1`,         lastModified: SITE_REFRESH_DATE, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/privacy`,   lastModified: LEGAL_DATE,        changeFrequency: 'yearly',  priority: 0.3 },
    { url: `${baseUrl}/terms`,     lastModified: LEGAL_DATE,        changeFrequency: 'yearly',  priority: 0.3 },
    { url: `${baseUrl}/specialization`, lastModified: SERVICE_BATCH_DATE, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/prices`,    lastModified: SERVICE_BATCH_DATE, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/how`,       lastModified: LEGAL_DATE,        changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/contacts`,  lastModified: SITE_REFRESH_DATE, changeFrequency: 'monthly', priority: 0.7 },
    // Note: /b2b and /private are pure 301/308 redirects (to /business and /home)
    // and are intentionally excluded — sitemaps should only list final canonical URLs.
  ]

  const serviceRoutes = serviceLandings.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: SERVICE_BATCH_DATE,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  const locationRoutes = locations.map((location) => ({
    url: `${baseUrl}/locations/${location.slug}`,
    lastModified: SITE_REFRESH_DATE,
    changeFrequency: 'monthly' as const,
    priority: location.slug === 'minsk' ? 0.9 : 0.7,
  }))

  const blogRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...staticRoutes, ...serviceRoutes, ...locationRoutes, ...blogRoutes]
}

