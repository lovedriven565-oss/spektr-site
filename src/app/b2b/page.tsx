import Image from 'next/image'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle, FileText, Shield, Clock, BarChart } from 'lucide-react'
import { services, specializations, clients, testimonials } from '@/content/site'
import Breadcrumbs from '@/components/Breadcrumbs'
import AnimateOnScroll from '@/components/AnimateOnScroll'
import CostCalculator from '@/components/CostCalculator'

export const metadata: Metadata = {
  title: 'Клининг для бизнеса в Минске — уборка по договору с гарантией | Спектр',
  description: 'Контрактный клининг для офисов, ТЦ, складов и производств Беларуси. Договор, фото-отчёты, чек-листы, материальная ответственность. Аудит объекта за 24 ч.',
  alternates: { canonical: 'https://spectrclean.by/b2b' },
  openGraph: {
    title: 'Клининг для бизнеса в Минске — Спектр',
    description: 'Контрактный клининг по договору для коммерческой недвижимости Беларуси.',
    type: 'website',
    locale: 'ru_BY',
  },
}

const b2bBenefits = [
  { icon: Shield, title: 'Договор с гарантией', text: 'Зоны ответственности, чёткие сроки, реакция на замечания и материальная ответственность — всё в договоре.' },
  { icon: FileText, title: 'Полная документация', text: 'Закрывающие документы, акты, технологические карты, паспорта безопасности химии.' },
  { icon: Clock, title: 'Аудит за 24 часа', text: 'Менеджер выезжает на объект в течение суток, фиксирует зоны и готовит расчёт.' },
  { icon: BarChart, title: 'Цифровой контроль', text: 'CRM, цифровые чек-листы и фото-отчётность в реальном времени по каждому объекту.' },
  { icon: CheckCircle, title: 'Один контрагент', text: 'Химия, оборудование, персонал и управление — единая зона ответственности SPEKTR.' },
  { icon: ArrowRight, title: 'Работа в ваш график', text: 'Ночные смены, выходные, технологические окна — без помех для работы объекта.' },
]

const objectTypes = [
  { name: 'Офисы и бизнес-центры', href: '/services/uborka-ofisov-na-kontrakte' },
  { name: 'Торговые центры и магазины', href: '/services/moyka-magazinov' },
  { name: 'Склады и логистика', href: '/services/uborka-skladov' },
  { name: 'Паркинги', href: '/services/uborka-parkingov' },
  { name: 'Производственные цеха', href: '/services/promyshlennyj-klining' },
  { name: 'Пищевые производства', href: '/services/klining-pischevogo-proizvodstva' },
  { name: 'Высотные объекты и фасады', href: '/services/vysotnyj-klining' },
  { name: 'Бассейны и спорт. объекты', href: '/services/chistka-basseinov' },
]

export default function B2BPage() {
  return (
    <div className="bg-white">
      <Breadcrumbs items={[{ label: 'Для бизнеса' }]} />

      <section className="relative py-16 md:py-24 text-white overflow-hidden bg-slate-900">
        <Image
          src="/images/covers/b2b-header.webp"
          alt="Клининг для бизнеса в Минске"
          fill
          priority
          className="object-cover object-center opacity-40 mix-blend-overlay"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900/90" />
        <div className="container-custom relative z-10 text-center max-w-3xl mx-auto">
          <p className="text-indigo-300 text-sm font-medium uppercase tracking-widest mb-4">Для бизнеса / B2B</p>
          <h1 className="text-3xl md:text-5xl font-bold mb-6 gradient-text">
            Клининг для бизнеса в Минске по договору
          </h1>
          <p className="text-lg text-slate-300 mb-8">
            Контрактное обслуживание коммерческой недвижимости: офисы, ТЦ, склады, производства. Управляемый процесс, прозрачная отчётность, договор с материальной ответственностью.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="btn btn-primary">Запросить аудит объекта</Link>
            <Link href="/documents" className="btn bg-white/10 text-white border border-white/20 hover:bg-white/20">
              <FileText className="w-4 h-4 mr-2" />Документы для закупки
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 justify-center text-sm text-white/70">
            <span>✓ 150 000+ м² в обслуживании</span>
            <span>✓ 7+ лет опыта</span>
            <span>✓ 350+ клиентов в Беларуси</span>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-16 md:py-20">
        <div className="container-custom">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center">Типы объектов</h2>
          <p className="text-slate-500 text-center mb-10 max-w-xl mx-auto">Специализированный подход для каждого типа коммерческой недвижимости</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {objectTypes.map((obj, i) => (
              <AnimateOnScroll key={obj.name} delay={i * 0.05}>
                <Link href={obj.href} className="group block p-5 rounded-2xl border border-slate-200/60 bg-white hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/10 transition-all">
                  <p className="font-medium text-slate-800 group-hover:text-indigo-600 transition text-sm">{obj.name}</p>
                  <span className="inline-flex items-center text-xs text-indigo-500 mt-2 font-medium">
                    Подробнее <ArrowRight className="w-3 h-3 ml-1" />
                  </span>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Калькулятор для B2B */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold mb-3">Расчёт стоимости контрактного клининга</h2>
              <p className="text-slate-500">Укажите площадь объекта и параметры — получите ориентировочную цену по договору</p>
            </div>
            <CostCalculator defaultServiceId="contract" defaultObjectTypeId="office" />
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="container-custom">
          <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center">Что получает бизнес</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {b2bBenefits.map((item, i) => (
              <AnimateOnScroll key={item.title} delay={i * 0.05}>
                <div className="card flex items-start gap-4">
                  <div className="icon-box flex-shrink-0">
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 mb-1">{item.title}</p>
                    <p className="text-sm text-slate-600">{item.text}</p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-16 md:py-20">
        <div className="container-custom max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center">Как строится сотрудничество</h2>
          <div className="space-y-4">
            {[
              { n: '01', t: 'Заявка и созвон', d: 'Уточняем площадь, тип объекта, режим доступа и требования. Менеджер объекта — ваш единый контакт.' },
              { n: '02', t: 'Аудит объекта (24 ч)', d: 'Осматриваем покрытия, загрязнения, зоны риска. Фиксируем требования и ограничения.' },
              { n: '03', t: 'Технологическая карта', d: 'Описываем каждую зону: метод, химия, периодичность, критерии приёмки. Прозрачно и детально.' },
              { n: '04', t: 'Договор и старт', d: 'Подписываем договор с гарантией, материальной ответственностью и закрывающими документами.' },
              { n: '05', t: 'Контроль качества', d: 'Чек-листы и фото-отчёты после каждого выезда. Реакция на замечания по договору.' },
            ].map((step) => (
              <div key={step.n} className="flex gap-5 p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm">
                <span className="text-3xl font-bold text-indigo-100 flex-shrink-0 w-12 text-center">{step.n}</span>
                <div>
                  <p className="font-semibold text-slate-900 mb-1">{step.t}</p>
                  <p className="text-sm text-slate-600">{step.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/how" className="btn btn-outline">Подробнее о процессе работы <ArrowRight className="ml-2 w-4 h-4" /></Link>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="container-custom">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center">Нам доверяют</h2>
          <p className="text-slate-500 text-center mb-10">Ведущие белорусские компании выбирают SPEKTR</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {clients.map((client, i) => (
              <AnimateOnScroll key={client.name} delay={i * 0.05}>
                <div className="flex items-center justify-center p-6 h-20 rounded-2xl border border-slate-200/60 bg-white hover:border-indigo-200 hover:shadow-lg transition-all group">
                  <Image src={client.logo} alt={client.name} width={100} height={36} className="max-h-9 w-auto opacity-60 group-hover:opacity-100 grayscale group-hover:grayscale-0 transition" />
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-16 md:py-20 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />
        <div className="container-custom relative z-10 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Готовы обсудить ваш объект?</h2>
          <p className="text-white/80 mb-8">Запросите бесплатный аудит — менеджер выедет в течение 24 часов и подготовит точный расчёт.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="btn bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg shadow-black/10">
              Запросить аудит бесплатно <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            <Link href="/documents" className="btn bg-white/10 text-white border border-white/20 hover:bg-white/20">
              Документы для закупки
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
