import {
  siteConfig,
  contacts,
  clients,
  testimonials as siteTestimonials,
  portfolio as sitePortfolio,
  workProcess as siteWorkProcess,
} from '@/content/site'
import {
  homeServices,
  additionalHomeServices,
  homePriceGrid,
  homeTestimonials,
} from './homeServices'

/**
 * V2 home model — a thin adapter over the existing content modules.
 * We intentionally REUSE content/site.ts and content/serviceLandings.ts
 * so SEO copy, prices and slugs stay the single source of truth.
 */

export type WorldId = 'business' | 'home'

export interface WorldDef {
  id: WorldId
  href: string
  eyebrow: string
  title: string
  subtitle: string
  cta: string
  bullets: string[]
  cover: string
  heroVideoMp4?: string
  heroVideoUploadDate?: string
  heroPoster?: string
}

export const worlds: WorldDef[] = [
  {
    id: 'business',
    href: '/business',
    eyebrow: 'Для бизнеса',
    title: 'Клининг для бизнеса в Минске: контрактная уборка офисов и коммерческих помещений',
    subtitle:
      'Договор без НДС, фиксированная цена и сроки, фото-отчёты и цифровой контроль качества по каждому объекту.',
    cta: 'Рассчитать для бизнеса',
    bullets: [
      'Договор с материальной ответственностью',
      'Аудит объекта за 24 часа',
      'Закрывающие документы для бухгалтерии',
    ],
    cover: '/images/covers/b2b-header.webp',
    heroVideoMp4: 'https://pub-457b609f26e84693b7fa5d6eafe22e8a.r2.dev/B2bcleaning.mp4',
    heroVideoUploadDate: '2026-07-01',
    heroPoster: '/images/covers/b2b-header.webp',
  },
  {
    id: 'home',
    href: '/home',
    eyebrow: 'Для дома',
    title: 'Клининг для дома в Минске: генеральная уборка квартир и коттеджей',
    subtitle:
      'Проверенные бригады со своей техникой и безопасной химией. Оплата только после приёмки. Гарантия на уборку 24 часа.',
    cta: 'Рассчитать для дома',
    bullets: [
      'Оплата после приёмки работы',
      'Безопасная химия для детей и животных',
      'Привозим всю технику с собой',
    ],
    cover: '/images/covers/private-header.webp',
  },
]

export const stats = [
  { value: siteConfig.stats.area, label: 'площадь под обслуживанием' },
  { value: siteConfig.stats.experience + ' лет', label: 'на рынке клининга' },
  { value: siteConfig.stats.clients, label: 'объектов и клиентов' },
]

export const principles = [
  {
    title: 'Работаем по договору',
    text: 'Фиксируем цену и сроки до старта. Никаких переплат и скрытых платежей — условия прозрачны.',
  },
  {
    title: 'Безопасная химия и инвентарь',
    text: 'Подбираем средства под тип покрытия и объекта. Цветовая кодировка, безопасность для техники и людей.',
  },
  {
    title: 'Контроль качества',
    text: 'Сдаём работу по чек-листу с фото-отчётом. Если что-то не так — переделываем на месте.',
  },
]

export const proofClients = clients

/** Home-specific services, prices and addons */
export const services = homeServices
export const addons = additionalHomeServices
export const prices = homePriceGrid

export const contact = contacts
export const site = siteConfig

/** Telegram bot URL for direct client messages (deeplink with ?text=) */
export const telegramBotUrl = 'https://t.me/Spectr_Cleaning_Bot'

/** Viber direct chat URL */
export const viberUrl = 'https://viber.me/375291869888'

/** Process — reused from content/site.ts */
export const process = {
  steps: siteWorkProcess.steps.map((s) => ({
    title: s.title.replace(/^Шаг \d+:\s*/, ''),
    description: s.description,
  })),
  standards: siteWorkProcess.techCardExample,
}

/** Testimonials — home-specific testimonials */
export const testimonials = homeTestimonials

/** Testimonials — business-specific testimonials */
export const businessTestimonials = [
  {
    name: 'Алексей',
    role: 'Административный директор, IT-офис 320 кв.м',
    rating: 5,
    date: '2024-10-14',
    text: 'Искали постоянного подрядчика для офиса на проспекте Дзержинского. Для нас критично было два момента: работа строго по договору без НДС и чтобы клинеры не ходили с ведрами посреди рабочего дня. Спектр закрепил за нами ночную бригаду. Приезжают к 21:00, к утру всё блестит. Отдельный плюс технологу, который на этапе оценки сам заметил скрытые дефекты на ковролине от прошлых арендаторов.',
  },
  {
    name: 'Дмитрий',
    role: 'ИП, магазин 150 кв.м',
    rating: 5,
    date: '2024-12-19',
    text: 'Открывали точку в ТЦ, строители сдали объект в жутком состоянии — везде белая строительная пыль, следы затирки на плитке и защитная лента, которая намертво въелась в оконные профили. Думал, придется менять стеклопакеты. Вызвал Спектр. Приехала бригада со своими строительными пылесосами и спец-растворами. Окна спасли, плитку отмыли до глянца.',
  },
  {
    name: 'Ольга Владимировна',
    role: 'Зам. директора по АХЧ',
    rating: 5,
    date: '2025-02-08',
    text: 'Нужно было оперативно привести в порядок складскую зону перед аудитом. Площадь большая, сроки поджимали. Спектр отработал на отлично: привезли роторные машины, быстро убрали всю въевшуюся масляную грязь с бетонного пола. Пошли навстречу по графику, работали в выходные. Для юрлиц условия идеальные — четкий договор, честная цена без НДС.',
  },
  {
    name: 'Екатерина',
    role: 'Управляющая, медицинский центр',
    rating: 5,
    date: '2025-03-15',
    text: 'К клинингу в медцентрах требования жесткие — дезинфекция, гипоаллергенная химия, отсутствие резких запахов. Со Спектром согласовали технологическую карту с первого раза. Клинеры обученные, знают, как работать с деликатными поверхностями и медицинским пластиком. Менеджер проекта всегда на связи.',
  },
  {
    name: 'Евгений',
    role: 'Руководитель филиала',
    rating: 4,
    date: '2025-04-20',
    text: 'Оцениваю работу на 5-, минус за небольшую накладку по времени. В день уборки офиса бригада застряла в пробке на МКАДе и опоздала на 25 минут. Но менеджер предупредил заранее, извинился. Чтобы компенсировать задержку, они отправили дополнительного человека на объект. В итоге закончили даже раньше тайминга.',
  },
]

/** Before/After — representative subset of the portfolio */
const featuredCaseIds = ['entrance-1', 'windows-2', 'windows-3', 'windows-post-renovation-1', 'construction-5', 'construction-3']
export const cases = featuredCaseIds
  .map((id) => sitePortfolio.find((p) => p.id === id))
  .filter((p): p is (typeof sitePortfolio)[number] => Boolean(p))

/** FAQ — authored for the v2 home (also emitted as FAQPage JSON-LD) */
export const faq = [
  {
    q: 'Сколько стоит уборка?',
    a: 'Цена зависит от площади, типа объекта и степени загрязнения. Контракт для бизнеса — от 3.80 BYN/м² в месяц, генеральная — от 6 BYN/м². Точную фиксированную стоимость называем после бесплатного выезда специалиста.',
  },
  {
    q: 'Вы работаете с НДС?',
    a: 'Мы работаем официально по договору, без НДС. Предоставляем все закрывающие документы для бухгалтерии.',
  },
  {
    q: 'Какая гарантия на уборку?',
    a: 'Сдаём работу строго по чек-листу с фото-отчётом. Если что-то выполнено не так — переделываем на месте. На уборку квартир действует гарантия 24 часа.',
  },
  {
    q: 'Чем убираете — это безопасно?',
    a: 'Используем профессиональную химию, подобранную под тип покрытия, и цветовую кодировку инвентаря. Средства безопасны для техники, детей и животных.',
  },
  {
    q: 'Как быстро можно начать?',
    a: 'Менеджер перезванивает в течение 15 минут, бесплатный выезд на объект — обычно в течение 24 часов. Дату уборки бронируем сразу после оценки.',
  },
  {
    q: 'В каком регионе вы работаете?',
    a: 'Минск и Минский район. Другие города Беларуси — по согласованию.',
  },
  {
    q: 'Нужно ли предоставлять инвентарь и химию?',
    a: 'Нет. Бригада приезжает со своей техникой, пылесосами и химией — от вас ничего не требуется.',
  },
  {
    q: 'Когда и как происходит оплата?',
    a: 'Для частных клиентов — после приёмки работы. Для бизнеса — по договору и графику с закрывающими документами.',
  },
]
