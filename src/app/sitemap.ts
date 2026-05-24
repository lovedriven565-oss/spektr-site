import { MetadataRoute } from 'next'
import { serviceLandings } from '@/content/serviceLandings'
import { blogPosts } from '@/content/blog'
import { locations } from '@/content/locations'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://spectrclean.by'

  const staticRoutes = [
    { route: '', priority: 1.0, changeFrequency: 'daily' as const },
    { route: '/services', priority: 0.9, changeFrequency: 'weekly' as const },
    { route: '/b2b', priority: 0.9, changeFrequency: 'weekly' as const },
    { route: '/private', priority: 0.9, changeFrequency: 'weekly' as const },
    { route: '/prices', priority: 0.9, changeFrequency: 'weekly' as const },
    { route: '/contacts', priority: 0.9, changeFrequency: 'weekly' as const },
    { route: '/portfolio', priority: 0.8, changeFrequency: 'weekly' as const },
    { route: '/specialization', priority: 0.8, changeFrequency: 'weekly' as const },
    { route: '/how', priority: 0.7, changeFrequency: 'monthly' as const },
    { route: '/quote', priority: 0.7, changeFrequency: 'monthly' as const },
    { route: '/documents', priority: 0.6, changeFrequency: 'monthly' as const },
    { route: '/blog', priority: 0.8, changeFrequency: 'weekly' as const },
    { route: '/privacy', priority: 0.4, changeFrequency: 'monthly' as const },
    { route: '/terms', priority: 0.4, changeFrequency: 'monthly' as const },
  ].map(({ route, priority, changeFrequency }) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }))

  const serviceRoutes = serviceLandings.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  const blogRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  const locationRoutes = locations.map((location) => ({
    url: `${baseUrl}/location/${location.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }))

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes, ...locationRoutes]
}
