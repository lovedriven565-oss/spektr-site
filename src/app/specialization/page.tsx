import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle } from 'lucide-react'
import Breadcrumbs from '@/components/Breadcrumbs'
import AnimateOnScroll from '@/components/AnimateOnScroll'

export const metadata: Metadata = {
  title: 'Отраслевые решения — специализированный клининг для бизнеса | Спектр',
  description: 'Клининг для пищевых производств, серверных комнат и промышленных объектов в Беларуси. Сертифицированные методики, специальная химия, соблюдение отраслевых требований.',
  alternates: { canonical: 'https://spectrclean.by/specialization' },
  openGraph: {
    title: 'Отраслевые решения Спектр — специализированный клининг',
    description: 'Клининг пищевого производства, клининг серверных и IT-помещений, промышленный клининг — работаем по отраслевым стандартам.',
    type: 'website',
    locale: 'be_BY',
  },
}

const specDetails = [
  {
    id: 'food',
    title: 'Клининг пищевого производства',
    badge: 'Пищевая промышленность',
    forWho: 'Кондитерские цеха, молочные заводы, мясопереработка, пекарни, кафе и рестораны Минска',
    description: 'Производственные зоны, линии, холодильные камеры. Контроль перекрёстного загрязнения, раздельный инвентарь, техкарта и отчёт.',
    features: [
      'Химия с пищевым допуском и паспортами безопасности',
      'Цветовая кодировка инвентаря по зонам',
      'Работа по HACCP-протоколу',
      'Акты дезинфекции для проверяющих органов',
      'Персонал с допуском к работе на пищевых объектах',
    ],
    gradient: 'from-green-600 to-emerald-500',
    serviceSlug: 'klining-pischevogo-proizvodstva',
    emoji: '🍽️',
  },
  {
    id: 'server',
    title: 'Клининг серверных и IT-помещений',
    badge: 'ИТ-инфраструктура (пилот)',
    forWho: 'ЦОД, серверные комнаты, ИТ-помещения офисов и банков Минска',
    description: 'Обеспыливание IT-помещений: сухая чистка, HEPA (H14 при необходимости), антистатический подход. По регламенту клиента.',
    features: [
      'Антистатическое оборудование и средства',
      'HEPA-фильтрация до H14 при необходимости',
      'Работа без прерывания работы оборудования',
      'Документирование по протоколу клиента',
      'Персонал с NDA и допуском на объект',
    ],
    gradient: 'from-indigo-600 to-blue-500',
    serviceSlug: null,
    emoji: '🖥️',
  },
  {
    id: 'industrial',
    title: 'Промышленный клининг',
    badge: 'Промышленные объекты',
    forWho: 'Склады, логистические центры, производственные цеха, ангары в Минске и Беларуси',
    description: 'Склады, логистика, производство. Комплексный аудит загрязнений. Спецтехника/промальп — при необходимости и с допусками.',
    features: [
      'Комплексный аудит загрязнений перед стартом',
      'Промышленное оборудование и спецхимия',
      'Промышленный альпинизм для высотных зон',
      'Мойка полов поломоечными машинами',
      'Работа в ночные смены и технологические окна',
    ],
    gradient: 'from-slate-700 to-slate-500',
    serviceSlug: 'promyshlennyj-klining',
    emoji: '🏭',
  },
]

export default function SpecializationPage() {
  return (
    <div className="bg-white">
      <Breadcrumbs items={[{ label: 'Отраслевые решения' }]} />

      <section className="hero-gradient py-16 md:py-24">
        <div className="container-custom text-center max-w-3xl mx-auto">
          <p className="text-indigo-300 text-sm font-medium uppercase tracking-widest mb-4">Специализации</p>
          <h1 className="text-3xl md:text-5xl font-bold mb-6 gradient-text">
            Отраслевые решения Спектр
          </h1>
          <p className="text-lg text-slate-300 mb-8">
            Узкоспециализированный клининг для объектов с особыми требованиями: пищевые производства, серверные комнаты, промышленные цеха. Методики разработаны под конкретные отраслевые стандарты.
          </p>
          <Link href="/quote" className="btn btn-primary">
            Запросить консультацию
          </Link>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="space-y-16 max-w-5xl mx-auto">
            {specDetails.map((spec, i) => (
              <AnimateOnScroll key={spec.id} delay={0.1}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                  <div>
                    <span className="inline-block mb-3 text-xs font-semibold text-indigo-500 uppercase tracking-widest border border-indigo-200 rounded-full px-3 py-1">
                      {spec.badge}
                    </span>
                    <h2 className="text-2xl md:text-3xl font-bold mb-4 text-slate-900">{spec.title}</h2>
                    <p className="text-slate-600 mb-6">{spec.description}</p>
                    <ul className="space-y-2 mb-6">
                      {spec.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle className="w-4 h-4 text-indigo-500 flex-shrink-0 mt-0.5" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <div className="flex gap-3">
                      <Link href="/quote" className="btn btn-primary text-sm">
                        Запросить КП <ArrowRight className="ml-1.5 w-4 h-4" />
                      </Link>
                      {spec.serviceSlug && (
                        <Link href={`/services/${spec.serviceSlug}`} className="btn btn-outline text-sm">
                          Подробнее
                        </Link>
                      )}
                    </div>
                  </div>
                  <div className={`rounded-2xl bg-gradient-to-br ${spec.gradient} p-8 text-white`}>
                    <div className="text-4xl mb-4">{spec.emoji}</div>
                    <p className="text-lg font-semibold mb-2">{spec.title}</p>
                    <p className="text-white/80 text-sm mb-4">{spec.description}</p>
                    <div className="border-t border-white/20 pt-4">
                      <p className="text-xs text-white/60 uppercase tracking-wider mb-2">Для кого</p>
                      <p className="text-sm text-white/90">{spec.forWho}</p>
                    </div>
                  </div>
                </div>
                {i < specDetails.length - 1 && <div className="border-b border-slate-100 mt-16" />}
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="container-custom max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Почему отраслевой клининг — не то же самое, что обычный</h2>
          <p className="text-slate-500 mb-10 max-w-2xl mx-auto">Стандартная уборка не удовлетворяет требованиям регуляторов и не устраняет отраслевые риски</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {[
              { title: 'Специализированная химия', text: 'Отдельные составы для пищевых поверхностей, антистатические для электроники, промышленные деграссеры для оборудования. Паспорта безопасности и сертификаты в комплекте.' },
              { title: 'Обученный персонал', text: 'Каждая специализация требует отдельного обучения: HACCP для пищевого производства, ESD-методики для серверных, работа в СИЗОД для промышленных объектов.' },
              { title: 'Регуляторная документация', text: 'Карты HACCP, акты дезинфекции, журналы уборки, допуски персонала — всё, что требует СЭС, Госстандарт или внутренние регламенты клиента.' },
            ].map((item) => (
              <div key={item.title} className="card">
                <h3 className="font-semibold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-14 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white">
        <div className="container-custom text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-white">Нужна специализированная уборка?</h2>
          <p className="text-white/80 mb-8">Опишите ваш объект — подготовим техническое решение с учётом отраслевых требований.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="btn bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg shadow-black/10">
              Получить консультацию <ArrowRight className="ml-2 w-4 h-4" />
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
