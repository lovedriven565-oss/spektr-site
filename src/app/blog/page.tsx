import { Metadata } from 'next';
import Link from 'next/link';
import { blogPosts } from '@/content/blog';

export const metadata: Metadata = {
  title: 'Блог о профессиональном клининге | SPEKTR',
  description: 'Грязный офис снижает лояльность? Читайте кейсы и инструкции профи клининга SPEKTR. Подпишитесь на рассылку и повысьте стандарты чистоты!',
  alternates: { canonical: '/blog' },
};

export default function BlogIndexPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Блог о клининге SPEKTR',
    url: 'https://spektrclean.by/blog',
    description: metadata.description,
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* Hero Section */}
      <section className="hero-gradient py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Практика чистоты</h1>
            <p className="text-lg text-slate-300">
              Разбираем сложные задачи, делимся технологиями и регламентами из опыта контрактного обслуживания.
            </p>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Posts List */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {blogPosts.map((post) => (
              <article key={post.slug} className="group card bg-slate-50 border-slate-200 hover:border-indigo-300 hover:shadow-lg transition-all flex flex-col h-full">
                <div className="flex-1 p-6">
                  <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                    <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('ru-RU')}</time>
                    <span>•</span>
                    <span>{post.readingTime}</span>
                  </div>
                  <h2 className="text-2xl font-bold mb-3 text-slate-900 group-hover:text-indigo-600 transition-colors">
                    <Link href={`/blog/${post.slug}`} className="focus:outline-none">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="text-slate-600 line-clamp-3 mb-6">
                    {post.metaDescription}
                  </p>
                </div>
                <div className="p-6 pt-0 mt-auto">
                  <Link 
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
                  >
                    Читать статью
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
