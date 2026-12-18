import '../styles/ServicePage.css'
import { ShieldCheck, FileCheck, Clock, Sparkles, Building2, UserCheck, Shield } from 'lucide-react'

interface ServiceGuaranteesProps {
  audienceSegment?: 'b2c' | 'b2b' | 'mixed'
}

export default function ServiceGuarantees({ audienceSegment = 'b2c' }: ServiceGuaranteesProps) {
  const isB2B = audienceSegment === 'b2b'

  const b2cGuarantees = [
    {
      icon: ShieldCheck,
      title: 'Оплата 100% после приёмки',
      description: 'Вы лично проверяете каждый угол по чек-листу и оплачиваете работу только тогда, когда полностью довольны результатом.',
      badge: 'Без предоплаты',
    },
    {
      icon: FileCheck,
      title: 'Фиксированная цена в договоре',
      description: 'Стоимость рассчитывается до старта и не изменится на объекте. Никаких внезапных доплат за сложность или расходники.',
      badge: 'Без скрытых доплат',
    },
    {
      icon: Clock,
      title: 'Бесплатная доработка 24 часа',
      description: 'Если в течение суток вы обнаружите пропущенное место — клинер оперативно приедет и устранит недочет бесплатно.',
      badge: 'Гарантия 24ч',
    },
    {
      icon: Sparkles,
      title: '100% материальная ответственность',
      description: 'Европейская сертифицированная эко-химия (Kiehl, Prochem) безопасна для детей, животных и любых деликатных покрытий.',
      badge: 'Безопасная химия',
    },
  ]

  const b2bGuarantees = [
    {
      icon: FileCheck,
      title: 'Официальный договор и документы',
      description: 'Работаем без НДС, предоставляем полный пакет закрывающих документов для бухгалтерии строго в установленный срок.',
      badge: 'Безналичный расчёт',
    },
    {
      icon: Shield,
      title: 'Фиксированная смета в договоре',
      description: 'Стоимость за м² и регламент уборки фиксируются на весь срок договора. Защита от необоснованного роста тарифов.',
      badge: 'Фиксированная смета',
    },
    {
      icon: UserCheck,
      title: 'Подменный клинер за 24 часа',
      description: 'Собственный резервный фонд обученных клинеров с санкнижками. Ваш объект никогда не останется без обслуживания.',
      badge: 'Бесперебойность',
    },
    {
      icon: Building2,
      title: 'Материальная ответственность и NDA',
      description: 'Несём полную материальную ответственность по договору за сохранность оборудования, мебели и серверных зон.',
      badge: 'Гарантия сохранности',
    },
  ]

  const items = isB2B ? b2bGuarantees : b2cGuarantees

  return (
    <section className="v2-guarantees v2-section" aria-label="Гарантии Спектр Клининг">
      <div className="v2-container">
        <header className="v2-guarantees__head">
          <p className="v2-eyebrow">Защита клиента</p>
          <h2 className="v2-h2">Железобетонные гарантии Спектр Клининг</h2>
          <p className="v2-lede v2-guarantees__lede">
            Мы устранили все поводы для беспокойства: вы платите только за безупречный результат и защищены официальным договором.
          </p>
        </header>

        <div className="v2-guarantees__grid">
          {items.map((g) => (
            <div key={g.title} className="v2-guarantees__card v2-card">
              <div className="v2-guarantees__card-top">
                <span className="v2-guarantees__icon-wrap">
                  <g.icon size={22} strokeWidth={2} />
                </span>
                <span className="v2-guarantees__badge">{g.badge}</span>
              </div>
              <h3 className="v2-guarantees__title">{g.title}</h3>
              <p className="v2-guarantees__desc">{g.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
