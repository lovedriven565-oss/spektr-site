import { ShieldCheck, Users, FileText, Star } from 'lucide-react'

const trustBadges = [
  { 
    icon: <ShieldCheck className="w-8 h-8" />,
    title: 'Гарантия по договору',
    text: 'Несем полную материальную ответственность за ваше имущество.',
    gridClass: 'md:col-span-1' 
  },
  { 
    icon: <Users className="w-8 h-8" />,
    title: 'Опытные клинеры', 
    text: 'Только штатные сотрудники, прошедшие проверку и обучение.', 
    gridClass: 'md:col-span-1' 
  },
  { 
    icon: <FileText className="w-8 h-8" />,
    title: 'Прозрачная отчетность', 
    text: 'Фото-отчеты и акты выполненных работ в личном кабинете.', 
    gridClass: 'md:col-span-1'
  },
  // {
  //   icon: <Star className="w-8 h-8" />,
  //   title: 'Рейтинг 4.9+ на всех площадках',
  //   text: 'Нас рекомендуют лидеры рынка. Работаем на репутацию с 2014 года.',
  //   gridClass: 'md:col-span-3 bg-gradient-to-r from-navy-900 to-navy-800 text-white'
  // },
]

export default function TrustBento() {
  return (
    <section className="py-section-gap border-b border-border-subtle bg-surface" id="process">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="mb-stack-lg">
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Как мы работаем</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-stack-sm max-w-xl">A streamlined, transparent process designed to minimize disruption to your operations.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-border-subtle">
          {trustBadges.map((badge, index) => (
            <div key={index} className="p-8 border-b md:border-b-0 md:border-r border-border-subtle relative group hover:bg-surface-container-low transition-colors duration-300">
              <span className="absolute top-4 right-4 font-label-caps text-label-caps text-text-muted">{`0${index + 1}`}</span>
              <div className="w-12 h-12 mb-6 flex items-center justify-center border border-border-subtle rounded-full bg-surface text-primary-container">
                {badge.icon}
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-2">{badge.title}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">{badge.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
