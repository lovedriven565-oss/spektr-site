
'use client'

import { Star, MessageSquare } from 'lucide-react'
import { getReviewsForPage, Review } from '@/content/reviews'

interface ReviewsSectionProps {
  locationSlug: string
  serviceSlug: string
  locationName: string // e.g., "Гомеле"
}

export default function ReviewsSection({ locationSlug, serviceSlug, locationName }: ReviewsSectionProps) {
  const reviews = getReviewsForPage(locationSlug, serviceSlug)

  if (reviews.length === 0) {
    return null // Не рендерим блок, если нет отзывов
  }

  const totalRating = reviews.reduce((acc, review) => acc + review.ratingValue, 0)
  const averageRating = (totalRating / reviews.length).toFixed(1)
  const reviewCount = reviews.length

  const aggregateRatingJsonLd = {
    '@context': 'https://schema.org/',
    '@type': 'AggregateRating',
    itemReviewed: {
      '@type': 'Service',
      name: serviceSlug.replace(/-/g, ' '),
    },
    ratingValue: averageRating,
    reviewCount: reviewCount,
  }

  return (
    <section className="py-16 md:py-20 bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(aggregateRatingJsonLd) }}
        />
      <div className="container-custom">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Отзывы наших клиентов в {locationName}</h2>
            <div className="flex items-center justify-center gap-2 text-slate-500">
              <Star className="w-5 h-5 text-amber-400 fill-current" />
              <span className="font-semibold">{averageRating}</span>
              <span>/</span>
              <span>5 на основе {reviewCount} {reviewCount > 1 ? 'отзывов' : 'отзыва'}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {reviews.map((review) => (
              <div key={review.id} className="card flex flex-col justify-between">
                <div>
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center text-white font-bold text-xl mr-4">
                      {review.author.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">{review.author}</p>
                      <p className="text-sm text-slate-500">{review.location}</p>
                    </div>
                  </div>
                  <p className="text-slate-600 italic">«{review.reviewBody}»</p>
                </div>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                    <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-5 h-5 ${i < review.ratingValue ? 'text-amber-400 fill-current' : 'text-slate-300'}`} />
                        ))}
                    </div>
                    <p className='text-xs text-slate-400'>{review.datePublished}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
