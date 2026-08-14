import '../styles/Testimonials.css'
import { Star, Quote } from 'lucide-react';
import { testimonials as siteTestimonials } from '../data/home';

interface Testimonial {
  name: string;
  role: string;
  text: string;
  rating: number;
  date?: string;
}

interface TestimonialsProps {
  testimonials?: Testimonial[];
}

export default function Testimonials({ testimonials = siteTestimonials }: TestimonialsProps) {
  return (
    <section className="v2-reviews v2-section">
      <div className="v2-container">
        <header className="v2-reviews__head">
          <p className="v2-eyebrow">Отзывы</p>
          <h2 className="v2-h2">Что говорят наши клиенты</h2>
        </header>

        <div className="v2-reviews__grid">
          {testimonials.map((t) => (
            <figure key={t.name + t.role + (t.date ?? '')} className="v2-reviews__card v2-card">
              <Quote className="v2-reviews__mark" size={26} />
              <div className="v2-reviews__stars" aria-label={`Оценка ${t.rating} из 5`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={15} strokeWidth={0} fill="currentColor" />
                ))}
              </div>
              <blockquote className="v2-reviews__text">{t.text}</blockquote>
              <figcaption className="v2-reviews__author">
                <span className="v2-reviews__name">{t.name}</span>
                <span className="v2-reviews__role">{t.role}</span>
                {t.date && (
                  <time className="v2-reviews__date" dateTime={t.date}>
                    {new Date(t.date).toLocaleDateString('ru-BY', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </time>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
