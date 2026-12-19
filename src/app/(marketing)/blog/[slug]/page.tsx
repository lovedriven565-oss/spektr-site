import type { Metadata } from 'next'
import '@/platform-v2/styles/Article.css'
import '@/platform-v2/styles/Blog.css'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Calendar, Clock, User, Phone, ArrowRight, MapPin, Sparkles } from 'lucide-react'
import { responsiveSrcSet } from '@/lib/responsive'
import { blogPosts } from '@/content/blog'
import { serviceLandings } from '@/content/serviceLandings'
import { locations } from '@/content/locations'
import { contact, telegramBotUrl } from '@/platform-v2/data/home'
import { generateBreadcrumbSchema } from '@/lib/seo'
import LeadCTA from '@/platform-v2/components/LeadCTA'
import V2Footer from '@/platform-v2/components/V2Footer'
import Reveal from '@/platform-v2/components/Reveal'

interface Props {
  params: { slug: string }
}

const categoryToServices: Record<string, string[]> = {
  'Спецработы': ['uborka-parkingov', 'promyshlennyj-klining', 'mehanizirovannaya-uborka-polov'],
  'Уборка после ремонта': ['uborka-posle-stroitelstva', 'uborka-kvartir', 'myte-okon-i-vitrin'],
  'Химчистка': ['himchistka-mebeli', 'himchistka-kovrov', 'himchistka-divanov', 'himchistka-matrasov'],
  'Мойка окон': ['myte-okon-i-vitrin', 'moyka-magazinov'],
  'B2B': ['uborka-ofisov-na-kontrakte', 'uborka-skladov', 'promyshlennyj-klining'],
  'Ритейл': ['moyka-magazinov', 'myte-okon-i-vitrin', 'uborka-ofisov-na-kontrakte'],
  'Технологии': ['generalnaya-uborka', 'uborka-kvartir', 'himchistka-mebeli'],
  'Генеральная уборка': ['generalnaya-uborka', 'uborka-kvartir', 'himchistka-mebeli'],
  'Уборка квартир': ['uborka-kvartir', 'generalnaya-uborka', 'uborka-posle-stroitelstva'],
  'Регионы': ['uborka-kottedzhej', 'uborka-ofisov-na-kontrakte', 'generalnaya-uborka'],
  'Полезное': ['generalnaya-uborka', 'uborka-kvartir', 'himchistka-mebeli'],
}

const defaultServices = ['generalnaya-uborka', 'uborka-kvartir', 'himchistka-mebeli']

// Морфологически-устойчивые правила перелинковки: линкуем первое
// незащищённое вхождение каждой фразы на статью (анкоры ведут на услуги,
// прайс и сегменты). [а-яё] вместо \w — JS \w не покрывает кириллицу.
const LINK_RULES: { href: string; re: RegExp }[] = [
  { href: '/services/uborka-kvartir', re: /уборк[а-яё]*\s+квартир[а-яё]*/i },
  { href: '/services/uborka-kottedzhej', re: /уборк[а-яё]*\s+коттедж[а-яё]*/i },
  { href: '/services/uborka-posle-stroitelstva', re: /(?:уборк[а-яё]*\s+)?(?:посл[её]стро[а-яё]*|после\s+(?:ремонт|стро)[а-яё]*)/i },
  { href: '/services/generalnaya-uborka', re: /генеральн[а-яё]*\s+уборк[а-яё]*/i },
  { href: '/services/himchistka-mebeli', re: /химчистк[а-яё]*\s+мебел[а-яё]*/i },
  { href: '/services/himchistka-kovrov', re: /(?:химчистк|чистк)[а-яё]*\s+ковр[а-яё]*/i },
  { href: '/services/himchistka-divanov', re: /химчистк[а-яё]*\s+диван[а-яё]*/i },
  { href: '/services/himchistka-matrasov', re: /химчистк[а-яё]*\s+матрас[а-яё]*/i },
  { href: '/services/myte-okon-i-vitrin', re: /(?:мойк|мыть[её]?)[а-яё]*\s+(?:окон|витоин|балкон|остеклен)[а-яё]*/i },
  { href: '/services/moyka-magazinov', re: /мойк[а-яё]*\s+магазин[а-яё]*/i },
  { href: '/services/uborka-ofisov-na-kontrakte', re: /(?:уборк|клининг)[а-яё]*\s+офис[а-яё]*/i },
  { href: '/services/uborka-skladov', re: /уборк[а-яё]*\s+склад[а-яё]*/i },
  { href: '/services/mehanizirovannaya-uborka-polov', re: /(?:механизированн|поломоечн|мойк)[а-яё]*\s+пол[а-яё]*/i },
  { href: '/services/chistka-basseinov', re: /(?:чистк|мойк)[а-яё]*\s+бассейн[а-яё]*/i },
  { href: '/prices', re: /(?:цен[а-яё]*|стоимост[а-яё]*)\s+на\s+клининг|прайс[а-яё]*/i },
  { href: '/home', re: /клининг[а-яё]*\s+для\s+дома|уборк[а-яё]*\s+для\s+дома/i },
  { href: '/business', re: /клининг[а-яё]*\s+для\s+бизнес[а-яё]*|уборк[а-яё]*\s+для\s+бизнес[а-яё]*/i },
]

// Обходит HTML-токены: линкует только «голый» текст — пропускает содержимое
// существующих <a>, заголовков <h1>-<h4> и <script>/<style>. На каждое правило
// — максимум одна ссылка на статью; пересекающиеся совпадения отбрасываются.
function linkifyArticle(html: string): string {
  const used = new Set<number>()
  const tokens = html.split(/(<[^>]+>)/g)
  let inAnchor = false
  let protectedDepth = 0

  return tokens.map((token) => {
    if (!token.startsWith('<')) {
      if (inAnchor || protectedDepth > 0) return token
      const candidates: { s: number; e: number; href: string; idx: number }[] = []
      LINK_RULES.forEach((rule, idx) => {
        if (used.has(idx)) return
        const m = rule.re.exec(token)
        if (m) candidates.push({ s: m.index, e: m.index + m[0].length, href: rule.href, idx })
      })
      if (!candidates.length) return token
      candidates.sort((a, b) => a.s - b.s || b.e - a.e)
      const accepted: typeof candidates = []
      let lastEnd = -1
      for (const c of candidates) {
        if (c.s >= lastEnd) {
          accepted.push(c)
          lastEnd = c.e
          used.add(c.idx)
        }
      }
      let out = ''
      let pos = 0
      for (const c of accepted) {
        out += token.slice(pos, c.s) + `<a href="${c.href}" class="v2-link">${token.slice(c.s, c.e)}</a>`
        pos = c.e
      }
      return out + token.slice(pos)
    }

    const tag = /^<\/?\s*([a-zA-Z0-9]+)/.exec(token)?.[1]?.toLowerCase()
    const closing = token.startsWith('</')
    if (tag === 'a') {
      inAnchor = !closing
    } else if (tag && ['h1', 'h2', 'h3', 'h4', 'script', 'style'].includes(tag)) {
      protectedDepth = closing ? Math.max(0, protectedDepth - 1) : protectedDepth + 1
    }
    return token
  }).join('')
}

// Adds anchor ids to <h2> headings and returns a table-of-contents list.
function buildToc(html: string) {
  const toc: { id: string; text: string }[] = []
  const processed = html.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/g, (_m, attrs: string, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, '').trim()
    const id = `sec-${toc.length + 1}`
    toc.push({ id, text })
    return `<h2${attrs} id="${id}">${inner}</h2>`
  })
  return { processed, toc }
}

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug)
  if (!post) return {}
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: { canonical: `https://spectrclean.by/blog/${post.slug}` },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.updatedAt ?? post.date,
      images: [{ url: `https://spectrclean.by${post.imageUrl}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.metaTitle,
      description: post.metaDescription,
      images: [`https://spectrclean.by${post.imageUrl}`],
    },
  }
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function V2BlogPostPage({ params }: Props) {
  const post = blogPosts.find((p) => p.slug === params.slug)
  if (!post) notFound()

  const related = blogPosts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 3)
  const displayRelated =
    related.length > 0 ? related : blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3)

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `https://spectrclean.by/blog/${post.slug}#article`,
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    image: `https://spectrclean.by${post.imageUrl}`,
    dateModified: post.updatedAt ?? post.date,
    inLanguage: 'ru-BY',
    mainEntityOfPage: `https://spectrclean.by/blog/${post.slug}`,
    author: { '@type': 'Person', name: post.author },
    publisher: {
      '@type': 'Organization',
      name: 'Спектр Клининг',
      url: 'https://spectrclean.by',
      logo: { '@type': 'ImageObject', url: 'https://spectrclean.by/logo.png' },
      legalName: 'ИП Гущенков Иван Александрович',
      taxID: '193209523',
      foundingDate: '2019',
    },
  }

  const breadcrumbJsonLd = generateBreadcrumbSchema([
    { name: 'Главная', url: 'https://spectrclean.by' },
    { name: 'Блог', url: 'https://spectrclean.by/blog' },
    { name: post.title, url: `https://spectrclean.by/blog/${post.slug}` },
  ])

  const tel = `tel:${contact.phone.replace(/[^+\d]/g, '')}`

  // Для региональных статей показываем ссылки на города, упомянутые в тексте,
  // вместо единственного дефолтного /locations/minsk — усиливает гео-релевантность.
  const mentionedCities = locations.filter(
    (l) => l.slug !== 'minsk' && post.content.includes(l.name)
  )

  const { processed: articleHtml, toc } = buildToc(post.content)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* ── Article Hero ── */}
      <section className="v2-art-hero">
        <div className="v2-container">
          <nav className="v2-art-hero__breadcrumb" aria-label="Хлебные крошки">
            <Link href="/">Главная</Link>
            <span className="v2-art-hero__sep">›</span>
            <Link href="/blog">Блог</Link>
            <span className="v2-art-hero__sep">›</span>
            <span>{post.category}</span>
          </nav>

          <span className="v2-art-hero__cat">{post.category}</span>
          <h1 className="v2-art-hero__h1">{post.title}</h1>
          <p className="v2-art-hero__desc">{post.description}</p>

          <div className="v2-art-hero__meta">
            <span className="v2-art-hero__metaitem">
              <User size={14} />
              {post.author}
            </span>
            <span className="v2-art-hero__metaitem">
              <Calendar size={14} />
              {formatDate(post.date)}
            </span>
            <span className="v2-art-hero__metaitem">
              <Clock size={14} />
              {post.readTime} чтения
            </span>
            {post.updatedAt && (
              <span className="v2-art-hero__metaitem v2-art-hero__metaitem--updated">
                Обновлено: {formatDate(post.updatedAt)}
              </span>
            )}
          </div>
        </div>

        <div className="v2-container">
          <div className="v2-art-hero__cover">
            <img
              src={post.imageUrl}
              srcSet={responsiveSrcSet(post.imageUrl)}
              alt={post.title}
              {...({ fetchpriority: 'high' } as Record<string, string>)}
              sizes="(max-width: 1240px) 100vw, 1240px"
              className="v2-art-hero__coverimg v2-fill-img"
            />
          </div>
        </div>
      </section>

      {/* ── Article Layout ── */}
      <div className="v2-art-layout">
        <div className="v2-container">
          <div className="v2-art-layout__inner">

            {/* Main article */}
            <article className="v2-art-body">
              <div dangerouslySetInnerHTML={{ __html: linkifyArticle(articleHtml) }} />
            </article>

            {/* Sidebar */}
            <aside className="v2-art-sidebar">

              {toc.length >= 3 && (
                <nav className="v2-art-catcard v2-card v2-art-toc" aria-label="Содержание статьи">
                  <p className="v2-eyebrow" style={{ marginBottom: 14 }}>Содержание</p>
                  <ol className="v2-art-toc__list">
                    {toc.map((item) => (
                      <li key={item.id}>
                        <a href={`#${item.id}`} className="v2-art-toc__link">{item.text}</a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              <div className="v2-art-author v2-card">
                <div className="v2-art-author__photo">
                  <span className="v2-art-author__photoplh">
                    <User size={26} />
                  </span>
                </div>
                <div className="v2-art-author__info">
                  <p className="v2-eyebrow" style={{ marginBottom: 6 }}>Автор статьи</p>
                  <p className="v2-art-author__name">{post.author}</p>
                  <p className="v2-art-author__company">Спектр Клининг</p>
                </div>
                <hr className="v2-hairline" style={{ margin: '16px 0' }} />
                <div className="v2-art-author__about">
                  <p className="v2-art-author__legal">
                    <strong>ИП Гущенков Иван Александрович</strong>
                  </p>
                  <p className="v2-art-author__legal">УНП 193209523</p>
                  <p className="v2-art-author__legal">
                    Профессиональный клининг в Минске с 2019 года
                  </p>
                </div>
                <div className="v2-art-author__ctas">
                  <a href={tel} className="v2-art-author__ctabtn v2-art-author__ctabtn--solid">
                    <Phone size={14} />
                    Позвонить
                  </a>
                  <a
                    href={telegramBotUrl}
                    className="v2-art-author__ctabtn v2-art-author__ctabtn--ghost"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Telegram
                  </a>
                </div>
              </div>

              {/* Related services */}
              <div className="v2-art-catcard v2-card">
                <p className="v2-eyebrow" style={{ marginBottom: 14 }}><Sparkles size={13} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />Услуги по теме</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {serviceLandings
                    .filter((s) => (categoryToServices[post.category] || defaultServices).includes(s.slug))
                    .slice(0, 6)
                    .map((service) => (
                      <li key={service.slug} style={{ marginBottom: 10 }}>
                        <Link href={`/services/${service.slug}`} className="v2-link" style={{ display: 'inline-flex', alignItems: 'center' }}>
                          {service.title} <ArrowRight size={12} style={{ marginLeft: 4 }} />
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>

              {/* Category nav */}
              <div className="v2-art-catcard v2-card">
                <p className="v2-eyebrow" style={{ marginBottom: 14 }}>Категория</p>
                <p className="v2-art-catcard__name">{post.category}</p>
                <Link href="/blog" className="v2-art-catcard__all">
                  Все статьи <ArrowRight size={13} />
                </Link>
              </div>

              {mentionedCities.length > 0 && (
                <div className="v2-art-catcard v2-card">
                  <p className="v2-eyebrow" style={{ marginBottom: 14 }}><MapPin size={13} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />Города</p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {mentionedCities.map((l) => (
                      <li key={l.slug} style={{ marginBottom: 10 }}>
                        <Link href={`/locations/${l.slug}`} className="v2-link" style={{ display: 'inline-flex', alignItems: 'center' }}>
                          Клининг в {l.name} <ArrowRight size={12} style={{ marginLeft: 4 }} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* CTA card */}
              <div className="v2-art-ctacard">
                <p className="v2-eyebrow" style={{ marginBottom: 12 }}>Нужна уборка?</p>
                <p className="v2-art-ctacard__text">
                  Выезд специалиста и расчёт бесплатно — за 24 часа.
                </p>
                <a href="/quote" className="v2-art-ctacard__btn">
                  Рассчитать стоимость
                </a>
                <a href="/locations/minsk" className="v2-art-ctacard__link" style={{ display: 'inline-flex', alignItems: 'center', marginTop: 10, color: 'inherit' }}>
                  <MapPin size={13} style={{ marginRight: 6 }} />
                  Клининг в Минске
                </a>
              </div>

            </aside>
          </div>
        </div>
      </div>

      {/* ── Related articles ── */}
      {displayRelated.length > 0 && (
        <Reveal>
          <section className="v2-art-related v2-section">
            <div className="v2-container">
              <header className="v2-art-related__head">
                <p className="v2-eyebrow">Читайте также</p>
                <h2 className="v2-h2">Похожие статьи</h2>
              </header>
              <div className="v2-art-related__grid">
                {displayRelated.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/blog/${p.slug}`}
                    className="v2-art-related__card v2-card"
                  >
                    <div className="v2-art-related__media">
                      <img
                        src={p.imageUrl}
                        srcSet={responsiveSrcSet(p.imageUrl)}
                        alt={p.title}
                        loading="lazy"
                        decoding="async"
                        sizes="(max-width: 700px) 100vw, 400px"
                        className="v2-art-related__img v2-fill-img"
                      />
                    </div>
                    <div className="v2-art-related__body">
                      <span className="v2-art-related__cat">{p.category}</span>
                      <h3 className="v2-art-related__title">{p.title}</h3>
                      <span className="v2-art-related__read">
                        {p.readTime} <ArrowRight size={12} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </Reveal>
      )}

      <Reveal>
        <LeadCTA />
      </Reveal>
      <V2Footer />
    </>
  )
}
