import type { LucideIcon } from 'lucide-react'
import { Home, Hammer, Sparkles, AppWindow, Smartphone } from 'lucide-react'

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
    id: 'a1-special',
    tag: 'apartments',
    icon: Smartphone,
    title: 'Скидка −15% для абонентов А1',
    discount: '−15%',
    description:
      'Эксклюзивная скидка на генеральную уборку квартир и химчистку мягкой мебели для пользователей сети А1 по промокоду A1SPEKTR.',
    terms: 'Действует при заказе от 200 BYN по промокоду A1SPEKTR. Не суммируется с другими акциями и спецпредложениями сайта.',
    ctaLabel: 'Активировать −15%',
    serviceSlug: 'generalnaya-uborka',
    imageUrl: '/images/Generalnaya-glavnaya.webp',
    imageAlt: 'Скидка на генеральную уборку и химчистку для абонентов А1',
  },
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
    imageUrl: '/images/moika-okon-posle.webp',
    imageAlt: 'Мойка окон — чистые окна после профессиональной мойки',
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
    q: 'Можно ли объединить несколько акций или применить промокод А1 с другими скидками?',
    a: 'Акции и промокоды не суммируются. Специальная скидка −15% для абонентов А1 по промокоду A1SPEKTR действует отдельно и не объединяется с подарками или другими спецпредложениями. Вы всегда можете выбрать вариант с максимальной выгодой.',
  },
  {
    q: 'Как воспользоваться скидкой для абонентов А1 по промокоду A1SPEKTR?',
    a: 'Нажмите «Активировать −15%» на карточке акции или укажите промокод A1SPEKTR в поле заявки на сайте. Также вы можете назвать промокод менеджеру по телефону. Скидка −15% применится при заказе от 200 BYN.',
  },
  {
    q: 'Как получить скидку по стандартным акциям — нужен ли промокод?',
    a: 'Для большинства базовых акций промокод не требуется — достаточно оставить заявку с этой страницы или назвать акцию менеджеру при согласовании заказа.',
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
