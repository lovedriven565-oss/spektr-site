/**
 * Внутренняя перелинковка (Internal Linking Map)
 *
 * Курируемые связи "услуга → услуга" и "услуга → статья блога" для SEO:
 * усиливают тематическую релевантность страниц услуг перекрёстными ссылками
 * с точными анкорами и подтягивают трафик из блога на коммерческие страницы.
 */

export interface ServiceRelatedContent {
  relatedServiceSlugs: string[]
  blogSlugs: string[]
}

export const serviceRelatedContent: Record<string, ServiceRelatedContent> = {
  'uborka-posle-pozhara': {
    relatedServiceSlugs: ['udalenie-zapahov-ozonirovanie', 'uborka-zapushennoj-kvartiry', 'himchistka-mebeli'],
    blogSlugs: [],
  },
  'uborka-zapushennoj-kvartiry': {
    relatedServiceSlugs: ['generalnaya-uborka', 'udalenie-zapahov-ozonirovanie', 'himchistka-mebeli'],
    blogSlugs: ['sindrom-plyushkina-uborka-zapushchennoy-kvartiry-minsk'],
  },
  'udalenie-zapahov-ozonirovanie': {
    relatedServiceSlugs: ['uborka-posle-pozhara', 'uborka-zapushennoj-kvartiry', 'himchistka-mebeli'],
    blogSlugs: ['anatomiya-ozonirovaniya-unichtozhenie-zapahov-tabaka-syrosti'],
  },
  'uborka-ofisov-na-kontrakte': {
    relatedServiceSlugs: ['generalnaya-uborka', 'mehanizirovannaya-uborka-polov', 'uborka-skladov'],
    blogSlugs: [
      'kak-vybrat-kliningovuyu-kompaniyu-v-minske',
      'klining-ofisa-minsk-ezhednevnaya-vs-generalanaya',
      'podgotovka-ofisa-k-poslestroechnoy-uborke',
    ],
  },
  'uborka-posle-stroitelstva': {
    relatedServiceSlugs: ['generalnaya-uborka', 'myte-okon-i-vitrin', 'uborka-kvartir'],
    blogSlugs: [
      'kak-ubrat-stroitelnuyu-pyl',
      'uborka-posle-remonta-minsk-2026',
      'priyomka-kvartiry-ot-stroiteley',
      'udalenie-zatirki-i-tsementa-s-plitki',
    ],
  },
  'generalnaya-uborka': {
    relatedServiceSlugs: ['uborka-kvartir', 'himchistka-mebeli', 'myte-okon-i-vitrin'],
    blogSlugs: [
      'generalnaya-uborka-kvartiry-minsk',
      'prednovogodnyaya-uborka-minsk',
      'chek-list-priemki-uborki',
      'sindrom-plyushkina-uborka-zapushchennoy-kvartiry-minsk',
      'uborka-kvartiry-pered-prodazhey-ili-sdachey',
    ],
  },
  'myte-okon-i-vitrin': {
    relatedServiceSlugs: ['moyka-magazinov', 'generalnaya-uborka', 'uborka-ofisov-na-kontrakte'],
    blogSlugs: ['oshibki-mytya-panoramnyh-okon', 'moyka-vitrin-magazinov-vliyaine-na-prodazhi'],
  },
  'mehanizirovannaya-uborka-polov': {
    relatedServiceSlugs: ['uborka-parkingov', 'uborka-skladov', 'promyshlennyj-klining'],
    blogSlugs: ['udalenie-zimnih-reagentov-s-parkingov', 'mekhanizirovannaya-uborka-podzemnyh-parkingov-standarty-obsluzhivaniya'],
  },
  'uborka-parkingov': {
    relatedServiceSlugs: ['mehanizirovannaya-uborka-polov', 'uborka-skladov', 'promyshlennyj-klining'],
    blogSlugs: ['udalenie-zimnih-reagentov-s-parkingov', 'mekhanizirovannaya-uborka-podzemnyh-parkingov-standarty-obsluzhivaniya'],
  },
  'uborka-skladov': {
    relatedServiceSlugs: ['uborka-parkingov', 'promyshlennyj-klining', 'mehanizirovannaya-uborka-polov'],
    blogSlugs: ['uborka-skladov-i-logisticheskih-centrov'],
  },
  'moyka-magazinov': {
    relatedServiceSlugs: ['myte-okon-i-vitrin', 'mehanizirovannaya-uborka-polov', 'uborka-ofisov-na-kontrakte'],
    blogSlugs: ['moyka-vitrin-magazinov-vliyaine-na-prodazhi'],
  },
  'chistka-basseinov': {
    relatedServiceSlugs: ['uborka-kottedzhej', 'himchistka-mebeli', 'generalnaya-uborka'],
    blogSlugs: ['tsena-klininga-minsk-vs-regiony'],
  },
  'himchistka-mebeli': {
    relatedServiceSlugs: ['himchistka-kovrov', 'himchistka-divanov', 'himchistka-matrasov'],
    blogSlugs: ['himchistka-divana-na-domu', 'himchistka-matresa-zapahi-pyatna-kleshi'],
  },
  'himchistka-kovrov': {
    relatedServiceSlugs: ['himchistka-mebeli', 'himchistka-divanov', 'generalnaya-uborka'],
    blogSlugs: ['himchistka-kovrov-na-domu-minsk'],
  },
  'uborka-kvartir': {
    relatedServiceSlugs: ['generalnaya-uborka', 'himchistka-mebeli', 'uborka-posle-stroitelstva'],
    blogSlugs: [
      'generalnaya-uborka-kvartiry-minsk',
      'sindrom-plyushkina-uborka-zapushchennoy-kvartiry-minsk',
      'uborka-pri-pereezde-chek-list-zalog',
      'uborka-kvartiry-pered-prodazhey-ili-sdachey',
    ],
  },
  'himchistka-divanov': {
    relatedServiceSlugs: ['himchistka-mebeli', 'himchistka-kovrov', 'himchistka-matrasov'],
    blogSlugs: ['himchistka-divana-na-domu'],
  },
  'himchistka-matrasov': {
    relatedServiceSlugs: ['himchistka-mebeli', 'himchistka-divanov', 'himchistka-kovrov'],
    blogSlugs: ['himchistka-matresa-zapahi-pyatna-kleshi'],
  },
  'promyshlennyj-klining': {
    relatedServiceSlugs: ['uborka-skladov', 'uborka-parkingov', 'mehanizirovannaya-uborka-polov'],
    blogSlugs: ['uborka-skladov-i-logisticheskih-centrov', 'anatomiya-ozonirovaniya-unichtozhenie-zapahov-tabaka-syrosti'],
  },
  'uborka-kottedzhej': {
    relatedServiceSlugs: ['generalnaya-uborka', 'himchistka-mebeli', 'chistka-basseinov'],
    blogSlugs: ['tsena-klininga-minsk-vs-regiony', 'kak-vybrat-klining-v-regionakh-belarusi'],
  },
}
