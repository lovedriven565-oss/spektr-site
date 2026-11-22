import type { Metadata } from 'next'
import '@/platform-v2/styles/Blog.css'
import { blogPosts } from '@/content/blog'
import BlogFilter from '@/platform-v2/components/BlogFilter'
import LeadCTA from '@/platform-v2/components/LeadCTA'
import V2Footer from '@/platform-v2/components/V2Footer'
import Reveal from '@/platform-v2/components/Reveal'
import { generateBreadcrumbSchema } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Блог о клининге | Спектр Клининг — экспертные статьи с 2019 года',
  description:
    'Профессиональные статьи о технологиях клининга, уборке после ремонта, химчистке мебели и мойке окон. ИП Гущенков Иван Александрович, УНП 193209523, работаем с 2019 года.',
  alternates: { canonical: 'https://spectrclean.by/blog' },
  openGraph: {
    title: 'Блог о клининге | Спектр Клининг — экспертные статьи с 2019 года',
    description: 'Профессиональные статьи о технологиях клининга, уборке после ремонта, химчистке мебели и мойке окон.',
    type: 'website',
    locale: 'ru_BY',
    siteName: 'Спектр Клининг',
    url: 'https://spectrclean.by/blog',
    images: [{ url: 'https://spectrclean.by/images/covers/hero-main.webp', width: 1200, height: 630, alt: 'Блог о клининге — Спектр Клининг' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Блог о клининге | Спектр Клининг',
    description: 'Профессиональные статьи о технологиях клининга. Экспертные статьи с 2019 года.',
    images: ['https://spectrclean.by/images/covers/hero-main.webp'],
  },
}

const categories = ['Все', ...Array.from(new Set(blogPosts.map((p) => p.category)))]

export default function V2BlogPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
    { name: 'Блог', url: 'https://spectrclean.by/blog' },
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section className="v2-blog-hero v2-section">
        <div className="v2-container">
          <div className="v2-blog-hero__inner">
            <div className="v2-blog-hero__text">
              <p className="v2-eyebrow v2-blog-hero__eyebrow">Экспертный блог</p>
              <h1 className="v2-display v2-blog-hero__h1">
                Технологии<br />
                и кейсы клининга
              </h1>
              <p className="v2-lede v2-blog-hero__sub">
                Честные ответы о профессиональном клининге: технологии, разбор ошибок и
                реальные кейсы с объектов. Команда Спектр Клининг — с 2019 года в Минске.
              </p>
            </div>
            <div className="v2-blog-hero__stats">
              <div className="v2-blog-hero__stat">
                <span className="v2-blog-hero__statval">{blogPosts.length}</span>
                <span className="v2-blog-hero__statlabel">экспертных статей</span>
              </div>
              <div className="v2-blog-hero__stat">
                <span className="v2-blog-hero__statval">7+</span>
                <span className="v2-blog-hero__statlabel">лет в клининге</span>
              </div>
              <div className="v2-blog-hero__stat">
                <span className="v2-blog-hero__statval">2019</span>
                <span className="v2-blog-hero__statlabel">год основания</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BlogFilter posts={blogPosts} categories={categories} />

      <Reveal>
        <LeadCTA />
      </Reveal>
      <V2Footer />
    </>
  )
}
