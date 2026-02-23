import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { blogPosts } from '@/content/blog';

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug);
  
  if (!post) {
    return {
      title: 'Статья не найдена',
    };
  }

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.date,
    author: {
      '@type': 'Organization',
      name: 'SPEKTR Cleaning',
    },
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <article className="py-16 md:py-24">
        <div className="container-custom max-w-3xl mx-auto">
          <header className="mb-10 text-center">
            <div className="flex items-center justify-center gap-4 text-sm text-slate-500 mb-6">
              <time dateTime={post.date}>{new Date(post.date).toLocaleDateString('ru-RU')}</time>
              <span>•</span>
              <span>{post.readingTime}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text text-left md:text-center leading-tight">
              {post.title}
            </h1>
          </header>
          
          <div 
            className="prose prose-lg prose-slate prose-headings:font-bold prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6 prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4 max-w-none prose-a:text-indigo-600 hover:prose-a:text-indigo-500 prose-ul:my-6 prose-li:my-2"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </article>
    </div>
  );
}
