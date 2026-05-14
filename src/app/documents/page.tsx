import type { Metadata } from 'next'
import Link from 'next/link'
import { FileText, Download, ArrowRight, Shield } from 'lucide-react'
import { procurement } from '@/content/site'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Документы для бизнеса — договоры, реквизиты, гарантии | Спектр',
  description: 'Документы Спектр для закупочных процедур: реквизиты, типовой договор с гарантией, технологические карты, политика контроля качества. Скачайте для тендера.',
  alternates: { canonical: 'https://spectrclean.by/documents' },
  openGraph: {
    title: 'Документы для закупки клининга — Спектр',
    description: 'Реквизиты, договор с гарантией, техкарты — все для вашего тендера.',
    type: 'website',
    locale: 'ru_BY',
  },
}

const docItems = [
  {
    title: 'Реквизиты компании (PDF)',
    description: 'Актуальные реквизиты Спектр для договорного и платёжного контура.',
    icon: FileText,
    badge: 'Документ',
  },
  {
    title: 'Типовой договор с гарантией',
    description: 'Стандартный договор с зонами ответственности, чёткими сроками и реакцией на замечания.',
    icon: Shield,
    badge: 'Договор',
  },
  {
    title: 'Технологические карты (пример)',
    description: 'Образец маршрутизации клининговых процессов для разных зон объекта.',
    icon: FileText,
    badge: 'Регламент',
  },
  {
    title: 'Политика контроля качества',
    description: 'Регламент контроля качества и формат отчётности по объекту (по запросу).',
    icon: Shield,
    badge: 'Регламент',
  },
]

export default function DocumentsPage() {
  return (
    <div className="bg-white">
      <Breadcrumbs items={[{ label: 'Документы' }]} />

      <section className="hero-gradient py-14 md:py-20">
        <div className="container-custom text-center max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold mb-6 gradient-text">
            Документы для бизнеса
          </h1>
          <p className="text-lg text-slate-300">
            Всё необходимое для включения SPEKTR в реестр поставщиков, проведения тендера или подписания договора.
          </p>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-16 md:py-20">
        <div className="container-custom max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-8">Доступные документы</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {docItems.map((item, i) => (
              <div key={i} className="card flex items-start gap-4 hover:border-indigo-200 hover:shadow-indigo-500/10 transition-all">
                <div className="icon-box flex-shrink-0">
                  <item.icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex-grow">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-slate-900">{item.title}</h3>
                    <span className="text-xs font-medium text-indigo-500 border border-indigo-200 rounded-full px-2 py-0.5 flex-shrink-0">{item.badge}</span>
                  </div>
                  <p className="text-sm text-slate-600 mt-1">{item.description}</p>
                  <button className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 transition">
                    <Download className="w-4 h-4" /> Запросить документ
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 rounded-2xl bg-indigo-50 border border-indigo-100">
            <p className="font-semibold text-indigo-900 mb-2">Нужен пакет для тендера?</p>
            <p className="text-sm text-indigo-700 mb-4">
              Подготовим полный пакет документов под требования вашей организации: коммерческое предложение, технические характеристики, паспорта безопасности химии, допуски персонала.
            </p>
            <Link href="/quote" className="btn btn-primary text-sm">
              Запросить пакет документов <ArrowRight className="ml-1.5 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-14 bg-slate-50/50">
        <div className="container-custom max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-8">Закупочная процедура: что нас отличает</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { title: 'Полная документация', text: 'Реквизиты, лицензии, паспорта безопасности химии и допуски персонала — всё в едином пакете.' },
              { title: 'Гибкий договор', text: 'Согласуем условия под требования вашей организации: сроки, гарантии, приёмочные критерии, отчётность.' },
              { title: 'Работа с тендерами', text: 'Опыт участия в конкурентных закупках. Подготовим КП в нужном формате под срок.' },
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
          <h2 className="text-3xl font-bold mb-4 text-white">Готовы к сотрудничеству</h2>
          <p className="text-white/80 mb-8">Свяжитесь с нами — подготовим документы и КП в течение 24 часов.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote" className="btn bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg shadow-black/10">
              Запросить КП <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            <Link href="/contacts" className="btn bg-white/10 text-white border border-white/20 hover:bg-white/20">
              Контакты
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
