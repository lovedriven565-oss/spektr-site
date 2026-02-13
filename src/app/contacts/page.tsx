import { Metadata } from 'next'
import { contacts, siteConfig } from '@/content/site'
import { Phone, Mail, MapPin, Clock, MessageCircle, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Контакты SPEKTR — телефон, email, адрес в Минске',
  description: 'Свяжитесь с SPEKTR Cleaning: +375 29 186-98-88, info@spectrclean.by. Работаем 24/7 по Минску и Минскому району. Telegram, бесплатный аудит объекта.',
  alternates: { canonical: '/contacts' },
}

const contactCards = [
  {
    icon: Phone,
    title: 'Телефон',
    value: contacts.phone,
    href: `tel:${contacts.phone.replace(/[\s\-()]/g, '')}`,
    description: 'Звоните — ответим в течение минуты',
    color: 'from-indigo-500 to-indigo-600',
  },
  {
    icon: Mail,
    title: 'Email',
    value: contacts.email,
    href: `mailto:${contacts.email}`,
    description: 'Для запросов КП и документов',
    color: 'from-cyan-500 to-cyan-600',
  },
  {
    icon: MessageCircle,
    title: 'Telegram',
    value: '@spektr_clean',
    href: siteConfig.telegram,
    description: 'Быстрые вопросы и фото-отчёты',
    color: 'from-sky-400 to-sky-500',
  },
  {
    icon: MapPin,
    title: 'Зона обслуживания',
    value: contacts.location,
    href: undefined,
    description: 'Выезд на объект — бесплатно',
    color: 'from-emerald-500 to-emerald-600',
  },
]

export default function ContactsPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="hero-gradient py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Контакты</h1>
            <p className="text-lg text-slate-300">
              Свяжитесь с нами удобным способом — ответим в течение 30 минут в рабочее время
            </p>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Карточки контактов */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {contactCards.map((card, i) => {
              const Inner = (
                <div key={i} className="group card text-center hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                    <card.icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">{card.title}</p>
                  <p className="font-semibold text-slate-800 mb-2">{card.value}</p>
                  <p className="text-sm text-slate-500">{card.description}</p>
                </div>
              )
              if (card.href) {
                return (
                  <a key={i} href={card.href} target={card.href.startsWith('http') ? '_blank' : undefined} rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined} className="block">
                    {Inner}
                  </a>
                )
              }
              return Inner
            })}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Режим работы + Реквизиты */}
      <section className="py-16 md:py-20 bg-slate-50/50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Режим работы */}
            <div className="card">
              <div className="flex items-center gap-3 mb-6">
                <div className="icon-box">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-bold">Режим работы</h2>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-slate-600">Офис (приём заявок)</span>
                  <span className="font-medium text-slate-800">Пн–Пт, 09:00–18:00</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-slate-600">Выезд бригад</span>
                  <span className="font-medium text-slate-800">24/7, по графику</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-100">
                  <span className="text-slate-600">Экстренный выезд</span>
                  <span className="font-medium text-slate-800">В день обращения</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-slate-600">Аудит объекта</span>
                  <span className="font-medium text-indigo-600">Бесплатно, за 24ч</span>
                </div>
              </div>
            </div>

            {/* Реквизиты */}
            <div className="card">
              <div className="flex items-center gap-3 mb-6">
                <div className="icon-box">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-bold">Реквизиты</h2>
              </div>
              <div className="space-y-3 text-sm">
                <div className="py-2 border-b border-slate-100">
                  <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Юридическое лицо</p>
                  <p className="text-slate-800 font-medium">ИП Гущенков Иван Александрович</p>
                </div>
                <div className="py-2 border-b border-slate-100">
                  <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">УНП</p>
                  <p className="text-slate-800 font-medium">193209523</p>
                </div>
                <div className="py-2 border-b border-slate-100">
                  <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Телефон</p>
                  <p className="text-slate-800 font-medium">{contacts.phone}</p>
                </div>
                <div className="py-2">
                  <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Email</p>
                  <p className="text-slate-800 font-medium">{contacts.email}</p>
                </div>
              </div>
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Готовы обсудить задачу?</h2>
            <p className="text-lg text-white/80 mb-8">
              Оставьте заявку — менеджер свяжется в течение 30 минут и подготовит индивидуальное предложение
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quote"
                className="btn bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg shadow-black/10"
              >
                Запросить КП <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <a
                href={`tel:${contacts.phone.replace(/[\s\-()]/g, '')}`}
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
