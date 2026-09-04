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
        // AI answer/citation crawlers — feed Google AI Overviews, ChatGPT Search,
        // Perplexity, Gemini and Apple Intelligence. Keeping these open matters for
        // "best клининг в Минске"-type AI answers, not just classic blue links.
        userAgent: [
          'GPTBot',
          'ChatGPT-User',
          'OAI-SearchBot',
          'ClaudeBot',
          'Claude-User',
          'Claude-SearchBot',
          'PerplexityBot',
          'Perplexity-User',
          'Google-Extended',
          'Applebot-Extended',
          'Amazonbot',
          'meta-externalagent',
        ],
        allow: '/',
        disallow: ['/api/', '/private/'],
      },
    ],
    sitemap: 'https://spectrclean.by/sitemap.xml',
    host: 'https://spectrclean.by',
  }
}
