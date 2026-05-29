'use client';

import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight, User } from 'lucide-react';
import { blogPosts } from '@/content/blog';
import Breadcrumbs from '@/components/Breadcrumbs';
import { motion } from 'framer-motion';

interface Props {
  params: { slug: string };
}

export default function BlogSlugPageClient({ params }: Props) {
  const post = blogPosts.find(p => p.slug === params.slug);
  if (!post) notFound();

  const related = blogPosts.filter(p => p.slug !== post.slug && p.category === post.category).slice(0, 3);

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
      url: 'https://spectrclean.by',
    },
  };

  return (
    <div className="bg-black text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <div className="container-custom py-10 md:py-16">
        <Breadcrumbs
          items={[{ label: 'Блог', href: '/blog' }, { label: post.title }]}
          className="mb-8"
        />
        <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto"
        >
          <header className="mb-10">
            <p className="text-sm font-semibold text-emerald-400 mb-4 uppercase tracking-wider">
              {post.category}
            </p>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">{post.title}</h1>
            <p className="text-lg text-neutral-400 mb-8">{post.description}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-neutral-500 border-t border-b border-white/10 py-4">
              <span className="flex items-center gap-1.5"><User className="w-4 h-4" /> {post.author}</span>
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{new Date(post.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {post.readTime} чтения</span>
            </div>
          </header>

          <div
            className="prose prose-invert max-w-none prose-headings:font-bold prose-h2:text-2xl prose-h3:text-xl prose-p:text-neutral-300 prose-li:text-neutral-300 prose-strong:text-white prose-a:text-emerald-400 hover:prose-a:text-emerald-300"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </motion.article>
      </div>

      <div className="bg-white/5 py-16 md:py-24">
        <div className="container-custom max-w-4xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="p-8 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-transparent border border-white/10 text-center"
            >
                <h2 className="text-2xl md:text-3xl font-bold mb-3">Нужна профессиональная уборка?</h2>
                <p className="text-neutral-300 max-w-xl mx-auto mb-6">Запросите бесплатный аудит — выедем к вам в течение 24 часов.</p>
                <Link href="/quote" className="inline-flex items-center justify-center rounded-full bg-white text-black px-6 py-3 font-semibold hover:bg-neutral-200 transition-colors">
                    Запросить расчёт <ArrowRight className="ml-1.5 w-4 h-4" />
                </Link>
            </motion.div>

            {related.length > 0 && (
                 <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="mt-20"
                >
                    <h2 className="text-2xl font-bold mb-6 text-center">Похожие статьи</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {related.map(p => (
                            <Link key={p.slug} href={`/blog/${p.slug}`} className="group block p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all">
                                <p className="text-xs font-semibold text-emerald-400 mb-2 uppercase tracking-wide">{p.category}</p>
                                <h3 className="font-semibold text-white group-hover:text-emerald-400 transition mb-3">{p.title}</h3>
                                <span className="text-xs text-neutral-500 flex items-center gap-1.5">
                                    {p.readTime} <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                                </span>
                            </Link>
                        ))}
                    </div>
                </motion.div>
            )}
        </div>
      </div>
    </div>
  );
}
