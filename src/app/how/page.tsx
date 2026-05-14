import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle } from 'lucide-react'
import { workProcess } from '@/content/site'
import Breadcrumbs from '@/components/Breadcrumbs'
import AnimateOnScroll from '@/components/AnimateOnScroll'

export const metadata: Metadata = {
  title: 'Как мы работаем — процесс клининга в Спектр',
  description: 'Прозрачный процесс: аудит объекта за 24 ч, технологическая карта, контроль качества по договору и фото-отчётность. Узнайте, как устроен профессиональный клининг.',
  alternates: { canonical: 'https://spectrclean.by/how' },
  openGraph: {
    title: 'Как мы работаем — Спектр Клининг',
    description: 'От заявки до фото-отчёта: прозрачный процесс профессионального клининга.',
    type: 'website',
    locale: 'ru_BY',
  },
}

export default function HowPage() {
  return (
    <div className="bg-white">
      <Breadcrumbs items={[{ label: 'Как мы работаем' }]} />

      <section className="hero-gradient py-16 md:py-24">
        <div className="container-custom text-center max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold mb-6 gradient-text">
            Как мы работаем
          </h1>
          <p className="text-lg text-slate-300 mb-4">
            {workProcess.intro}
          </p>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-16 md:py-20">
        <div className="container-custom max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center">Этапы работы</h2>
          <div className="space-y-6">
            {workProcess.steps.map((step, i) => (
              <AnimateOnScroll key={i} delay={i * 0.1}>
                <div className="flex gap-6 p-6 rounded-2xl border border-slate-200/60 bg-white shadow-sm hover:border-indigo-200 hover:shadow-indigo-500/10 transition-all">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-white font-bold text-lg flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 mb-2">{step.title}</p>
                    <p className="text-slate-600 text-sm">{step.description}</p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="container-custom max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center">{workProcess.techCardExample.title}</h2>
          <p className="text-slate-500 text-center mb-8">Пример того, как мы документируем работу на каждом объекте</p>
          <div className="bg-white rounded-2xl border border-slate-200/60 p-6 shadow-sm">
            <ul className="space-y-3">
              {workProcess.techCardExample.lines.map((line, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 text-sm">{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-16 md:py-20">
        <div className="container-custom max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Инструменты контроля качества</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Цифровые чек-листы', text: 'Каждый сотрудник проверяет зоны по стандартизированному чек-листу. Результат фиксируется в CRM-системе.' },
              { title: 'Фото-отчётность', text: 'После каждого выезда вы получаете фотографии ключевых зон — до и после уборки.' },
              { title: 'Быстрая реакция', text: 'Если обнаружен дефект — мы реагируем в оговорённое время по договору. Контакт менеджера объекта доступен 24/7.' },
            ].map((item, i) => (
              <AnimateOnScroll key={item.title} delay={i * 0.1}>
                <div className="card text-center">
                  <div className="icon-box mx-auto mb-4">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600">{item.text}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section className="py-14 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white">
        <div className="container-custom text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4 text-white">Готовы навести порядок?</h2>
          <p className="text-white/80 mb-8">Оставьте заявку, и мы рассчитаем стоимость уборки без долгих звонков.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={workProcess.cta.path} className="btn bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg shadow-black/10">
              {workProcess.cta.text} <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            <Link href="/services" className="btn bg-white/10 text-white border border-white/20 hover:bg-white/20">
              Посмотреть услуги
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
