'use client'

import { ShieldCheck, Award, MapPin, ClipboardCheck, Users, Wrench } from 'lucide-react'

const trustBlocks = [
  {
    icon: ShieldCheck,
    title: 'Договор и гарантия',
    description: 'Работаем по официальному договору с фиксацией сроков и объёма. Предоставляем гарантию на все виды работ до 30 дней.',
  },
  {
    icon: Award,
    title: 'Сертифицированная химия',
    description: 'Используем только профессиональные средства Ecover, Taski, Diversey. pH-нейтральные составы для деликатных поверхностей.',
  },
  {
    icon: MapPin,
    title: 'Минские ориентиры',
    description: 'Работаем рядом с ТЦ «Спектр», ст. м. Уручье, ЖК «Минск Мир», «Новая Боровая» и по всем районам Минска.',
  },
  {
    icon: ClipboardCheck,
    title: 'Чек-листы и фото-отчёт',
    description: 'После каждого выезда вы получаете фото-отчёт и подписанный чек-лист. Контроль качества на каждом этапе.',
  },
  {
    icon: Users,
    title: 'Обученные бригады',
    description: 'Все сотрудники проходят инструктаж по технике безопасности и стандартам клининга. Работаем в спецодежде и СИЗ.',
  },
  {
    icon: Wrench,
    title: 'Собственное оборудование',
    description: 'Karcher, Nilfisk, Tennant, IPC — профессиональная техника для мойки полов, химчистки и механизированной уборки.',
  },
]

export default function TrustSignals() {
  return (
    <section className="section container-custom">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">Почему выбирают SPEKTR</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Доверие строится на прозрачности, документах и результате. Мы работаем по стандартам EEAT: экспертность, опыт, авторитетность и доверие.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {trustBlocks.map((block, i) => (
          <div key={i} className="card">
            <div className="icon-box mb-5">
              <block.icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold mb-2">{block.title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{block.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
