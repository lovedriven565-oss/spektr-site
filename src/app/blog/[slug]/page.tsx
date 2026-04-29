import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Calendar, Clock, ArrowRight, User } from 'lucide-react'
import { blogPosts } from '@/content/blog'
import Breadcrumbs from '@/components/Breadcrumbs'

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return blogPosts.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = blogPosts.find(p => p.slug === params.slug)
  if (!post) return {}
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: { canonical: `https://spektrclean.by/blog/${post.slug}` },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      type: 'article',
      locale: 'be_BY',
      publishedTime: post.date,
      authors: [post.author],
    },
  }
}

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts.find(p => p.slug === params.slug)
  if (!post) notFound()

  const related = blogPosts.filter(p => p.slug !== post.slug && p.category === post.category).slice(0, 3)

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { '@type': 'Person', name: post.author },
    publisher: {
      '@type': 'Organization',
      name: 'SPEKTR Cleaning',
      url: 'https://spektrclean.by',
    },
  }

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <Breadcrumbs items={[
        { label: 'Блог', href: '/blog' },
        { label: post.title },
      ]} />

      <article className="py-12 md:py-16">
        <div className="container-custom max-w-3xl mx-auto">
          <header className="mb-10">
            <span className="inline-block mb-4 text-xs font-semibold text-indigo-500 uppercase tracking-widest border border-indigo-200 rounded-full px-3 py-1">
              {post.category}
            </span>
            <h1 className="text-2xl md:text-4xl font-bold text-slate-900 mb-4">{post.title}</h1>
            <p className="text-lg text-slate-500 mb-6">{post.description}</p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400 border-t border-b border-slate-100 py-3">
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4" /> {post.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                {new Date(post.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" /> {post.readTime} чтения
              </span>
            </div>
          </header>

          <div
            className="prose prose-slate max-w-none prose-headings:font-bold prose-h2:text-2xl prose-h3:text-xl prose-p:text-slate-600 prose-li:text-slate-600 prose-strong:text-slate-800"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white">
            <h2 className="text-xl font-bold mb-2 text-white">Нужна профессиональная уборка?</h2>
            <p className="text-white/80 text-sm mb-4">Запросите бесплатный аудит — выедем к вам в течение 24 часов.</p>
            <Link href="/quote" className="btn bg-white text-indigo-600 hover:bg-indigo-50 text-sm">
              Запросить расчёт <ArrowRight className="ml-1.5 w-4 h-4" />
            </Link>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="py-12 bg-slate-50/50">
          <div className="container-custom max-w-3xl mx-auto">
            <h2 className="text-xl font-bold mb-6">Похожие статьи</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {related.map(p => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="group card hover:border-indigo-200">
                  <span className="text-xs text-indigo-500 font-medium">{p.category}</span>
                  <h3 className="text-sm font-semibold mt-1 group-hover:text-indigo-600 transition">{p.title}</h3>
                  <span className="text-xs text-slate-400 mt-2 block flex items-center gap-1">
                    {p.readTime} <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
