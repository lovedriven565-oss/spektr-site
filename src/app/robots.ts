import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      {
        userAgent: ['GPTBot', 'ChatGPT-User', 'PerplexityBot', 'claudebot'],
        allow: '/',
      }
    ],
    sitemap: 'https://spectrclean.by/sitemap.xml',
  }
}
