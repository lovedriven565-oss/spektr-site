
// Data store for reviews
// This structure is designed to be easily converted to JSON-LD for SEO

export interface Review {
  id: string
  author: string // Имя автора
  location: string // Город или район, откуда автор
  locationSlug: string // Слаг для фильтрации
  serviceSlug: string // Слаг услуги, которую оценивают
  datePublished: string // Формат YYYY-MM-DD
  ratingValue: number // Оценка от 1 до 5
  reviewBody: string // Текст отзыва
}

export const reviews: Review[] = [
  {
    id: 'minsk-review-1',
    author: 'Ольга, HR-менеджер, IT-компания',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'uborka-ofisov-na-kontrakte',
    datePublished: '2024-03-15',
    ratingValue: 5,
    reviewBody: 'Работаем со «Спектр-Клининг» уже год. Всегда вовремя, чисто, никаких нареканий. Менеджер на связи, все вопросы решаются оперативно. Наш офис в центре Минска сияет чистотой!',
  },
  {
    id: 'gomel-review-1',
    author: 'Иван Петрович, директор магазина',
    location: 'Гомель',
    locationSlug: 'gomel',
    serviceSlug: 'moyka-magazinov',
    datePublished: '2024-04-01',
    ratingValue: 5,
    reviewBody: 'Заказывали мойку витрин и зала после зимы. Отличный результат! Вся соль и грязь убраны, витрины блестят. Приятно, что в Гомеле появился сервис такого уровня.',
  },
  {
    id: 'brest-review-1',
    author: 'Анастасия, владелица квартиры',
    location: 'Брест',
    locationSlug: 'brest',
    serviceSlug: 'uborka-posle-stroitelstva',
    datePublished: '2024-05-10',
    ratingValue: 5,
    reviewBody: 'Огромное спасибо за уборку после ремонта! Думала, никогда не отмою эту строительную пыль. Ребята справились за один день, квартира была идеально чистой. Рекомендую всем в Бресте!',
  },
  {
    id: 'minsk-review-2',
    author: 'Сергей, прораб',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'uborka-posle-stroitelstva',
    datePublished: '2024-04-22',
    ratingValue: 4,
    reviewBody: 'Сдавали объект в ЖК «Минск Мир». Заказали послестроительную уборку. Сделали хорошо, но задержались на 3 часа от оговоренного срока. В целом, качеством доволен, но со временем нужно быть пунктуальнее.',
  },
  {
    id: 'grodno-review-1',
    author: 'Елена, управляющая рестораном',
    location: 'Гродно',
    locationSlug: 'grodno',
    serviceSlug: 'generalnaya-uborka',
    datePublished: '2024-03-28',
    ratingValue: 5,
    reviewBody: 'Проводили генеральную уборку кухни и зала. Результат превзошел ожидания. Все блестит, запахи свежие. Будем обращаться на регулярной основе.',
  },
  {
    id: 'vitebsk-review-1',
    author: 'Екатерина, офис-менеджер',
    location: 'Витебск',
    locationSlug: 'vitebsk',
    serviceSlug: 'uborka-ofisov-na-kontrakte',
    datePublished: '2024-05-20',
    ratingValue: 5,
    reviewBody: 'Наконец-то и в Витебске появился достойный клининг! Перепробовали несколько компаний для уборки нашего офиса, но всегда что-то было не так. Со «Спектр-Клининг» работаем уже третий месяц, полет нормальный. Чисто, аккуратно, персонал вежливый. Рекомендую.',
  },
  {
    id: 'mogilev-review-1',
    author: 'Андрей, владелец кофейни',
    location: 'Могилев',
    locationSlug: 'mogilev',
    serviceSlug: 'moyka-okon',
    datePublished: '2024-05-18',
    ratingValue: 5,
    reviewBody: 'Заказывал мойку окон и фасада кофейни в центре Могилева. Сделали все быстро и качественно. Окна просто сияют, даже в пасмурную погоду в помещении стало светлее. Спасибо за отличную работу!',
  },
  {
    id: 'minsk-review-3',
    author: 'Семья Новиковых',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'uborka-posle-stroitelstva',
    datePublished: '2024-05-12',
    ratingValue: 5,
    reviewBody: 'Хотим выразить благодарность команде «Спектр-Клининг» за помощь в уборке нашей новой квартиры в Новой Боровой. После строителей был полный хаос: пыль, остатки клея, пятна краски. Ребята приехали со своим оборудованием и за день привели все в идеальный порядок. Мы были в восторге! Можно было сразу завозить мебель. Это стоит своих денег.',
  },
  {
    id: 'minsk-review-4',
    author: 'Анна',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'generalnaya-uborka',
    datePublished: '2024-05-28',
    ratingValue: 5,
    reviewBody: 'Отличная работа! Все блестит, спасибо!',
  },
  {
    id: 'minsk-rayon-review-1',
    author: 'Петр',
    location: 'Минский район',
    locationSlug: 'minsk',
    serviceSlug: 'uborka-domov-kottedzhey',
    datePublished: '2024-05-25',
    ratingValue: 5,
    reviewBody: 'Очень доволен качеством уборки. Рекомендую.',
  },
];

/**
 * Fetches reviews, optionally filtered by location and/or service
 */
export function getReviews(filters: { locationSlug?: string; serviceSlug?: string } = {}): Review[] {
  return reviews.filter(review => {
    const locationMatch = filters.locationSlug ? review.locationSlug === filters.locationSlug : true;
    const serviceMatch = filters.serviceSlug ? review.serviceSlug === filters.serviceSlug : true;
    return locationMatch && serviceMatch;
  });
}

/**
 * Gets all reviews for a specific location, falling back to service-generic reviews if none exist.
 * This ensures that even new locations have some relevant reviews to show.
 */
export function getReviewsForPage(locationSlug: string, serviceSlug: string): Review[] {
  const locationSpecificReviews = getReviews({ locationSlug, serviceSlug });
  if (locationSpecificReviews.length > 0) {
    return locationSpecificReviews;
  }

  const anyLocationForService = getReviews({ serviceSlug });
  if (anyLocationForService.length > 0) {
    return anyLocationForService;
  }

  return [];
}
