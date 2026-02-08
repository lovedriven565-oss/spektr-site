export const siteConfig = {
  name: 'SPEKTR',
  description: 'Профессиональный клининг коммерческой недвижимости в Минске — аудит за 24ч, фото-отчёты, мат. ответственность по договору.',
  stats: {
    area: '150 000+ м²',
    experience: '7+',
    clients: '350+',
  },
  telegram: 'https://t.me/spektr_clean',
}

export const contacts = {
  phone: '+375 29 186-98-88',
  email: 'info@spectrclean.by',
  location: 'Минск и Минский район (область — по согласованию)',
}

export const navigation = [
  { name: 'Главная', path: '/' },
  { name: 'Услуги', path: '/services' },
  { name: 'Цены', path: '/prices' },
  { name: 'Специализации', path: '/specialization' },
  { name: 'Как мы работаем', path: '/how' },
  { name: 'Примеры работ', path: '/portfolio' },
  { name: 'Тендерный кит', path: '/procurement' },
  { name: 'Для физлиц', path: '/private' },
]

export const hero = {
  title: 'Чистота вашего объекта — под контролем',
  subtitle: 'Профессиональный клининг коммерческой недвижимости в Минске. Аудит объекта за 24 часа, прозрачные цены, фото-отчёты и материальная ответственность по договору.',
  cta1: {
    text: 'Получить расчёт бесплатно',
    path: '/quote',
  },
  cta2: {
    text: 'Бесплатный аудит объекта → 24ч',
    path: '/quote',
  },
}

export const homeBlocks = {
  contract: {
    title: 'Контракт (SLA)',
    description: 'Ежедневный клининг от 3.80 BYN/м² — персонал, химия и менеджер объекта включены. Без скрытых доплат.',
    icon: 'ClipboardCheck',
  },
  projects: {
    title: 'Проекты',
    description: 'Генеральная и послестроительная уборка с гарантией результата. Выезд бригады — в течение 48 часов.',
    icon: 'CalendarRange',
  },
  trust: {
    title: 'Гарантия и контроль',
    description: 'Материальная ответственность по договору. Тестируем химию перед началом работ, контролируем результат по чек-листам и фото-отчётам.',
    icon: 'Shield',
  },
  private: {
    title: 'Частным клиентам',
    description: 'Премиальный стандарт SPEKTR для вашего дома. Выездная бригада для генеральной уборки и химчистки.',
    icon: 'Home',
    path: '/private',
  },
}

export const specializations = [
  {
    id: 'food',
    title: 'Пищевые цеха',
    description: 'HACCP-подход, цветовая кодировка, медкнижки (если требует режим объекта).',
    icon: 'Utensils',
  },
  {
    id: 'server',
    title: 'Серверные помещения',
    description: 'ПИЛОТ, HEPA H14 (при необходимости), сухие методы, без отключения стоек/серверов (граница работ).',
    icon: 'Server',
  },
  {
    id: 'parking',
    title: 'Паркинги',
    description: 'Райдерные машины, Salt Reset (соли), удаление ГСМ, обеспыливание инженерки. Снижаем износ систем вентиляции за счет полного обеспыливания площади.',
    icon: 'Car',
  },
]

export const services = [
  {
    id: 'contract',
    title: 'Контрактная уборка офисов (SLA)',
    description: 'Регулярное обслуживание с фиксированным SLA и контролем качества.',
    detailedDescription: 'Закреплённая бригада, персональный менеджер объекта, ежемесячный отчёт. Замена сотрудника — в течение 24 часов.',
    includes: [
      'Ежедневная уборка по графику',
      'Профессиональная химия и оборудование',
      'Менеджер объекта + фото-отчёты',
      'Материальная ответственность по договору',
    ],
    icon: 'Building',
  },
  {
    id: 'general',
    title: 'Генеральная уборка',
    description: 'Глубокая очистка всех поверхностей и труднодоступных мест.',
    detailedDescription: 'Полный «reset» помещения — от потолка до плинтуса. Идеально перед сдачей объекта или сменой арендатора.',
    includes: [
      'Мойка всех поверхностей включая потолки',
      'Удаление застарелых загрязнений',
      'Чистка вентиляционных решёток',
      'Финальная дезинфекция',
    ],
    icon: 'Sparkles',
  },
  {
    id: 'post-construction',
    title: 'Послестроительная уборка',
    description: 'Удаление строительной пыли, цемента, скотча и других загрязнений.',
    detailedDescription: 'Профессиональное удаление следов ремонта и строительства. Работаем с любыми типами покрытий.',
    includes: [
      'Удаление цементных и штукатурных пятен',
      'Снятие защитных плёнок и скотча',
      'Обеспыливание всех поверхностей',
      'Мойка окон после строительства',
    ],
    icon: 'Hammer',
  },
  {
    id: 'windows',
    title: 'Окна и витрины',
    description: 'Мойка окон, витрин и рекламных конструкций любой сложности.',
    detailedDescription: 'Профессиональная мойка с двух сторон. Работаем со стандартным доступом и на высоте.',
    includes: [
      'Мойка стёкол с двух сторон',
      'Очистка рам и подоконников',
      'Мойка витрин и рекламных вывесок',
      'Удаление атмосферных загрязнений',
    ],
    icon: 'WindowsLogo',
  },
  {
    id: 'floors',
    title: 'Полы (размывка/глубокая чистка)',
    description: 'Роторная чистка и вакуумный сбор загрязнений.',
    detailedDescription: 'Восстановление внешнего вида напольных покрытий профессиональным оборудованием.',
    includes: [
      'Роторная чистка твёрдых покрытий',
      'Вакуумный сбор грязной воды',
      'Нанесение защитных полимеров',
      'Полировка при необходимости',
    ],
    icon: 'FloorPlan',
  },
  {
    id: 'furniture',
    title: 'Химчистка мебели',
    description: 'Глубокая экстракция загрязнений из мягкой мебели и офисных кресел.',
    detailedDescription: 'Возвращаем мебели первоначальный вид. Безопасные средства, подобранные под тип ткани.',
    includes: [
      'Диагностика типа ткани',
      'Подбор безопасной химии',
      'Глубокая экстракция загрязнений',
      'Удаление пятен и запахов',
    ],
    icon: 'Sofa',
  },
  {
    id: 'shops',
    title: 'Мойка магазинов',
    description: 'Комплексная уборка торговых залов, складских и подсобных помещений.',
    detailedDescription: 'Работаем в ночное время или до открытия — без помех для покупателей и персонала.',
    includes: [
      'Мойка торгового зала и витрин',
      'Уборка складских помещений',
      'Чистка входной группы',
      'Уход за напольными покрытиями',
    ],
    icon: 'Store',
  },
  {
    id: 'pool',
    title: 'Чистка бассейнов',
    description: 'Профессиональная чистка чаши, бортиков и прилегающих зон.',
    detailedDescription: 'Удаление известкового налёта, водорослей и биоплёнки. Безопасные средства для всех типов покрытий.',
    includes: [
      'Чистка чаши бассейна',
      'Удаление известкового налёта',
      'Обработка бортиков и сливов',
      'Мойка прилегающих зон',
    ],
    icon: 'Waves',
  },
]

export const prices = {
  disclaimer: 'Минимальная стоимость разового выезда — 200.00 BYN. Ночные работы и работы на высоте рассчитываются с коэффициентом 1.5.',
  note: 'Итоговая стоимость формируется менеджером после проведения аудита объекта и составления технологической карты.',
  items: [
    {
      category: 'B2B Контракт',
      service: 'Ежедневная уборка (SLA)',
      unit: 'м²/мес',
      price: 3.80,
      note: 'Персонал + химия + менеджмент',
    },
    {
      category: 'Проекты',
      service: 'Генеральная уборка',
      unit: 'м²',
      price: 6.00,
      note: 'Глубокий "reset" всех поверхностей',
    },
    {
      category: 'Проекты',
      service: 'Послестроительная уборка',
      unit: 'м²',
      price: 7.00,
      note: 'Удаление строительной пыли, цемента, скотча',
    },
    {
      category: 'Специализация',
      service: 'Клининг серверных (ИТ)',
      unit: 'выезд',
      price: 250.00,
      note: 'Протокол HEPA H14 и антистатик',
    },
    {
      category: 'Специализация',
      service: 'Пищевые цеха (HACCP)',
      unit: 'м²',
      price: 4.50,
      note: 'Химия с допуском, цветовая кодировка',
    },
    {
      category: 'Специализация',
      service: 'Паркинги (маш. мойка)',
      unit: 'м²',
      price: 1.10,
      note: 'Удаление солей, ГСМ, обеспыливание инженерки',
    },
    {
      category: 'Окна и фасады',
      service: 'Мойка окон (сезонная)',
      unit: 'м²',
      price: 3.00,
      note: 'С двух сторон, стандартный доступ',
    },
    {
      category: 'Окна и фасады',
      service: 'Мойка окон (после строя)',
      unit: 'м²',
      price: 6.00,
      note: 'Снятие пленок, очистка рам от цемента',
    },
    {
      category: 'Окна и фасады',
      service: 'Мойка вывесок и рекламы',
      unit: 'шт.',
      price: 85.00,
      note: 'Удаление атмосферных загрязнений',
    },
    {
      category: 'Полы и мебель',
      service: 'Размывка твердых полов',
      unit: 'м²',
      price: 3.50,
      note: 'Роторная чистка + вакуумный сбор',
    },
    {
      category: 'Полы и мебель',
      service: 'Химчистка офисных кресел',
      unit: 'шт.',
      price: 8.00,
      note: 'Глубокая экстракция загрязнений',
    },
    {
      category: 'Розница',
      service: 'Мойка магазинов',
      unit: 'м²',
      price: 1.50,
      note: 'Торговый зал + подсобные помещения',
    },
    {
      category: 'Специализация',
      service: 'Чистка бассейнов',
      unit: 'м²',
      price: 5.00,
      note: 'Чаша, бортики, прилегающие зоны',
    },
  ],
}

export const workProcess = {
  steps: [
    {
      title: 'Заявка',
      description: 'Общение с менеджером объекта (не колл-центр)',
      icon: 'FileText',
    },
    {
      title: 'Аудит 24ч',
      description: 'Оценка покрытий и рисков',
      icon: 'ClipboardCheck',
    },
    {
      title: 'Техкарта',
      description: 'pH химии, методы, периодичность, инвентарь, критерии приемки',
      icon: 'FileStack',
    },
    {
      title: 'Контроль',
      description: 'Фото-отчеты + чек-лист (по пакету SLA)',
      icon: 'CheckCircle',
    },
  ],
  techCardExample: {
    title: 'Пример технологической карты',
    lines: [
      'Объект: Бизнес-центр, 2500м²',
      'Поверхности: Керамогранит (pH 7-8), Стекло (pH 6-7)',
      'Периодичность: Ежедневно, 5/2, утренний режим',
      'Инвентарь: Промаркированный по цветовой схеме',
      'Химия: Для камня и стекла, профессиональная линейка',
      'Критерии приемки: Отсутствие разводов, пыли и отпечатков',
    ],
  },
}

export const procurement = [
  {
    title: 'Карточка предприятия',
    description: 'Юридические данные и УНП компании',
    icon: 'Building',
  },
  {
    title: 'Типовой договор (SLA)',
    description: 'Образец договора с описанием услуг и условий',
    icon: 'FileText',
  },
  {
    title: 'Методология HACCP',
    description: 'Описание подхода к пищевым производствам',
    icon: 'ShieldCheck',
  },
  {
    title: 'Техпаспорт оборудования',
    description: 'Спецификации используемого оборудования',
    icon: 'Settings',
  },
]

export const privateClient = {
  title: 'Премиальный стандарт SPEKTR для вашего дома',
  description: 'Профессиональный клининг с использованием премиальных средств и оборудования для частных клиентов.',
  minPrice: 'от 200 BYN',
  services: ['Послестроительная уборка', 'Генеральная уборка', 'Химчистка мебели'],
  cta: {
    text: 'Запросить расчёт стоимости',
    path: '/quote',
  },
}

export const portfolio = [
  {
    id: 'pool-1',
    title: 'Чистка бассейна',
    category: 'pool',
    tags: ['Бассейн', 'Специализация'],
    before: '/images/Chistka-basseina-before.webp',
    after: '/images/Chistka-basseina-after.webp',
    description: 'Удаление известкового налёта, обработка чаши и бортиков',
  },
  {
    id: 'general-1',
    title: 'Генеральная уборка',
    category: 'general',
    tags: ['Генеральная', 'Проект'],
    before: '/images/Uborka-generalnaya-before.jpg',
    after: '/images/Uborka-generalnaya-after.webp',
    description: 'Глубокая чистка всех поверхностей, полировка полов',
  },
  {
    id: 'shop-1',
    title: 'Мойка магазина',
    category: 'shops',
    tags: ['Магазин', 'Розница'],
    before: '/images/Uborka-magazina-before.webp',
    after: '/images/Uborka-magazina-after.webp',
    description: 'Комплексная уборка торгового зала и подсобных помещений',
  },
  {
    id: 'warehouse-1',
    title: 'Мойка складских помещений',
    category: 'general',
    tags: ['Склад', 'Проект'],
    before: '/images/moika-skladov-before.webp',
    after: '/images/moika-skladov-after.webp',
    description: 'Обеспыливание и мойка складских площадей',
  },
  {
    id: 'construction-1',
    title: 'Послестроительная уборка',
    category: 'post-construction',
    tags: ['Послестроительная', 'Проект'],
    before: '/images/uborka-posle-remonta-before.webp',
    after: '/images/uborka-posle-remonta-after.webp',
    description: 'Полная очистка после капитального ремонта',
  },
  {
    id: 'construction-2',
    title: 'Уборка после ремонта',
    category: 'post-construction',
    tags: ['Послестроительная', 'Проект'],
    before: '/images/uborka- posle-remonta-before.webp',
    after: '/images/uborka-posle-remonta-foto-after.webp',
    description: 'Удаление строительной пыли и следов ремонта',
  },
]

export const calculatorConfig = {
  serviceTypes: [
    { id: 'contract', label: 'Контрактная уборка (SLA)', basePrice: 3.80, unit: 'м²/мес' },
    { id: 'general', label: 'Генеральная уборка', basePrice: 6.00, unit: 'м²' },
    { id: 'post-construction', label: 'Послестроительная уборка', basePrice: 7.00, unit: 'м²' },
    { id: 'windows', label: 'Мойка окон', basePrice: 3.00, unit: 'м²' },
    { id: 'floors', label: 'Размывка полов', basePrice: 3.50, unit: 'м²' },
    { id: 'furniture', label: 'Химчистка мебели', basePrice: 8.00, unit: 'шт.' },
    { id: 'shops', label: 'Мойка магазинов', basePrice: 1.50, unit: 'м²' },
    { id: 'pool', label: 'Чистка бассейнов', basePrice: 5.00, unit: 'м²' },
  ],
  objectTypes: [
    { id: 'office', label: 'Офис / БЦ', coefficient: 1.0 },
    { id: 'retail', label: 'Торговый центр', coefficient: 1.1 },
    { id: 'food', label: 'Пищевое производство', coefficient: 1.3 },
    { id: 'server', label: 'Серверная / ИТ', coefficient: 1.4 },
    { id: 'parking', label: 'Паркинг', coefficient: 0.8 },
    { id: 'other', label: 'Другое', coefficient: 1.1 },
  ],
}

export const clients = [
  { name: 'Мегатоп', industry: 'Ритейл обуви', logo: '/images/clients/megatop.svg' },
  { name: 'Белгосстрах', industry: 'Страхование', logo: '/images/clients/belgosstrakh.svg' },
  { name: 'Евроопт', industry: 'Продуктовый ритейл', logo: '/images/clients/euroopt.svg' },
  { name: 'Остров Чистоты', industry: 'Бытовой ритейл', logo: '/images/clients/ostrov-chistoty.svg' },
  { name: 'Белтелеком', industry: 'Телекоммуникации', logo: '/images/clients/beltelecom.svg' },
  { name: 'ОМА', industry: 'DIY-ритейл', logo: '/images/clients/oma.svg' },
  { name: 'Марко', industry: 'Производство обуви', logo: '/images/clients/marko.svg' },
  { name: 'Санта Бремор', industry: 'Пищевое производство', logo: '/images/clients/santa-bremor.svg' },
]

export const quoteForm = {
  title: 'Запрос коммерческого предложения',
  emailSubject: 'Запрос КП - SPEKTR Cleaning',
  emailBody: `Добрый день!

Прошу рассчитать стоимость клининговых услуг для:

Тип объекта: 
Адрес/район: 
Площадь (м²): 
График работ: 
Услуги/специализации: 
Дополнительные требования: 

Контактные данные:
Имя: 
Телефон: 
E-mail: 

С уважением,`,
  contactsTitle: 'Или свяжитесь с нами напрямую',
}
