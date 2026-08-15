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
  // --- Уборка офисов на контракте (B2B) ---
  {
    id: 'minsk-review-1',
    author: 'Ольга, HR-менеджер, IT-компания',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'uborka-ofisov-na-kontrakte',
    datePublished: '2024-09-15',
    ratingValue: 5,
    reviewBody: 'Работаем со «Спектр-Клининг» уже год. Всегда вовремя, чисто, никаких нареканий. Менеджер на связи, все вопросы решаются оперативно. Наш офис в центре Минска сияет чистотой!',
  },
  {
    id: 'minsk-b2b-2',
    author: 'Алексей, административный директор',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'uborka-ofisov-na-kontrakte',
    datePublished: '2024-11-20',
    ratingValue: 5,
    reviewBody: 'Искали постоянного подрядчика для офиса 320 кв.м на проспекте Дзержинского. Спектр закрепил ночную бригаду: приезжают к 21:00, к утру всё блестит. Условия прозрачные, договор четкий, безналичный расчёт без НДС.',
  },
  {
    id: 'minsk-b2b-3',
    author: 'Евгений, руководитель филиала',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'uborka-ofisov-na-kontrakte',
    datePublished: '2025-01-14',
    ratingValue: 4,
    reviewBody: 'Ставлю твердую четверку с плюсом: был один раз перенос времени из-за пробки на МКАДе, но менеджер заранее предупредил и добавил человека в бригаду, так что закончили даже раньше графика.',
  },
  {
    id: 'grodno-b2b-1',
    author: 'Андрей, управляющий коворкингом',
    location: 'Гродно',
    locationSlug: 'grodno',
    serviceSlug: 'uborka-ofisov-na-kontrakte',
    datePublished: '2025-02-18',
    ratingValue: 5,
    reviewBody: 'Ежедневная уборка двух этажей коворкинга. Идеальная чистота санузлов и кухни, резиденты довольны. Все расходники привозят сами.',
  },
  {
    id: 'brest-b2b-1',
    author: 'Кирилл, директор филиала',
    location: 'Брест',
    locationSlug: 'brest',
    serviceSlug: 'uborka-ofisov-na-kontrakte',
    datePublished: '2025-03-25',
    ratingValue: 5,
    reviewBody: 'Заключили годовой контракт на обслуживание офисного центра. Контроль по чек-листам работает как часы, менеджер всегда на связи.',
  },

  // --- Мойка магазинов и витрин ---
  {
    id: 'gomel-review-1',
    author: 'Иван Петрович, директор магазина',
    location: 'Гомель',
    locationSlug: 'gomel',
    serviceSlug: 'moyka-magazinov',
    datePublished: '2024-10-01',
    ratingValue: 5,
    reviewBody: 'Заказывали мойку витрин и зала после зимы. Отличный результат! Вся соль и грязь убраны, витрины блестят. Приятно, что в Гомеле появился сервис такого уровня.',
  },
  {
    id: 'minsk-shop-1',
    author: 'Денис, управляющий бутиком',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'moyka-magazinov',
    datePublished: '2025-01-22',
    ratingValue: 5,
    reviewBody: 'Мойка панорамного остекления магазина в ТЦ Galleria Minsk. Сделали ранним утром до открытия, аккуратно, без капель на витринах.',
  },
  {
    id: 'minsk-shop-2',
    author: 'Светлана, администратор супермаркета',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'moyka-magazinov',
    datePublished: '2025-03-11',
    ratingValue: 4,
    reviewBody: 'Мыли входную группу и внутреннее остекление. Качество отличное, но хотелось бы более узкий интервал прибытия бригады.',
  },
  {
    id: 'brest-shop-1',
    author: 'Олег, владелец торговой галереи',
    location: 'Брест',
    locationSlug: 'brest',
    serviceSlug: 'moyka-magazinov',
    datePublished: '2025-04-05',
    ratingValue: 5,
    reviewBody: 'Регулярная мойка остекления и торговых залов. Работают быстро, профессиональный инвентарь Unger и Karcher, ни одного развода.',
  },

  // --- Уборка после ремонта и строительства ---
  {
    id: 'brest-review-1',
    author: 'Анастасия, владелица квартиры',
    location: 'Брест',
    locationSlug: 'brest',
    serviceSlug: 'uborka-posle-stroitelstva',
    datePublished: '2024-09-10',
    ratingValue: 5,
    reviewBody: 'Огромное спасибо за уборку после ремонта! Думала, никогда не отмою эту строительную пыль. Ребята справились за один день, квартира была идеально чистой. Рекомендую всем в Бресте!',
  },
  {
    id: 'minsk-review-2',
    author: 'Сергей, прораб',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'uborka-posle-stroitelstva',
    datePublished: '2024-10-22',
    ratingValue: 4,
    reviewBody: 'Сдавали объект в ЖК «Минск Мир». Заказали послестроительную уборку. Сделали хорошо, но задержались на 2 часа от оговоренного срока из-за сильного загрязнения плитки. Качеством доволен.',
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
    id: 'gomel-review-2',
    author: 'Виталий, начальник участка',
    location: 'Гомель',
    locationSlug: 'gomel',
    serviceSlug: 'uborka-posle-stroitelstva',
    datePublished: '2025-02-11',
    ratingValue: 5,
    reviewBody: 'Сдавали складской пристрой после строительных работ — бетонная пыль, остатки упаковки, следы от техники на полу. Бригада приехала с промышленными пылесосами, за смену привели помещение в порядок к приёмке от заказчика.',
  },
  {
    id: 'minsk-review-9',
    author: 'Кристина, риелтор',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'uborka-posle-stroitelstva',
    datePublished: '2025-04-03',
    ratingValue: 5,
    reviewBody: 'Готовила квартиру к показам после ремонта у собственника — сроки были в тот же день. Спектр приехал утром, к обеду убрали всю строительную пыль, отмыли подоконники и плитку в ванной. Покупатели пришли к 17:00 и квартира выглядела превосходно.',
  },
  {
    id: 'minsk-review-post-6',
    author: 'Илья, владелец квартиры 74 кв.м',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'uborka-posle-stroitelstva',
    datePublished: '2025-04-20',
    ratingValue: 5,
    reviewBody: 'Строительную пыль невозможно вымыть бытовым пылесосом — летает по кругу. Бригада за один день вычистила даже пазы дверей и радиаторы внутри. Плитку от затирки отмыли без царапин.',
  },

  // --- Генеральная уборка ---
  {
    id: 'grodno-review-1',
    author: 'Елена, управляющая рестораном',
    location: 'Гродно',
    locationSlug: 'grodno',
    serviceSlug: 'generalnaya-uborka',
    datePublished: '2024-09-28',
    ratingValue: 5,
    reviewBody: 'Проводили генеральную уборку кухни и зала. Результат превзошел ожидания. Все блестит, запахи свежие. Будем обращаться на регулярной основе.',
  },
  {
    id: 'minsk-review-3',
    author: 'Марина, домохозяйка',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'generalnaya-uborka',
    datePublished: '2024-10-12',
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
    id: 'brest-review-2',
    author: 'Татьяна, владелица салона красоты',
    location: 'Брест',
    locationSlug: 'brest',
    serviceSlug: 'generalnaya-uborka',
    datePublished: '2025-02-14',
    ratingValue: 5,
    reviewBody: 'Генеральная уборка салона перед открытием после отпуска. Отмыли зеркала без разводов, продезинфицировали рабочие места, вытяжку отдельно почистили. Приятный ненавязчивый запах свежести.',
  },
  {
    id: 'minsk-review-8',
    author: 'Артём, арендатор квартиры',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'generalnaya-uborka',
    datePublished: '2025-03-10',
    ratingValue: 4,
    reviewBody: 'Заказал генеральную уборку перед заселением в съёмную квартиру — жирная кухня и известковый налёт в ванной. Кухню отмыли отлично, а вот угол за стиральной машиной пропустили, но по звонку менеджеру оперативно приехали и бесплатно устранили.',
  },
  {
    id: 'minsk-gen-6',
    author: 'Марина, Колодищи',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'generalnaya-uborka',
    datePublished: '2025-03-28',
    ratingValue: 5,
    reviewBody: 'Генеральная уборка загородного дома 210 кв.м. Высокие потолки, второй свет, много остекления. Приехали со своим оборудованием и стремянками, за день привели дом в идеальное состояние.',
  },
  {
    id: 'minsk-gen-7',
    author: 'Екатерина, ЖК «Минск Мир»',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'generalnaya-uborka',
    datePublished: '2025-04-15',
    ratingValue: 5,
    reviewBody: 'Очень тщательная уборка двушки: вымыли духовой шкаф, микроволновку изнутри, отмыли плитку в санузле от водного камня. Клинеры вежливые и пунктуальные.',
  },
  {
    id: 'gomel-gen-1',
    author: 'Анна, хозяйка дома',
    location: 'Гомель',
    locationSlug: 'gomel',
    serviceSlug: 'generalnaya-uborka',
    datePublished: '2025-04-29',
    ratingValue: 5,
    reviewBody: 'Заказывала весеннюю генеральную уборку. Окна блестят, швы плитки как новые, мебель освежили. Очень довольна качеством сервиса.',
  },

  // --- Мытье окон и витрин ---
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
    datePublished: '2024-11-27',
    ratingValue: 4,
    reviewBody: 'Заказывали мойку витрин магазина в ТЦ. Сделали быстро, в нерабочие часы, покупателям не мешали. Единственное — хотелось бы более точное окно приезда, ждали дольше оговоренного на 20 минут.',
  },
  {
    id: 'brest-review-3',
    author: 'Сергей, владелец кофейни',
    location: 'Брест',
    locationSlug: 'brest',
    serviceSlug: 'myte-okon-i-vitrin',
    datePublished: '2025-03-22',
    ratingValue: 5,
    reviewBody: 'Витрины кофейни выходят на солнечную сторону, разводы были видны каждому проходящему. Заказал мойку с двух сторон — сделали до открытия, в 7 утра, никого не отвлекали. Стекло теперь действительно прозрачное.',
  },
  {
    id: 'minsk-review-10',
    author: 'Ольга, жительница многоквартирного дома',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'myte-okon-i-vitrin',
    datePublished: '2025-04-09',
    ratingValue: 4,
    reviewBody: 'Сезонная мойка окон на 5 этаже, 3 окна и балконный блок. Мойщик приехал со своей стремянкой и всем инвентарём, справился за полтора часа. Разводов нет, но забыли протереть подоконники снаружи — попросила доделать, отреагировали быстро и без спора.',
  },
  {
    id: 'minsk-win-6',
    author: 'Владимир, 16 этаж',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'myte-okon-i-vitrin',
    datePublished: '2025-04-18',
    ratingValue: 5,
    reviewBody: 'Панорамное остекление балкона в пол на высоком этаже. Клинеры работали с телескопическими штангами и спец-склизами. Никаких подтеков, стыки и резинки идеально чистые.',
  },
  {
    id: 'minsk-win-7',
    author: 'Валерий, автосалон',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'myte-okon-i-vitrin',
    datePublished: '2025-05-02',
    ratingValue: 5,
    reviewBody: 'Мойка фасадного остекления шоурума 180 м². Очистили от уличной дорожной пыли и налета. Работа выполнена четко по договору и акту.',
  },
  {
    id: 'gomel-win-1',
    author: 'Татьяна, фотостудия',
    location: 'Гомель',
    locationSlug: 'gomel',
    serviceSlug: 'myte-okon-i-vitrin',
    datePublished: '2025-05-12',
    ratingValue: 5,
    reviewBody: 'Для фотостудии идеальные чистые окна с естественным светом — главный рабочий инструмент. Отмыли огромные 3-метровые окна без малейших разводов.',
  },

  // --- Химчистка мебели, диванов, матрасов ---
  {
    id: 'minsk-chem-1',
    author: 'Татьяна, владелица квартиры',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'himchistka-mebeli',
    datePublished: '2024-10-14',
    ratingValue: 5,
    reviewBody: 'Заказывала химчистку углового дивана и двух кресел после квартирантов. Убрали засаленность и следы от кофе, ткань стала мягкой и свежей. Запаха химии не осталось уже к вечеру.',
  },
  {
    id: 'minsk-chem-2',
    author: 'Наталья, молодая мама',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'himchistka-mebeli',
    datePublished: '2025-01-12',
    ratingValue: 5,
    reviewBody: 'Спасли светлый велюровый диван после детского праздника (сок, фломастеры). Мастер протестировал химию, работал бережно экстрактором. Диван как из салона.',
  },
  {
    id: 'minsk-chem-3',
    author: 'Роман, владелец студии',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'himchistka-mebeli',
    datePublished: '2025-02-24',
    ratingValue: 4,
    reviewBody: 'Чистили тканевый диван и стулья. Качество работы отличное, но диван сох чуть дольше обещанного (около 8 часов вместо 5 из-за влажности). В остальном супер.',
  },
  {
    id: 'brest-chem-1',
    author: 'Алёна, Брест',
    location: 'Брест',
    locationSlug: 'brest',
    serviceSlug: 'himchistka-mebeli',
    datePublished: '2025-03-15',
    ratingValue: 5,
    reviewBody: 'Чистили мягкую мебель в гостиной. Быстро, аккуратно, мастер подробно объяснил, как ухаживать за обивкой. Результатом очень довольна.',
  },
  {
    id: 'minsk-div-1',
    author: 'Михаил, Минск',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'himchistka-divanov',
    datePublished: '2025-02-10',
    ratingValue: 5,
    reviewBody: 'Прямой диван 3 метра с шениловой обивкой. Были въевшиеся пятна от чая и засаленные подлокотники. Вывели на 100%, цвет стал ярким и насыщенным.',
  },
  {
    id: 'minsk-div-2',
    author: 'Дарья, Минск',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'himchistka-divanov',
    datePublished: '2025-03-04',
    ratingValue: 5,
    reviewBody: 'Чистили модульный диван. Мастер приехал вовремя с мощным пылесосом и экстрактором Santoemma. Сделал быстро, аккуратно, вокруг ничего не забрызгал.',
  },
  {
    id: 'minsk-div-3',
    author: 'Константин, Минск',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'himchistka-divanov',
    datePublished: '2025-04-11',
    ratingValue: 4,
    reviewBody: 'Диван очистили отлично, старое пятно от вина ушло почти без следа (осталась еле заметная тень, о чем мастер сразу честно предупредил). Честный и качественный сервис.',
  },
  {
    id: 'minsk-div-4',
    author: 'Виктория, Минск',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'himchistka-divanov',
    datePublished: '2025-05-06',
    ratingValue: 5,
    reviewBody: 'Заказывали глубокую чистку углового дивана с антибактериальной обработкой. Отмыли засаленные подлокотники и следы от собаки. Выглядит как новый!',
  },
  {
    id: 'minsk-mat-1',
    author: 'Елена, Минск',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'himchistka-matrasov',
    datePublished: '2025-03-01',
    ratingValue: 5,
    reviewBody: 'Двуспальный ортопедический матрас 180х200. Убрали разводы и провели антибактериальную обработку паром. Матрас свежий, чистый, спать одно удовольствие.',
  },
  {
    id: 'minsk-mat-2',
    author: 'Надежда, Минск',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'himchistka-matrasov',
    datePublished: '2025-04-19',
    ratingValue: 5,
    reviewBody: 'Чистили два детских матраса. Использовали гипоаллергенную химию Kiehl без резкого запаха. Высохли за 4 часа.',
  },

  // --- Химчистка ковров ---
  {
    id: 'minsk-kov-1',
    author: 'Наталья, Колодищи',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'himchistka-kovrov',
    datePublished: '2025-01-12',
    ratingValue: 5,
    reviewBody: 'Заказывала химчистку светлого шерстяного ковра с длинным ворсом, на который ребенок пролил чернила. Мастер предупредил о сложности, но сделал невозможное — пятно ушло полностью!',
  },
  {
    id: 'minsk-kov-2',
    author: 'Игорь, Минск',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'himchistka-kovrov',
    datePublished: '2025-02-28',
    ratingValue: 5,
    reviewBody: 'Чистка офисного ковролина 120 кв.м роторной машиной. Проходимость высокая, было много серых протоптанных дорожек. После чистки ковролин как новый.',
  },
  {
    id: 'brest-kov-1',
    author: 'Светлана, Брест',
    location: 'Брест',
    locationSlug: 'brest',
    serviceSlug: 'himchistka-kovrov',
    datePublished: '2025-03-30',
    ratingValue: 4,
    reviewBody: 'Ковер в гостиной очистили качественно, подняли примятый ворс. Небольшая заминка по времени выезда, но результат отличный.',
  },
  {
    id: 'gomel-kov-1',
    author: 'Виктор, Гомель',
    location: 'Гомель',
    locationSlug: 'gomel',
    serviceSlug: 'himchistka-kovrov',
    datePublished: '2025-04-22',
    ratingValue: 5,
    reviewBody: 'Глубокая экстракторная чистка двух ковров. Вся пыль и шерсть домашних животных вычищена до основания ворса.',
  },

  // --- Уборка квартир и коттеджей ---
  {
    id: 'minsk-kv-1',
    author: 'Юлия, Минск-Мир',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'uborka-kvartir',
    datePublished: '2025-02-05',
    ratingValue: 5,
    reviewBody: 'Регулярно заказываю поддерживающую уборку квартиры раз в 2 недели. Всегда одна и та же проверенная клинер, убирает быстро и на совесть.',
  },
  {
    id: 'minsk-kv-2',
    author: 'Максим, Новая Боровая',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'uborka-kvartir',
    datePublished: '2025-03-17',
    ratingValue: 5,
    reviewBody: 'Уборка евродвушки после вечеринки. Справились за 3 часа: кухня, сантехника, полы — идеальный порядок.',
  },
  {
    id: 'minsk-kv-3',
    author: 'Анна, Минск',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'uborka-kvartir',
    datePublished: '2025-04-08',
    ratingValue: 4,
    reviewBody: 'Хорошая качественная уборка. Небольшое замечание по зеркалу в прихожей (остался легкий след от тряпки), но быстро перетерли на месте.',
  },
  {
    id: 'minsk-kv-4',
    author: 'Сергей, Уручье',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'uborka-kvartir',
    datePublished: '2025-05-04',
    ratingValue: 5,
    reviewBody: 'Заказывал уборку перед выпиской жены из роддома. Все пропылесосили, вымыли полы, протерли пыль со всех шкафов и полок. Никакого запаха химии, идеальная чистота.',
  },
  {
    id: 'minsk-kot-1',
    author: 'Марина, Колодищи',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'uborka-kottedzhej',
    datePublished: '2024-11-18',
    ratingValue: 5,
    reviewBody: 'Уборка коттеджа 250 кв.м перед Новым годом. Бригада из 4 человек справилась за полный рабочий день. Все санузлы, лестница, кухня — сияют.',
  },
  {
    id: 'minsk-kot-2',
    author: 'Александр, Раубичи',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'uborka-kottedzhej',
    datePublished: '2025-02-15',
    ratingValue: 5,
    reviewBody: 'Комплексная уборка дома после зимы: мойка панорамных окон, очистка террасы, влажная уборка всех комнат. Работа на высшем уровне.',
  },
  {
    id: 'minsk-kot-3',
    author: 'Вероника, Заславль',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'uborka-kottedzhej',
    datePublished: '2025-03-20',
    ratingValue: 4,
    reviewBody: 'Дом большой, 3 этажа. Бригада работала добросовестно. Единственное — на третьем этаже в гардеробной протерли не все полки, но исправили по первой просьбе.',
  },
  {
    id: 'minsk-kot-4',
    author: 'Юрий, Дроздово',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'uborka-kottedzhej',
    datePublished: '2025-04-25',
    ratingValue: 5,
    reviewBody: 'Отличный сервис для загородных домов. Своя химия, мощные пылесосы, стремянки. Приятно иметь дело с профессионалами.',
  },

  // --- Склады, паркинги, спец-клининг ---
  {
    id: 'minsk-skl-1',
    author: 'Ольга Владимировна, зам. директора по АХЧ',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'uborka-skladov',
    datePublished: '2024-11-08',
    ratingValue: 5,
    reviewBody: 'Нужно было оперативно привести в порядок складскую зону перед аудитом. Площадь большая, сроки поджимали. Спектр отработал на отлично: привезли роторные машины, быстро убрали всю въевшуюся масляную грязь.',
  },
  {
    id: 'minsk-skl-2',
    author: 'Андрей, начальник склада',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'uborka-skladov',
    datePublished: '2025-03-14',
    ratingValue: 5,
    reviewBody: 'Генеральная уборка логистического комплекса 1800 кв.м. Обеспыливание металлоконструкций, мойка полов поломоечными машинами. Сдали в срок без замечаний.',
  },
  {
    id: 'minsk-park-1',
    author: 'Максим, главный инженер паркинга',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'uborka-parkingov',
    datePublished: '2025-02-19',
    ratingValue: 5,
    reviewBody: 'Сезонная уборка подземного двухуровневого паркинга после зимы. Смыли всю соль, песок и следы шин с полимерного пола. Профессиональная техника Tennant.',
  },
  {
    id: 'minsk-floor-1',
    author: 'Владислав, начальник производства',
    location: 'Минск',
    locationSlug: 'minsk',
    serviceSlug: 'mehanizirovannaya-uborka-polov',
    datePublished: '2025-03-27',
    ratingValue: 5,
    reviewBody: 'Глубокая механизированная роторная чистка бетонных и топпинговых полов цеха. Удалили застарелые технические загрязнения, пол блестит.',
  },
]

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
 * Single source of truth for the sitewide rating/review-count claim.
 * Computed from the real review dataset above so the number shown in the
 * hero trust badge, llms.txt and the LocalBusiness schema can never drift
 * apart or overstate what's actually documented on the site.
 */
export function getGlobalReviewStats(): { ratingValue: string; reviewCount: number } {
  const reviewCount = reviews.length
  const ratingValue = (reviews.reduce((sum, r) => sum + r.ratingValue, 0) / reviewCount).toFixed(1)
  return { ratingValue, reviewCount }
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
