'use client'

import '../styles/Blog.css'
import { useState, useMemo } from 'react'
import Link from 'next/link'
import { ArrowRight, Calendar, Clock } from 'lucide-react'
import type { BlogPost } from '@/content/blog'
import { responsiveSrcSet } from '@/lib/responsive'

interface Props {
  posts: BlogPost[]
  categories: string[]
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function BlogFilter({ posts, categories }: Props) {
  const [active, setActive] = useState('Все')

  const filtered = useMemo(
    () => (active === 'Все' ? posts : posts.filter((p) => p.category === active)),
    [posts, active],
  )

  return (
    <section className="v2-blog-content v2-section">
      <div className="v2-container">
        <div className="v2-blog-filter" role="tablist" aria-label="Фильтр по категориям">
          {categories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={active === cat}
              data-active={String(active === cat)}
              className="v2-blog-filter__btn"
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="v2-blog-grid">
          {filtered.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="v2-blog-card v2-card"
            >
              <div className="v2-blog-card__media">
                <img
                  src={post.imageUrl}
                  srcSet={responsiveSrcSet(post.imageUrl)}
                  alt={post.title}
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  className="v2-blog-card__img v2-fill-img"
                />
                <span className="v2-blog-card__cat">{post.category}</span>
              </div>
              <div className="v2-blog-card__body">
                <h2 className="v2-blog-card__title">{post.title}</h2>
                <p className="v2-blog-card__desc">{post.description}</p>
                <div className="v2-blog-card__footer">
                  <span className="v2-blog-card__metaitem">
                    <Calendar size={13} />
                    {formatDate(post.date)}
                  </span>
                  <span className="v2-blog-card__metaitem">
                    <Clock size={13} />
                    {post.readTime}
                  </span>
                  <span className="v2-blog-card__read">
                    Читать <ArrowRight size={13} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="v2-blog-empty">В этой категории пока нет статей.</p>
        )}
      </div>
    </section>
  )
}
