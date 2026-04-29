import type { Metadata } from 'next'
import Link from 'next/link'
import { Calendar, Clock, ArrowRight } from 'lucide-react'
import { blogPosts } from '@/content/blog'
import Breadcrumbs from '@/components/Breadcrumbs'
import AnimateOnScroll from '@/components/AnimateOnScroll'

export const metadata: Metadata = {
  title: 'Блог о клининге — советы, технологии, кейсы | Спектр',
  description: 'Профессиональный блог о клининге в Беларуси: технологии уборки, разбор кейсов, советы для управляющих объектами и владельцев бизнеса.',
  alternates: { canonical: 'https://spektrclean.by/blog' },
  openGraph: {
    title: 'Блог Спектр — о клининге в Беларуси',
    description: 'Технологии уборки, кейсы, советы для бизнеса.',
    type: 'website',
    locale: 'be_BY',
  },
}

const categories = [...new Set(blogPosts.map(p => p.category))]

export default function BlogPage() {
  return (
    <div className="bg-white">
      <Breadcrumbs items={[{ label: 'Блог' }]} />

      <section className="hero-gradient py-14 md:py-20">
        <div className="container-custom text-center max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold mb-6 gradient-text">
            Блог о клининге
          </h1>
          <p className="text-lg text-slate-300">
            Технологии, кейсы и практические советы от специалистов SPEKTR
          </p>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-12 md:py-16">
        <div className="container-custom">
          <div className="flex gap-2 flex-wrap mb-10">
            <span className="px-4 py-1.5 rounded-full bg-indigo-600 text-white text-sm font-medium">Все</span>
            {categories.map(cat => (
              <span key={cat} className="px-4 py-1.5 rounded-full bg-slate-100 text-slate-700 text-sm hover:bg-indigo-50 hover:text-indigo-600 cursor-pointer transition">
                {cat}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post, i) => (
              <AnimateOnScroll key={post.slug} delay={i * 0.05}>
                <Link href={`/blog/${post.slug}`} className="group flex flex-col card h-full hover:border-indigo-200 hover:shadow-indigo-500/10">
                  <span className="text-xs font-semibold text-indigo-500 mb-3 uppercase tracking-wide">{post.category}</span>
                  <h2 className="text-lg font-semibold text-slate-900 group-hover:text-indigo-600 transition mb-3 flex-grow">
                    {post.title}
                  </h2>
                  <p className="text-sm text-slate-600 mb-4 line-clamp-3">{post.description}</p>
                  <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-100 text-xs text-slate-400">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(post.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                    <span className="text-indigo-500 font-medium flex items-center gap-1">
                      Читать <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-14 bg-slate-50/50">
        <div className="container-custom text-center max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">Нужна консультация по клинингу?</h2>
          <p className="text-slate-500 mb-8">Задайте вопрос эксперту — ответим в течение часа.</p>
          <Link href="/quote" className="btn btn-primary">
            Запросить расчёт <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
