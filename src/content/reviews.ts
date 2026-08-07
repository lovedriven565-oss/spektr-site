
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
    id: 'minsk-review-3',
    author: 'Марина, домохозяйка',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'generalnaya-uborka',
    datePublished: '2024-09-12',
    ratingValue: 5,
    reviewBody: 'Заказывала генеральную уборку 3-комнатной квартиры перед приездом родителей. Приехали две девушки, отмыли всё — от кухонной вытяжки до плинтусов. Даже за холодильником помыли, о чём я и не просила. Цена совпала с той, что назвали на сайте.',
  },
  {
    id: 'minsk-review-4',
    author: 'Дмитрий, владелец квартиры',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'generalnaya-uborka',
    datePublished: '2025-01-20',
    ratingValue: 4,
    reviewBody: 'Генеральная уборка после долгой зимы — стены, окна, санузел. В целом хорошо, но люстры пришлось домывать самому, забыл уточнить, что это отдельная услуга. В остальном бригада аккуратная, приехали в срок.',
  },
  {
    id: 'minsk-review-5',
    author: 'Виктория, дизайнер интерьеров',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'uborka-posle-stroitelstva',
    datePublished: '2024-11-05',
    ratingValue: 5,
    reviewBody: 'Сдавала клиенту квартиру после ремонта, сроки жёсткие. Бригада «Спектр» приехала на следующий день, за один день убрали всю цементную пыль и плёнку с окон. Паркет не поцарапали — переживала за это больше всего.',
  },
  {
    id: 'minsk-review-6',
    author: 'Павел, частный застройщик',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'myte-okon-i-vitrin',
    datePublished: '2024-10-02',
    ratingValue: 5,
    reviewBody: 'Мыли окна в доме после стройки — 14 окон и балконная дверь в пол. Без разводов, рамы отчистили от штукатурки. Ребята привезли своё оборудование, ничего от меня не потребовалось.',
  },
  {
    id: 'minsk-review-7',
    author: 'Наталья, владелица квартиры',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'myte-okon-i-vitrin',
    datePublished: '2025-03-18',
    ratingValue: 5,
    reviewBody: 'Сезонная мойка окон в квартире на 9 этаже, с двух сторон. Приехали точно в назначенное время, окна теперь как будто их и нет. Цена не изменилась по сравнению с той, что рассчитали по телефону.',
  },
  {
    id: 'grodno-review-2',
    author: 'Игорь, администратор магазина',
    location: 'Гродно',
    locationSlug: 'grodno',
    serviceSlug: 'myte-okon-i-vitrin',
    datePublished: '2024-08-27',
    ratingValue: 4,
    reviewBody: 'Заказывали мойку витрин магазина в ТЦ. Сделали быстро, в нерабочие часы, покупателям не мешали. Единственное — хотелось бы более точное окно приезда, ждали дольше оговоренного на полчаса.',
  },
  {
    id: 'brest-review-2',
    author: 'Татьяна, владелица салона красоты',
    location: 'Брест',
    locationSlug: 'brest',
    serviceSlug: 'generalnaya-uborka',
    datePublished: '2025-05-14',
    ratingValue: 5,
    reviewBody: 'Генеральная уборка салона перед открытием после отпуска. Отмыли зеркала без разводов, продезинфицировали рабочие места, вытяжку на мойке головы отдельно почистили. Клиенты в первый день заметили, что пахнет свежестью, а не химией — то что нужно для салона.',
  },
  {
    id: 'minsk-review-8',
    author: 'Артём, арендатор квартиры',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'generalnaya-uborka',
    datePublished: '2025-06-30',
    ratingValue: 4,
    reviewBody: 'Заказал генеральную уборку перед заселением в съёмную квартиру — предыдущие жильцы оставили жирную кухню и известковый налёт в ванной. Кухню отмыли отлично, а вот угол за стиральной машиной пропустили, пришлось напомнить менеджеру, чтобы прислали бригаду доделать бесплатно.',
  },
  {
    id: 'gomel-review-2',
    author: 'Виталий, начальник участка',
    location: 'Гомель',
    locationSlug: 'gomel',
    serviceSlug: 'uborka-posle-stroitelstva',
    datePublished: '2025-02-11',
    ratingValue: 5,
    reviewBody: 'Сдавали складской пристрой после строительных работ — бетонная пыль, остатки упаковки, следы от техники на полу. Бригада приехала с промышленными пылесосами, за смену привели помещение в порядок к приёмке от заказчика. Работали аккуратно, ничего не повредили из стеллажей.',
  },
  {
    id: 'minsk-review-9',
    author: 'Кристина, риелтор',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'uborka-posle-stroitelstva',
    datePublished: '2025-04-03',
    ratingValue: 5,
    reviewBody: 'Готовила квартиру к показам после ремонта у собственника — сроки были в тот же день. Спектр приехал утром, к обеду убрали всю строительную пыль, отмыли подоконники и плитку в ванной. Покупатели пришли к 17:00 и квартира выглядела так, будто в ней уже живут.',
  },
  {
    id: 'brest-review-3',
    author: 'Сергей, владелец кофейни',
    location: 'Брест',
    locationSlug: 'brest',
    serviceSlug: 'myte-okon-i-vitrin',
    datePublished: '2025-03-22',
    ratingValue: 5,
    reviewBody: 'Витрины кофейни выходят на солнечную сторону, разводы были видны каждому проходящему. Заказал мойку с двух сторон — сделали до открытия, в 7 утра, никого не отвлекали. Стекло теперь действительно прозрачное, а не мутное, как раньше пытались отмыть сами.',
  },
  {
    id: 'minsk-review-10',
    author: 'Ольга, жительница многоквартирного дома',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'myte-okon-i-vitrin',
    datePublished: '2025-07-09',
    ratingValue: 4,
    reviewBody: 'Сезонная мойка окон на 5 этаже, 3 окна и балконный блок. Мойщик приехал со своей стремянкой и всем инвентарём, справился за полтора часа. Разводов нет, но забыли протереть подоконники снаружи — попросила доделать, отреагировали быстро и без спора.',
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
