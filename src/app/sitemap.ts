import { MetadataRoute } from 'next'
import { serviceLandings } from '@/content/serviceLandings'
import { blogPosts } from '@/content/blog'
import { locations } from '@/content/locations'
import { MATRIX_CITY_SERVICE_SLUGS } from '@/lib/localizeService'

const baseUrl = 'https://spectrclean.by'

// lastModified is intentionally omitted for pages without a trustworthy
// content date — Google ignores inaccurate lastmod values anyway.
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}`,           changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${baseUrl}/business`,  changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${baseUrl}/home`,      changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${baseUrl}/services`,  changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/locations`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/quote`,     changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/portfolio`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/promotions`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/blog`,      changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${baseUrl}/privacy`,   changeFrequency: 'yearly',  priority: 0.3 },
    { url: `${baseUrl}/terms`,     changeFrequency: 'yearly',  priority: 0.3 },
    { url: `${baseUrl}/specialization`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/prices`,    changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/how`,       changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/contacts`,  changeFrequency: 'monthly', priority: 0.7 },
    // Notes:
    // - /b2b and /private are pure 301/308 redirects — excluded.
    // - /a1 is a hidden partner landing (noindex) — excluded.
    // Sitemaps should only list final canonical, indexable URLs.
  ]

  const serviceRoutes = serviceLandings.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  const locationRoutes = locations.map((location) => ({
    url: `${baseUrl}/locations/${location.slug}`,
    changeFrequency: 'monthly' as const,
    priority: location.slug === 'minsk' ? 0.9 : 0.7,
  }))

  // Regional service×city matrix (Minsk excluded — /services/* already owns it).
  // Only high-ticket B2B services are multiplied by regional cities; consumer
  // combinations are intentionally absent because the company does not serve
  // small household orders outside Minsk.
  const matrixCities = locations.filter((l) => l.slug !== 'minsk' && l.type === 'city')
  const cityMatrixRoutes = matrixCities.flatMap((location) =>
    serviceLandings
      .filter((service) => MATRIX_CITY_SERVICE_SLUGS.includes(service.slug))
      .map((service) => ({
        url: `${baseUrl}/locations/${location.slug}/${service.slug}`,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      })),
  )
  // Точечные локации (ЖК «Минск-Мир») — матрица только по B2C-услугам
  const matrixB2c = [
    'uborka-kvartir','generalnaya-uborka','uborka-posle-stroitelstva','myte-okon-i-vitrin',
    'himchistka-mebeli','himchistka-kovrov','himchistka-divanov','himchistka-matrasov','uborka-kottedzhej',
  ]
  const districtMatrixRoutes = locations
    .filter((l) => l.type === 'district')
    .flatMap((location) =>
      serviceLandings.filter((service) => matrixB2c.includes(service.slug)).map((service) => ({
        url: `${baseUrl}/locations/${location.slug}/${service.slug}`,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      })),
    )
  const matrixRoutes = [...cityMatrixRoutes, ...districtMatrixRoutes]

  const blogRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt ?? post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...staticRoutes, ...serviceRoutes, ...locationRoutes, ...matrixRoutes, ...blogRoutes]
}

