import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Shield, CalendarRange, ClipboardCheck, Home, ShieldCheck, Server, Car, Building2, ShoppingBag } from 'lucide-react'
import { hero, homeBlocks, specializations, portfolio, clients } from '@/content/site'
import AnimateOnScroll from '@/components/AnimateOnScroll'
import BeforeAfterSlider from '@/components/BeforeAfterSlider'
import TestimonialsSection from '@/components/TestimonialsSection'
import FloatingOrbs from '@/components/FloatingOrbs'

export default function HomePage() {
  return (
    <>
      {/* Hero секция */}
      <section className="hero-gradient py-20 md:py-32 text-white relative overflow-hidden">
        <FloatingOrbs />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 gradient-text">{hero.title}</h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10">
              {hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={hero.cta1.path}
                className="btn btn-primary text-center px-8 py-3.5 text-base"
              >
                {hero.cta1.text}
              </Link>
              <Link
                href={hero.cta2.path}
                className="btn border border-white/20 text-white hover:bg-white/10 text-center px-8 py-3.5 text-base"
              >
                {hero.cta2.text}
              </Link>
            </div>

          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Bento Grid */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Large card — Contract */}
            <AnimateOnScroll>
            <div className="md:col-span-2 group card bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700/50 hover:border-indigo-500/50 hover:shadow-indigo-500/20">
              <div className="flex items-center mb-4">
                <div className="icon-box mr-4 group-hover:scale-110">
                  <ClipboardCheck className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white">{homeBlocks.contract.title}</h3>
              </div>
              <p className="text-slate-300 leading-relaxed">{homeBlocks.contract.description}</p>
              <div className="mt-5 flex gap-3">
                <span className="text-xs bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full">Контракт (SLA)</span>
                <span className="text-xs bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full">Разовые проекты</span>
                <span className="text-xs bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full">Контроль качества</span>
              </div>
            </div>
            </AnimateOnScroll>

            {/* Small card — Projects */}
            <AnimateOnScroll delay={0.1}>
            <div className="group card h-full">
              <div className="icon-box mb-4 group-hover:scale-110">
                <CalendarRange className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{homeBlocks.projects.title}</h3>
              <p className="text-sm text-slate-600">{homeBlocks.projects.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {homeBlocks.projects.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-full">{tag}</span>
                ))}
              </div>
            </div>
            </AnimateOnScroll>

            {/* Small card — Trust */}
            <AnimateOnScroll delay={0.15}>
            <div className="group card h-full">
              <div className="icon-box mb-4 group-hover:scale-110">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{homeBlocks.trust.title}</h3>
              <p className="text-sm text-slate-600">{homeBlocks.trust.description}</p>
            </div>
            </AnimateOnScroll>

            {/* Wide card — Private */}
            <AnimateOnScroll delay={0.2}>
            <div className="md:col-span-2 group card bg-gradient-to-r from-indigo-600 to-cyan-500 border-transparent hover:shadow-indigo-500/30">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                    <Home className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{homeBlocks.private.title}</h3>
                    <p className="text-sm text-white/70">{homeBlocks.private.description}</p>
                  </div>
                </div>
                <Link href={homeBlocks.private.path} className="hidden sm:flex items-center text-white font-medium text-sm hover:underline">
                  Подробнее <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
            </AnimateOnScroll>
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
                <p className="text-sm text-slate-300 mb-4">Контрактная уборка, генеральные, профхимия оптом. Документы, SLA, фото-отчёты.</p>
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
              <Link href="/shop" className="card group flex flex-col h-full bg-gradient-to-r from-indigo-600 to-cyan-500 border-transparent hover:shadow-indigo-500/30">
                <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <ShoppingBag className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Магазин средств</h3>
                <p className="text-sm text-white/80 mb-4">Профессиональная химия и инвентарь. Скоро откроется!</p>
                <span className="mt-auto inline-flex items-center text-sm text-white font-medium">
                  Узнать больше <ArrowRight className="w-4 h-4 ml-1" />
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
              <div className="group card">
                <div className="mb-4 flex items-center">
                  <div className="icon-box mr-4 group-hover:scale-110">
                    {spec.id === 'food' && <ShieldCheck className="w-6 h-6 text-white" />}
                    {spec.id === 'server' && <Server className="w-6 h-6 text-white" />}
                    {spec.id === 'industrial' && <Car className="w-6 h-6 text-white" />}
                  </div>
                  <h3 className="text-xl font-semibold">{spec.title}</h3>
                </div>
                <p className="text-slate-600">
                  {spec.description}
                </p>
              </div>
              </AnimateOnScroll>
            ))}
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

      {/* Отзывы клиентов */}
      <TestimonialsSection />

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
