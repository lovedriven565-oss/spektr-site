import type { LucideIcon } from 'lucide-react'
import { Home, Hammer, Sparkles, AppWindow } from 'lucide-react'

/**
 * Promotions data — single source of truth for the /promotions page.
 * NOTE: discount values, terms and validity are placeholders — review and
 * replace with the client's real, currently-running offers before shipping.
 */

export type PromoTag = 'apartments' | 'renovation' | 'addons'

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
}

export const promoTags: { id: 'all' | PromoTag; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'apartments', label: 'Для квартир' },
  { id: 'renovation', label: 'После ремонта' },
  { id: 'addons', label: 'Доп. услуги' },
]

export const promotions: Promotion[] = [
  {
    id: 'first-order',
    tag: 'apartments',
    icon: Home,
    title: 'Скидка на первую уборку',
    discount: '−10%',
    description:
      'Для новых клиентов — на первый заказ генеральной или регулярной уборки квартиры.',
    terms: 'Действует при первом заказе. Не суммируется с другими акциями.',
    ctaLabel: 'Получить скидку',
    serviceSlug: 'generalnaya-uborka',
    imageUrl: '/images/covers/private-header.webp',
    imageAlt: 'Генеральная уборка квартиры — чистая комната после уборки',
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
    imageUrl: '/images/posle-stroyki-after.webp',
    imageAlt: 'Уборка после ремонта — чистая квартира после строительной пыли',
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
    imageUrl: '/images/covers/service-windows.webp',
    imageAlt: 'Мойка окон — блестящие окна после профессиональной мойки',
  },
]

/** Quiz steps — deterministic recommendation, no randomness */
export const quizOptions: { tag: PromoTag; label: string; hint: string }[] = [
  { tag: 'apartments', label: 'Обычная уборка квартиры', hint: 'Генеральная или регулярная уборка' },
  { tag: 'renovation', label: 'Только после ремонта', hint: 'Строительная пыль, цемент, плёнки' },
  { tag: 'addons', label: 'Доп. услуга', hint: 'Химчистка мебели, окна и другое' },
]

export const promotionsFaq = [
  {
    q: 'Можно ли объединить несколько акций?',
    a: 'Как правило, акции не суммируются — действует одна скидка на заказ, наиболее выгодная для вас. Уточните у менеджера при оформлении заявки.',
  },
  {
    q: 'Как получить скидку — нужен промокод?',
    a: 'Промокод не нужен. Достаточно оставить заявку с этой страницы или упомянуть название акции по телефону — скидку применит менеджер при расчёте.',
  },
  {
    q: 'На какой срок действуют акции?',
    a: 'Условия могут меняться, актуальные предложения всегда опубликованы на этой странице. Мы предупредим, если конкретная акция скоро закончится.',
  },
  {
    q: 'Акции действуют для юридических лиц и офисов?',
    a: 'Эта страница посвящена предложениям для частных клиентов. Условия для бизнеса и контрактного клининга офисов рассчитываются индивидуально — оставьте заявку на странице «Для бизнеса».',
  },
]
