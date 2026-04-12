import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { privateClient } from '@/content/site'
import Breadcrumbs from '@/components/Breadcrumbs'
import AnimateOnScroll from '@/components/AnimateOnScroll'

export const metadata: Metadata = {
  title: 'Клининг для дома в Минске — уборка квартир и домов | SPEKTR',
  description: 'Профессиональная уборка квартир и домов в Минске: генеральная уборка, послестроительная, химчистка мебели и ковров. Цены от 6 BYN/м². Звоните: +375 29 186-98-88.',
  alternates: { canonical: 'https://spektrclean.by/private' },
  openGraph: {
    title: 'Клининг для дома в Минске — SPEKTR',
    description: 'Профессиональная уборка квартир и домов в Минске. Генеральная, послестрой, химчистка.',
    type: 'website',
    locale: 'ru_BY',
  },
}

export default function PrivatePage() {
  return (
    <div className="bg-white">
      <Breadcrumbs items={[{ label: 'Для дома' }]} />

      <section className="relative py-16 md:py-24 text-white overflow-hidden bg-slate-900">
        <Image
          src="/images/covers/private-header.webp"
          alt="Клининг для дома в Минске"
          fill
          priority
          className="object-cover object-center opacity-40 mix-blend-overlay"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900/90" />
        <div className="container-custom relative z-10 text-center max-w-3xl mx-auto">
          <p className="text-indigo-300 text-sm font-medium uppercase tracking-widest mb-4">Для частных клиентов</p>
          <h1 className="text-3xl md:text-5xl font-bold mb-6 gradient-text">
            Клининг для дома в Минске
          </h1>
          <p className="text-lg text-slate-300 mb-8">
            Профессиональная уборка квартир и домов по стандартам коммерческого клининга. Работаем аккуратно, приходим вовремя, отчитываемся по чек-листу.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="btn btn-primary">Рассчитать стоимость</Link>
            <Link href="/services/himchistka-mebeli-i-kovrov" className="btn bg-white/10 text-white border border-white/20 hover:bg-white/20">
              Химчистка мебели
            </Link>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-16 md:py-20">
        <div className="container-custom">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center">Услуги для дома</h2>
          <p className="text-slate-500 text-center mb-10 max-w-2xl mx-auto">Выезжаем по Минску и Минской области. Бригада — 2–3 человека, профессиональная химия и оборудование.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {privateClient.services.map((svc, i) => (
              <AnimateOnScroll key={svc.name} delay={i * 0.1}>
                <div className="card flex flex-col h-full">
                  <h3 className="text-lg font-semibold mb-2 text-slate-900">{svc.name}</h3>
                  <p className="text-sm text-slate-600 mb-4">{svc.description}</p>
                  <ul className="space-y-2 mb-4 flex-grow">
                    {svc.includes.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="text-indigo-600 font-semibold mt-auto pt-3 border-t border-slate-100">{svc.price}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="container-custom max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center">Дополнительные услуги</h2>
          <p className="text-slate-500 text-center mb-8">Можно добавить к основной уборке или заказать отдельно</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {privateClient.extras.map((item) => (
              <div key={item.service} className="flex items-center justify-between p-4 rounded-xl bg-white border border-slate-200/60 shadow-sm">
                <span className="text-sm text-slate-700">{item.service}</span>
                <span className="text-sm font-semibold text-indigo-600 ml-4 flex-shrink-0">{item.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-16 md:py-20">
        <div className="container-custom max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Частые вопросы</h2>
          <div className="space-y-4">
            {[
              { q: 'За сколько нужно бронировать?', a: 'Рекомендуем за 1–2 дня. Для срочных заказов — звоните напрямую, постараемся найти окно.' },
              { q: 'Нужно ли быть дома во время уборки?', a: 'Не обязательно. Мы работаем аккуратно, несём материальную ответственность по договору.' },
              { q: 'Какую химию вы используете?', a: 'Профессиональную — безопасную для людей, детей и домашних животных. Состав средств по запросу.' },
              { q: 'Берётесь ли за квартиры после ремонта?', a: 'Да, это наша специализация. Послестроительная уборка — от 7 BYN/м². Включает мойку окон и удаление цемента.' },
              { q: 'Работаете ли с загородными домами?', a: 'Да, выезжаем в Минский район и пригороды. Стоимость — по согласованию с учётом расстояния.' },
            ].map((item, i) => (
              <div key={i} className="p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm">
                <p className="font-medium text-slate-900 mb-2">{item.q}</p>
                <p className="text-sm text-slate-600">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-14 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white">
        <div className="container-custom text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-white">Рассчитайте стоимость уборки</h2>
          <p className="text-white/80 mb-8">Укажите площадь и тип услуги — менеджер свяжется в течение 30 минут.</p>
          <Link href="/quote" className="btn bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg shadow-black/10">
            Рассчитать бесплатно <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
