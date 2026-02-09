import { Metadata } from 'next'
import Link from 'next/link'
import { FileText, Building, ShieldCheck, Settings, FileCheck, Shield, ArrowRight, Phone, CheckCircle, ClipboardList, Handshake } from 'lucide-react'
import { contacts } from '@/content/site'

export const metadata: Metadata = {
  title: 'Документы для бизнеса — SPEKTR Cleaning',
  description: 'Полный пакет документов для быстрого старта сотрудничества: карточка предприятия, типовой SLA-договор, методология HACCP, техпаспорт оборудования.',
  alternates: { canonical: '/documents' },
}

const documents = [
  {
    title: 'Карточка предприятия',
    description: 'Юридические данные, УНП, банковские реквизиты, контактная информация для оформления договора',
    icon: Building,
  },
  {
    title: 'Типовой SLA-договор',
    description: 'Образец договора с описанием уровней обслуживания, KPI, штрафных санкций и порядка приёмки работ',
    icon: FileText,
  },
  {
    title: 'Методология HACCP',
    description: 'Протокол работы на пищевых производствах: сертифицированная химия, цветовая кодировка, журналы учёта',
    icon: ShieldCheck,
  },
  {
    title: 'Техпаспорт оборудования',
    description: 'Спецификации профессионального оборудования Kärcher, Nilfisk и расходных материалов',
    icon: Settings,
  },
  {
    title: 'Коммерческое предложение',
    description: 'Шаблон КП с расчётом стоимости, составом работ, графиком и гарантиями — готов за 24 часа',
    icon: FileCheck,
  },
  {
    title: 'Страховой полис',
    description: 'Полис страхования гражданской ответственности перед третьими лицами на весь срок контракта',
    icon: Shield,
  },
]

const steps = [
  {
    num: '01',
    title: 'Заявка',
    description: 'Оставляете заявку — менеджер связывается в течение 30 минут',
    icon: ClipboardList,
  },
  {
    num: '02',
    title: 'Аудит объекта',
    description: 'Бесплатный выезд на объект в течение 24 часов, составление технологической карты',
    icon: CheckCircle,
  },
  {
    num: '03',
    title: 'Договор и старт',
    description: 'Подписание договора, выход бригады на объект — от 3 рабочих дней',
    icon: Handshake,
  },
]

const faq = [
  {
    q: 'Какой минимальный срок контракта?',
    a: 'От 1 месяца. Для ежедневной уборки рекомендуем контракт от 3 месяцев — это позволяет оптимизировать стоимость и закрепить постоянную бригаду.',
  },
  {
    q: 'Как быстро вы можете выйти на объект?',
    a: 'Аудит — в течение 24 часов. Старт работ — от 3 рабочих дней после подписания договора. В экстренных случаях возможен выход в день обращения.',
  },
  {
    q: 'Есть ли страховка?',
    a: 'Да, мы застрахованы на весь срок действия контракта. Полис покрывает ущерб имуществу заказчика и третьих лиц.',
  },
  {
    q: 'Можно ли получить все документы на email?',
    a: 'Да. Нажмите кнопку «Запросить пакет документов» — мы отправим полный комплект в течение 1 рабочего часа.',
  },
  {
    q: 'Работаете ли вы с госзакупками?',
    a: 'Да, участвуем в тендерах и закупках через ГИАС. Предоставляем полный пакет документации по требованиям площадки.',
  },
]

export default function DocumentsPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="hero-gradient py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Документы для бизнеса</h1>
            <p className="text-lg text-slate-300">
              Всё для быстрого старта сотрудничества — от карточки предприятия до готового КП за 24 часа
            </p>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Документы */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {documents.map((doc, i) => (
              <div key={i} className="group card">
                <div className="flex items-start gap-4">
                  <div className="icon-box flex-shrink-0 group-hover:scale-110">
                    <doc.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1">{doc.title}</h3>
                    <p className="text-sm text-slate-600">{doc.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href={`mailto:${contacts.email}?subject=${encodeURIComponent('Запрос пакета документов — SPEKTR')}&body=${encodeURIComponent('Добрый день!\n\nПрошу направить полный пакет документов для оформления сотрудничества.\n\nКомпания: \nКонтактное лицо: \nТелефон: \n\nС уважением,')}`}
              className="btn btn-primary px-8 py-3"
            >
              <FileText className="w-5 h-5 mr-2" /> Запросить пакет документов на email
            </a>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Как начать работу */}
      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Как начать работу</h2>
          <p className="text-slate-500 text-center mb-12 max-w-2xl mx-auto">От заявки до выхода бригады — 3 простых шага</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {steps.map((step, i) => (
              <div key={i} className="text-center group">
                <div className="relative inline-block mb-6">
                  <div className="icon-box-lg mx-auto group-hover:scale-110">
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-white border-2 border-indigo-500 text-indigo-600 text-xs font-bold flex items-center justify-center">
                    {step.num}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* FAQ */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Частые вопросы</h2>
            <div className="space-y-4">
              {faq.map((item, i) => (
                <div key={i} className="bg-slate-50/80 rounded-2xl border border-slate-200/60 p-6">
                  <h3 className="font-semibold text-slate-800 mb-2">{item.q}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* CTA */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Готовы к сотрудничеству?</h2>
            <p className="text-lg text-white/80 mb-8">
              Оставьте заявку — подготовим индивидуальное коммерческое предложение за 24 часа
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quote"
                className="btn bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg shadow-black/10"
              >
                Запросить КП <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <a
                href={`tel:${contacts.phone}`}
                className="btn bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 border border-white/20"
              >
                <Phone className="w-4 h-4 mr-2" /> {contacts.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
