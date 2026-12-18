import type { LucideIcon } from 'lucide-react'
import { Home, Hammer, Sparkles, AppWindow } from 'lucide-react'

/**
 * Promotions data — single source of truth for the /promotions page.
 * NOTE: discount values, terms and validity are placeholders — review and
 * replace with the client's real, currently-running offers before shipping.
 */

export type PromoTag = 'apartments' | 'renovation' | 'addons'
export const promoBannerStorageKey = 'promo_banner_v4'

export interface Promotion {
  id: string
  tag: PromoTag
  icon: LucideIcon
  title: string
  discount: string
  description: string
  terms: string
  ctaLabel: string
  /** Links the offer to a real service slug for /services/[slug] and LeadCTA prefill */
  serviceSlug: string
  /** Promotional cover image — should be a WebP from /public/images */
  imageUrl: string
  imageAlt: string
  /** Flag to easily toggle promotion visibility without deleting data */
  active?: boolean
}

export const allPromotions: Promotion[] = [
  {
    id: 'first-order',
    tag: 'apartments',
    icon: Home,
    title: 'Скидка на первый заказ',
    discount: '−10%',
    description:
      'Для новых клиентов — на первый заказ генеральной или регулярной уборки квартиры или дома.',
    terms: 'Действует при первом заказе. Не суммируется с другими акциями.',
    ctaLabel: 'Получить скидку',
    serviceSlug: 'generalnaya-uborka',
    imageUrl: '/images/generalnaya-uborka-hero.webp',
    imageAlt: 'Генеральная уборка квартиры — команда Спектр Клининг убирает квартиру',
    active: true,
  },
  {
    id: 'renovation-cleanup',
    tag: 'renovation',
    icon: Hammer,
    title: 'Уборка после ремонта со скидкой',
    discount: '−15%',
    description:
      'Убираем строительную пыль, остатки цемента, защитные плёнки и скотч после ремонта.',
    terms: 'Скидка при заказе от 50 м². Укажите площадь объекта в заявке.',
    ctaLabel: 'Рассчитать со скидкой',
    serviceSlug: 'uborka-posle-stroitelstva',
    imageUrl: '/images/uborka-ofisa-posle-stroyki-posle.webp',
    imageAlt: 'Уборка после ремонта — чистое офисное помещение без строительной пыли',
    active: false,
  },
  {
    id: 'sofa-chemcleaning',
    tag: 'addons',
    icon: Sparkles,
    title: 'Химчистка дивана в подарок',
    discount: 'Подарок',
    description:
      'При заказе генеральной уборки квартиры от 80 м² — химчистка одного дивана бесплатно.',
    terms: 'Действует при уборке от 80 м². Один диван на заказ.',
    ctaLabel: 'Заказать уборку',
    serviceSlug: 'himchistka-divanov',
    imageUrl: '/images/covers/blog-sofa.webp',
    imageAlt: 'Химчистка дивана — чистый мягкий диван в интерьере',
    active: false,
  },
  {
    id: 'windows-addon',
    tag: 'addons',
    icon: AppWindow,
    title: 'Мойка окон −30%',
    discount: '−30%',
    description:
      'Скидка на мойку окон и витражей при заказе вместе с генеральной уборкой.',
    terms: 'Скидка действует только при комплексном заказе.',
    ctaLabel: 'Заказать со скидкой',
    serviceSlug: 'myte-okon-i-vitrin',
    imageUrl: '/images/moyka-panoramnyh-okon-chastnogo-doma-posle.webp',
    imageAlt: 'Мойка окон — чистые окна после профессиональной мойки',
    active: false,
  },
]

export const promotions: Promotion[] = allPromotions.filter((p) => p.active !== false)

const allPromoTags: { id: 'all' | PromoTag; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'apartments', label: 'Для квартир' },
  { id: 'renovation', label: 'После ремонта' },
  { id: 'addons', label: 'Доп. услуги' },
]
export const promoTags = allPromoTags.filter(
  (t) => t.id === 'all' || promotions.some((p) => p.tag === t.id)
)

/** Quiz steps — deterministic recommendation, no randomness */
const allQuizOptions: { tag: PromoTag; label: string; hint: string }[] = [
  { tag: 'apartments', label: 'Обычная уборка квартиры', hint: 'Генеральная или регулярная уборка' },
  { tag: 'renovation', label: 'Только после ремонта', hint: 'Строительная пыль, цемент, плёнки' },
  { tag: 'addons', label: 'Доп. услуга', hint: 'Химчистка мебели, окна и другое' },
]
export const quizOptions = allQuizOptions.filter(
  (q) => promotions.some((p) => p.tag === q.tag)
)

export const promotionsFaq = [
  {
    q: 'Как получить скидку 10% на первый заказ?',
    a: 'Достаточно оставить заявку на этой странице или упомянуть скидку по телефону — мы применим её при расчёте стоимости.',
  },
  {
    q: 'На какие услуги действует скидка на первый заказ?',
    a: 'Скидка действует для новых клиентов на генеральную или регулярную уборку квартиры и дома.',
  },
  {
    q: 'Нужен ли промокод для получения скидки?',
    a: 'Промокод не требуется. Скидку зафиксирует менеджер при подтверждении заказа.',
  },
  {
    q: 'Акции действуют для юридических лиц и офисов?',
    a: 'Скидка на первый заказ ориентирована на частных клиентов. Условия для бизнеса и контрактного клининга рассчитываются индивидуально — оставьте заявку на странице «Для бизнеса».',
  },
]
