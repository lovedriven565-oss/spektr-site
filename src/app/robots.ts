import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/private/'],
      },
      {
        userAgent: ['GPTBot', 'ChatGPT-User', 'PerplexityBot', 'claudebot'],
        allow: '/',
        disallow: ['/api/', '/private/'],
      },
    ],
    sitemap: 'https://spectrclean.by/sitemap.xml',
  }
}
