'use client'

import { useState } from 'react'
import { testimonials } from '@/content/site'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

// Schema.org JSON-LD for reviews
function ReviewsSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Спектр Клининг',
    image: 'https://spektrclean.by/og-image.png',
    '@id': 'https://spektrclean.by',
    url: 'https://spektrclean.by',
    telephone: '+375291869888',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Минск',
      addressCountry: 'BY',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.0',
      reviewCount: testimonials.length.toString(),
      bestRating: '5',
      worstRating: '1',
    },
    review: testimonials.map((t) => ({
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: t.name,
      },
      reviewRating: {
        '@type': 'Rating',
        ratingValue: t.rating.toString(),
        bestRating: '5',
      },
      reviewBody: t.text,
      publisher: {
        '@type': 'Organization',
        name: 'Спектр Клининг',
      },
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i <= Math.floor(rating)
              ? 'text-amber-400 fill-amber-400'
              : i - 0.5 <= rating
              ? 'text-amber-400 fill-amber-400/50'
              : 'text-slate-200'
          }`}
        />
      ))}
    </div>
  )
}

function Initials({ name }: { name: string }) {
  const parts = name.split(' ')
  const initials = parts.map(p => p[0]).join('').slice(0, 2)
  return (
    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-600 to-cyan-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
      {initials}
    </div>
  )
}

export default function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const visibleCount = 3

  const next = () => setActive((prev) => (prev + 1) % testimonials.length)
  const prev = () => setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  const getVisible = () => {
    const items = []
    for (let i = 0; i < visibleCount; i++) {
      items.push(testimonials[(active + i) % testimonials.length])
    }
    return items
  }

  return (
    <section className="py-16 md:py-20 bg-white">
      <ReviewsSchema />
      <div className="container-custom">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Отзывы клиентов</h2>
        <p className="text-slate-500 text-center mb-12 max-w-2xl mx-auto">
          Что говорят о нас компании, с которыми мы работаем
        </p>

        {/* Desktop: 3 cards */}
        <div className="hidden md:grid grid-cols-3 gap-6" aria-live="polite" aria-roledescription="carousel" role="region" aria-label="Отзывы клиентов">
          {getVisible().map((t, i) => (
            <div
              key={`${t.name}-${active}-${i}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`Отзыв ${active + i + 1} из ${testimonials.length}: ${t.name}`}
              className="relative bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-6 transition-all duration-500 hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1 hover:border-indigo-300/50"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-indigo-100" />
              <div className="flex items-center gap-3 mb-4">
                <Initials name={t.name} />
                <div>
                  <p className="font-semibold text-sm text-slate-800">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
              <StarRating rating={t.rating} />
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">{t.text}</p>
            </div>
          ))}
        </div>

        {/* Mobile: single card with swipe */}
        <div className="md:hidden" aria-live="polite" aria-roledescription="carousel" role="region" aria-label="Отзывы клиентов">
          <div role="group" aria-roledescription="slide" aria-label={`Отзыв ${active + 1} из ${testimonials.length}: ${testimonials[active].name}`} className="relative bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-6">
            <Quote className="absolute top-4 right-4 w-8 h-8 text-indigo-100" />
            <div className="flex items-center gap-3 mb-4">
              <Initials name={testimonials[active].name} />
              <div>
                <p className="font-semibold text-sm text-slate-800">{testimonials[active].name}</p>
                <p className="text-xs text-slate-500">{testimonials[active].role}</p>
              </div>
            </div>
            <StarRating rating={testimonials[active].rating} />
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">{testimonials[active].text}</p>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-indigo-50 hover:border-indigo-300 transition"
            aria-label="Предыдущий отзыв"
          >
            <ChevronLeft className="w-5 h-5 text-slate-600" />
          </button>
          <div className="flex gap-1.5">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === active ? 'bg-indigo-600 w-6' : 'bg-slate-300 hover:bg-slate-400'
                }`}
                aria-label={`Отзыв ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-indigo-50 hover:border-indigo-300 transition"
            aria-label="Следующий отзыв"
          >
            <ChevronRight className="w-5 h-5 text-slate-600" />
          </button>
        </div>
      </div>
    </section>
  )
}
