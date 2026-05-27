import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Shield, CalendarRange, ClipboardCheck, Home, ShieldCheck, Server, Car, Building2, MessageCircle, CheckCircle, MapPin } from 'lucide-react'
import { hero, homeBlocks, specializations, portfolio, clients, siteConfig, trustBadges } from '@/content/site'
import AnimateOnScroll from '@/components/AnimateOnScroll'
import BeforeAfterSlider from '@/components/BeforeAfterSlider'
import TestimonialsSection from '@/components/TestimonialsSection'
import FloatingOrbs from '@/components/FloatingOrbs'
import CostCalculator from '@/components/CostCalculator'
import TrustSignals from '@/components/TrustSignals'
import SpotlightCard from '@/components/SpotlightCard'
import Magnetic from '@/components/Magnetic'

import { generateLocalBusinessSchema } from '@/lib/seo'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: { canonical: 'https://spectrclean.by' },
}

export default function HomePage() {
  const jsonLd = generateLocalBusinessSchema()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero секция — Premium Clean Light асимметричный layout */}
      <section className="relative py-16 md:py-24 lg:py-32 overflow-hidden bg-cream">
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Левая колонка — текст */}
            <div className="max-w-xl">
              <AnimateOnScroll>
                <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-full px-4 py-1.5 mb-6 text-xs text-emerald-700 tracking-widest uppercase font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Контрактная уборка / Разовые проекты
                </div>
              </AnimateOnScroll>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight leading-[1.1]">
                Чистота, которая работает на ваш бизнес
              </h1>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Убираем офисы, магазины и производства в Минске и Минской области. Фиксируем цену в договоре — никаких сюрпризов. Присылаем фото результата.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Magnetic>
                  <Link
                    href={hero.cta1.path}
                    className="btn btn-primary text-center px-8 py-4 text-lg shadow-xl shadow-emerald-600/20"
                  >
                    Получить расчёт <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Magnetic>
                <Magnetic>
                  <Link
                    href="/services"
                    className="btn border border-slate-300 text-navy-900 hover:bg-slate-50 text-center px-8 py-4 text-lg"
                  >
                    Все услуги
                  </Link>
                </Magnetic>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-6 pt-8 border-t border-slate-200">
                {[
                  { value: siteConfig.stats.area, label: 'убрано более' },
                  { value: siteConfig.stats.experience + ' лет', label: 'на рынке' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl md:text-3xl font-bold text-navy-900 mb-1">{stat.value}</p>
                    <p className="text-xs text-slate-500 uppercase tracking-widest">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Правая колонка — медиа с overflow */}
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-navy-900/10 lg:-mr-12 xl:-mr-24">
                <Image
                  src="/images/covers/hero-main.webp"
                  alt="Профессиональный клининг в Минске — Спектр Клининг"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/30 to-transparent" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl shadow-navy-900/10 p-5 border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy-900">Договор с гарантией</p>
                    <p className="text-xs text-slate-500">Материальная ответственность</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Bento Grid with Spotlight */}
      <section className="py-24 bg-slate-50/50 noise">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Large card — Contract */}
            <AnimateOnScroll className="md:col-span-2">
              <SpotlightCard className="h-full bg-slate-900 border-slate-800 p-8 group">
                <div className="flex items-center mb-6">
                  <div className="icon-box-lg mr-6 group-hover:scale-110">
                    <ClipboardCheck className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-white">{homeBlocks.contract.title}</h3>
                </div>
                <p className="text-slate-200 text-lg leading-relaxed mb-8">{homeBlocks.contract.description}</p>
                <div className="flex flex-wrap gap-3">
                  {['Гарантия чистоты по договору', 'Пост-оплата', 'Фото-отчеты', 'Персональный менеджер'].map((tag) => (
                    <span key={tag} className="text-sm bg-indigo-500/20 text-white px-4 py-1.5 rounded-full border border-indigo-400/30">{tag}</span>
                  ))}
                </div>
              </SpotlightCard>
            </AnimateOnScroll>

            {/* Small card — Projects */}
            <AnimateOnScroll delay={0.1}>
              <SpotlightCard className="h-full bg-white/80 backdrop-blur-sm border border-slate-200/60 p-8 group">
                <div className="icon-box mb-6 group-hover:scale-110">
                  <CalendarRange className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{homeBlocks.projects.title}</h3>
                <p className="text-slate-700 mb-6">{homeBlocks.projects.description}</p>
                <div className="flex flex-wrap gap-2">
                  {homeBlocks.projects.tags.map((tag) => (
                    <span key={tag} className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-medium">{tag}</span>
                  ))}
                </div>
              </SpotlightCard>
            </AnimateOnScroll>

            {/* Small card — Trust */}
            <AnimateOnScroll delay={0.15}>
              <SpotlightCard className="h-full bg-white/80 backdrop-blur-sm border border-slate-200/60 p-8 group">
                <div className="flex items-center mb-6">
                  <div className="icon-box mr-4 group-hover:scale-110">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold">{homeBlocks.trust.title}</h3>
                </div>
                <ul className="space-y-4">
                  {trustBadges.map((badge, i) => (
                    <li key={i} className="flex items-start text-sm text-slate-700">
                      <CheckCircle className="w-5 h-5 text-indigo-500 mr-3 flex-shrink-0" />
                      <span>{badge.text}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </AnimateOnScroll>

            {/* Wide card — Private */}
            <AnimateOnScroll delay={0.2} className="md:col-span-2">
              <SpotlightCard className="h-full bg-gradient-to-r from-indigo-600 to-indigo-800 border-transparent p-8 group overflow-hidden relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
                  <div className="flex items-center">
                    <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mr-6 group-hover:scale-110 transition-transform duration-300">
                      <Home className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">{homeBlocks.private.title}</h3>
                      <p className="text-white/80 text-lg max-w-md">{homeBlocks.private.description}</p>
                    </div>
                  </div>
                  <Link href={homeBlocks.private.path} className="btn bg-white text-indigo-600 hover:bg-slate-50 px-8 py-3 font-bold group">
                    Узнать больше <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </SpotlightCard>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* GEO / Locations Section for AI & SEO */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="container-custom">
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 text-slate-500">
            <span className="flex items-center gap-2 text-sm font-medium"><MapPin className="w-4 h-4 text-indigo-500" /> Обслуживаем все районы:</span>
            {['Центральный', 'Советский', 'Первомайский', 'Партизанский', 'Заводской', 'Ленинский', 'Октябрьский', 'Московский', 'Фрунзенский'].map(area => (
              <span key={area} className="text-sm hover:text-indigo-600 transition cursor-default">{area}</span>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* B2B / B2C навигационный блок */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Чем мы можем помочь?</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Выберите ваш профиль — мы покажем решения, которые подходят именно вам</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <AnimateOnScroll>
              <Link href="/b2b" className="card group bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700/50 hover:border-indigo-500/50 hover:shadow-indigo-500/20 flex flex-col h-full">
                <div className="icon-box mb-4 group-hover:scale-110">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Для бизнеса</h3>
                <p className="text-sm text-slate-300 mb-4">Контрактная уборка, генеральные, профхимия оптом. Документы, договор, фото-отчёты.</p>
                <span className="mt-auto inline-flex items-center text-sm text-indigo-400 font-medium group-hover:text-indigo-300">
                  Подробнее <ArrowRight className="w-4 h-4 ml-1" />
                </span>
              </Link>
            </AnimateOnScroll>

            <AnimateOnScroll delay={0.1}>
              <Link href="/private" className="card group flex flex-col h-full hover:border-indigo-200">
                <div className="icon-box mb-4 group-hover:scale-110">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Для дома</h3>
                <p className="text-sm text-slate-600 mb-4">Генеральная уборка квартир, мойка окон, химчистка мебели и ковров.</p>
                <span className="mt-auto inline-flex items-center text-sm text-indigo-600 font-medium group-hover:text-indigo-800">
                  Подробнее <ArrowRight className="w-4 h-4 ml-1" />
                </span>
              </Link>
            </AnimateOnScroll>

            <AnimateOnScroll delay={0.2}>
              <Link href="/quote" className="card group flex flex-col h-full bg-gradient-to-r from-indigo-600 to-cyan-500 border-transparent hover:shadow-indigo-500/30">
                <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Получить расчёт</h3>
                <p className="text-sm text-white/80 mb-4">Пришлём примерный расчет за 15 минут. Без долгих звонков.</p>
                <ul className="space-y-1 mb-4">
                  {['Прозрачная цена до старта', 'Официальный договор', 'Сдача по чек-листу'].map(f => (
                    <li key={f} className="flex items-center gap-1.5 text-xs text-white/90">
                      <CheckCircle className="w-3.5 h-3.5 flex-shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center text-sm text-white font-semibold group-hover:underline">
                  {hero.cta1.text} <ArrowRight className="w-4 h-4 ml-1" />
                </span>
              </Link>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Блок "Специализации" */}
      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Отраслевые решения</h2>
          <p className="text-slate-500 text-center mb-12 max-w-2xl mx-auto">Специализированный клининг для объектов с особыми требованиями</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {specializations.map((spec, index) => (
              <AnimateOnScroll key={spec.id} delay={index * 0.1}>
              <div className="group card flex flex-col h-full">
                <div className="mb-4 flex items-center">
                  <div className="icon-box mr-4 group-hover:scale-110">
                    {spec.id === 'food' && <ShieldCheck className="w-6 h-6 text-white" />}
                    {spec.id === 'server' && <Server className="w-6 h-6 text-white" />}
                    {spec.id === 'industrial' && <Car className="w-6 h-6 text-white" />}
                  </div>
                  <h3 className="text-xl font-semibold">{spec.title}</h3>
                </div>
                <p className="text-slate-600 flex-grow">
                  {spec.description}
                </p>
                <Link href="/specialization" className="mt-5 inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-800 transition">
                  Подробнее <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Link>
              </div>
              </AnimateOnScroll>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/specialization" className="btn btn-outline">
              Все отраслевые решения <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Блок "С кем работаем" */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">С кем работаем</h2>
          <p className="text-slate-500 text-center mb-12 max-w-2xl mx-auto">Нам доверяют ведущие белорусские компании</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {clients.map((client, i) => (
              <AnimateOnScroll key={client.name} delay={i * 0.05}>
                <div className="flex items-center justify-center p-6 h-24 rounded-2xl border border-slate-200/60 bg-slate-50/50 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/5 transition-all duration-300 group">
                  <Image
                    src={client.logo}
                    alt={client.name}
                    width={120}
                    height={40}
                    className="max-h-10 w-auto opacity-70 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0"
                  />
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <TrustSignals />

      <div className="section-divider" />

      {/* Отзывы клиентов */}
      <TestimonialsSection />

      <div className="section-divider" />

      {/* Калькулятор стоимости */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Рассчитайте стоимость уборки</h2>
            <p className="text-slate-500 max-w-xl mx-auto">Быстрый примерный расчёт — выберите услугу и укажите площадь</p>
          </div>
          <div className="max-w-xl mx-auto">
            <CostCalculator />
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Блок "Примеры работ" */}
      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Примеры работ</h2>
          <p className="text-slate-500 text-center mb-12 max-w-2xl mx-auto">Перетяните ползунок, чтобы увидеть разницу «до» и «после»</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {portfolio.slice(0, 3).map((item) => (
              <AnimateOnScroll key={item.id}>
                <BeforeAfterSlider
                  before={item.before}
                  after={item.after}
                  title={item.title}
                  description={item.description}
                />
              </AnimateOnScroll>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/portfolio" className="btn btn-outline">
              Все примеры работ <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </>
  )
}
