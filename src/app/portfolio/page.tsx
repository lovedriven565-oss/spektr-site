import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { portfolio, testimonials, siteConfig } from '@/content/site'
import Breadcrumbs from '@/components/Breadcrumbs'
import AnimateOnScroll from '@/components/AnimateOnScroll'

export const metadata: Metadata = {
  title: 'Портфолио — примеры работ клининговой компании Спектр',
  description: 'Реальные примеры работ Спектр в Минске: офисы, ТЦ, склады, паркинги, послестрой. Фото до и после уборки. 350+ объектов, 150 000 м² в обслуживании.',
  alternates: { canonical: 'https://spectrclean.by/portfolio' },
  openGraph: {
    title: 'Портфолио Спектр — примеры клининга в Минске',
    description: 'Фото работ: офисы, торговые центры, склады, квартиры. Результаты говорят сами за себя.',
    type: 'website',
    locale: 'ru_BY',
  },
}

export default function PortfolioPage() {
  return (
    <div className="bg-white">
      <Breadcrumbs items={[{ label: 'Примеры работ' }]} />

      <section className="hero-gradient py-16 md:py-24">
        <div className="container-custom text-center max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold mb-6 gradient-text">
            Примеры наших работ
          </h1>
          <p className="text-lg text-slate-300 mb-8">
            Фотографии реальных объектов до и после уборки. Офисы, торговые центры, склады, паркинги, квартиры.
          </p>
          <div className="inline-flex flex-wrap gap-4 justify-center text-sm text-white/70">
            <span>✓ {siteConfig.stats.area} м² в обслуживании</span>
            <span>✓ {siteConfig.stats.clients}+ клиентов</span>
            <span>✓ {siteConfig.stats.experience} лет опыта</span>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-16 md:py-20">
        <div className="container-custom">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center">До и после</h2>
          <p className="text-slate-500 text-center mb-10">Реальные объекты, реальный результат</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {portfolio.map((item, i) => (
              <AnimateOnScroll key={i} delay={i * 0.1}>
                <div className="rounded-2xl border border-slate-200/60 overflow-hidden shadow-sm bg-white hover:shadow-lg hover:shadow-indigo-500/10 transition-all">
                  <div className="grid grid-cols-2 divide-x divide-slate-200">
                    <div className="relative aspect-[4/3]">
                      <span className="absolute top-2 left-2 z-10 text-xs font-semibold bg-slate-900/70 text-white px-2 py-0.5 rounded">До</span>
                      <Image
                        src={item.before}
                        alt={`${item.title} — до уборки`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 50vw, 25vw"
                        loading="lazy"
                      />
                    </div>
                    <div className="relative aspect-[4/3]">
                      <span className="absolute top-2 left-2 z-10 text-xs font-semibold bg-indigo-600/80 text-white px-2 py-0.5 rounded">После</span>
                      <Image
                        src={item.after}
                        alt={`${item.title} — после уборки`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 50vw, 25vw"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="font-semibold text-slate-900">{item.title}</p>
                    {item.description && <p className="text-sm text-slate-500 mt-1">{item.description}</p>}
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="container-custom">
          <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center">Отзывы клиентов</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.slice(0, 6).map((t, i) => (
              <AnimateOnScroll key={i} delay={i * 0.05}>
                <div className="card flex flex-col h-full">
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <span key={s} className="text-amber-400 text-sm">★</span>
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 mb-4 flex-grow">&ldquo;{t.text}&rdquo;</p>
                  <div className="border-t border-slate-100 pt-3 mt-auto">
                    <p className="font-semibold text-slate-900 text-sm">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-14 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white">
        <div className="container-custom text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-white">Ваш объект — следующий?</h2>
          <p className="text-white/80 mb-8">Запросите бесплатный аудит — покажем, что можем сделать именно для вас.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="btn bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg shadow-black/10">
              Запросить аудит <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            <Link href="/services" className="btn bg-white/10 text-white border border-white/20 hover:bg-white/20">
              Все услуги
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
