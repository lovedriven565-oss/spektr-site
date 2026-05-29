
'use client'

import { useState } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { blogPosts } from '@/content/blog';
import Breadcrumbs from '@/components/Breadcrumbs';
import { motion } from 'framer-motion';

// Metadata would be exported from a parent Server Component

const categories = ['Все', ...new Set(blogPosts.map(p => p.category))];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('Все');

  const filteredPosts = activeCategory === 'Все' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  const featuredPost = filteredPosts[0];
  const regularPosts = filteredPosts.slice(1);

  return (
    <div className="bg-black text-white">
      <div className="container-custom py-10 md:py-20">
        <Breadcrumbs items={[{ label: 'Блог' }]} className="mb-8" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Блог о клининге</h1>
          <p className="text-lg text-neutral-400 max-w-3xl">
            Технологии, кейсы и практические советы от специалистов SPEKTR.
          </p>
        </motion.div>

        <div className="flex flex-wrap gap-3 md:gap-4 my-12">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all border ${activeCategory === cat ? 'bg-white text-black border-white' : 'bg-transparent text-white border-white/20 hover:bg-white/10'}`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {featuredPost && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
                <Link href={`/blog/${featuredPost.slug}`} className="group block p-6 md:p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        <div>
                           <p className="text-sm font-semibold text-emerald-400 mb-3 uppercase tracking-wide">{featuredPost.category}</p>
                            <h2 className="text-2xl md:text-3xl font-bold text-white group-hover:text-emerald-400 transition mb-4">
                                {featuredPost.title}
                            </h2>
                            <p className="text-neutral-400 mb-6 line-clamp-3">{featuredPost.description}</p>
                            <div className="flex items-center justify-between text-xs text-neutral-500">
                                <div className="flex items-center gap-4">
                                    <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{new Date(featuredPost.date).toLocaleDateString('ru-RU', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                                    <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{featuredPost.readTime}</span>
                                </div>
                                <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                                    Читать <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                </span>
                            </div>
                        </div>
                         <div className="relative aspect-video rounded-lg overflow-hidden">
                            {/* Placeholder for an image - you would replace this with your actual image component */}
                            <div className="w-full h-full bg-white/10"></div>
                        </div>
                    </div>
                </Link>
            </motion.div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {regularPosts.map((post, i) => (
            <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 + 0.3 }}
            >
              <Link href={`/blog/${post.slug}`} className="group flex flex-col p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all h-full">
                <p className="text-xs font-semibold text-emerald-400 mb-3 uppercase tracking-wide">{post.category}</p>
                <h2 className="text-lg font-semibold text-white group-hover:text-emerald-400 transition mb-3 flex-grow">
                  {post.title}
                </h2>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/10 text-xs text-neutral-500">
                    <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{new Date(post.date).toLocaleDateString('ru-RU', { day: '2-digit', month: 'short'})}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{post.readTime}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-neutral-600 transition-transform group-hover:translate-x-1 group-hover:text-emerald-400" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
