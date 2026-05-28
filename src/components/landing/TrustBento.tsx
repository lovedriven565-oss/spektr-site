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
  { 
    icon: <Star className="w-8 h-8" />,
    title: 'Рейтинг 4.9+ на всех площадках',
    text: 'Нас рекомендуют лидеры рынка. Работаем на репутацию с 2014 года.',
    gridClass: 'md:col-span-3 bg-navy-900 text-white'
  },
]

export default function TrustBento() {
  return (
    <section>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {trustBadges.map((badge, index) => (
          <div
            key={index}
            className={`p-8 rounded-3xl transition-all duration-300 ease-in-out ${badge.gridClass} ${badge.gridClass.includes('bg-navy-900') ? '' : 'bg-white shadow-lg'}`}>
            <div className={`mb-4 ${badge.gridClass.includes('bg-navy-900') ? 'text-blue-400' : 'text-blue-600'}`}>{badge.icon}</div>
            <h3 className="text-2xl font-bold mb-2 ${badge.gridClass.includes('bg-navy-900') ? 'text-white' : 'text-navy-900'}`}>{badge.title}</h3>
            <p className={`${badge.gridClass.includes('bg-navy-900') ? 'text-slate-300' : 'text-slate-600'}`}>{badge.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
