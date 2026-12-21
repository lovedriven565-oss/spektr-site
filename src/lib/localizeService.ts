import type { ServiceLanding } from '@/content/serviceLandings'
import type { Location } from '@/content/locations'

// Regional service×city matrix: adapts a Minsk-centric ServiceLanding into a
// localized variant for a regional city. Minsk itself is excluded — the canonical
// /services/* pages already own Minsk queries, matrix pages there would cannibalize.

const REGION_PREPOSITIONAL: Record<string, string> = {
  gomel: 'Гомельской области',
  brest: 'Брестской области',
  grodno: 'Гродненской области',
  vitebsk: 'Витебской области',
  mogilev: 'Могилёвской области',
}

const CITY_GENITIVE: Record<string, string> = {
  gomel: 'Гомеля',
  brest: 'Бреста',
  grodno: 'Гродно',
  vitebsk: 'Витебска',
  mogilev: 'Могилёва',
}

export function geoPhrase(location: Location): string {
  // Для точечных локаций (ЖК «Минск-Мир») имя самодостаточно —
  // «в ЖК «Минск-Мир» Минска» читалось бы коряво.
  return `в ${location.name_prepositional}`
}

export function localizeText(text: string, location: Location): string {
  const region = REGION_PREPOSITIONAL[location.slug] ?? 'области'
  const genitive = CITY_GENITIVE[location.slug] ?? location.name
  const geo = geoPhrase(location)
  // Замена через сентинелы в один проход: цепочные replace ломались на
  // «Минск-Мир» — вставленный geo-текст сам содержит «Минск» и матчился
  // следующим правилом, давая «Минск-Мир-Мир».
  if (location.type === 'district') {
    // Точечная локация внутри Минска: общегородские упоминания остаются
    // корректными («выезд по Минску»), локализуем только якорные фразы.
    return text
      .replace(/в Минске и Минской области/g, '\u0001')
      .replace(/в Минске/g, '\u0004')
      .replace(/\u0001/g, geo)
      .replace(/\u0004/g, geo)
  }
  return text
    .replace(/в Минске и Минской области/g, '\u0001')
    .replace(/Минске и области/g, '\u0002')
    .replace(/Минской области/g, '\u0003')
    .replace(/в Минске/g, '\u0004')
    .replace(/Минска/g, '\u0005')
    .replace(/Минск/g, '\u0006')
    .replace(/\u0001/g, `${geo} и ${region}`)
    .replace(/\u0002/g, `${location.name_prepositional} и области`)
    .replace(/\u0003/g, region)
    .replace(/\u0004/g, geo)
    .replace(/\u0005/g, genitive)
    .replace(/\u0006/g, location.name)
}

export function localizeH1(service: ServiceLanding, location: Location): string {
  const localized = localizeText(service.h1, location)
  if (localized !== service.h1) return localized
  if (service.h1.includes(':')) {
    return service.h1.replace(':', ` ${geoPhrase(location)}:`)
  }
  return `${service.h1} ${geoPhrase(location)}`
}

export function localizePriceString(price: string, delta: number): string {
  if (delta === 1) return price
  const match = /(\d+\.?\d*)/.exec(price)
  if (!match) return price
  const value = Math.round(parseFloat(match[1]) * delta * 100) / 100
  return price.replace(match[1], value.toFixed(2))
}

function localizePriceMentions(text: string, delta: number): string {
  if (delta === 1) return text
  return text.replace(/(\d+(?:[.,]\d+)?)(\s*BYN)/g, (_match, amount: string, unit: string) => {
    const value = Math.round(parseFloat(amount.replace(',', '.')) * delta * 100) / 100
    return `${value.toFixed(2)}${unit}`
  })
}

function localizeMetaDescription(service: ServiceLanding, location: Location): string {
  const localized = localizePriceMentions(localizeText(service.metaDescription, location), location.delta).trim()
  if (localized.includes(location.name) || localized.includes(location.name_prepositional)) return localized
  const withFinalStop = /[.!?]$/.test(localized) ? localized : `${localized}.`
  return `${withFinalStop} Работаем ${geoPhrase(location)}.`
}

export function localizeService(service: ServiceLanding, location: Location): ServiceLanding {
  const h1 = localizeH1(service, location)
  const cityFaq = location.type === 'district'
    ? {
        q: `Работаете ли вы именно в ${location.name_prepositional}?`,
        a: 'Да, это наш домашний город: бригады выезжают в любую точку Минска без доплаты за расстояние. Выезд менеджера на оценку в пределах МКАД бесплатный.',
      }
    : {
        q: `Вы точно работаете в ${location.name_prepositional}, а не только в Минске?`,
        a: `Да, но в регионах мы работаем только с коммерческими объектами и крупными B2B-проектами. Логистику бригады и оборудования рассчитываем заранее; разовые бытовые заказы вне Минска не выполняем.`,
      }
  const priceNote = {
    q: `Цены в ${location.name_prepositional} отличаются от минских?`,
    a: location.delta === 1
      ? 'Нет, мы держим единый прайс по всей зоне обслуживания.'
      : `Да, для ${CITY_GENITIVE[location.slug] ?? location.name} действует региональный коэффициент — цены примерно на ${Math.round((1 - location.delta) * 100)}% ниже минских при том же стандарте качества и договоре.`,
  }

  const commercialOnly = location.type === 'city' && location.slug !== 'minsk'

  return {
    ...service,
    h1,
    title: localizeText(service.title, location),
    metaTitle: undefined,
    metaDescription: localizeMetaDescription(service, location),
    offer: localizeText(service.offer, location),
    benefits: service.benefits.map((b) => localizeText(b, location)),
    includes: service.includes,
    priceFactors: service.priceFactors,
    cases: service.cases,
    faq: [cityFaq, priceNote, ...service.faq.map((f) => ({ q: localizeText(f.q, location), a: localizeText(f.a, location) }))],
    priceFrom: localizePriceString(service.priceFrom, location.delta),
    audienceSegment: commercialOnly ? 'b2b' : service.audienceSegment,
    prices: service.prices
      ?.filter((p) => !commercialOnly || p.segment !== 'b2c')
      .map((p) => ({
        ...p,
        price: /^\s*от\s*\d/.test(p.price) ? localizePriceString(p.price, location.delta) : p.price,
      })),
  }
}

export function matrixCities(locations: Location[]): Location[] {
  return locations.filter((l) => l.slug !== 'minsk' && l.type === 'city')
}

// Вне Минска компания берёт только крупные коммерческие проекты. Поэтому
// региональная матрица ограничена высокочековыми B2B-услугами, где выезд
// бригады и техники экономически оправдан. Потребительские и нишевые mixed-услуги
// не размножаем по городам: они создают почти дублирующиеся doorway-страницы.
export const MATRIX_CITY_SERVICE_SLUGS = [
  'uborka-ofisov-na-kontrakte',
  'uborka-posle-stroitelstva',
  'mehanizirovannaya-uborka-polov',
  'uborka-parkingov',
  'uborka-skladov',
  'moyka-magazinov',
  'promyshlennyj-klining',
]

export function isMatrixCityService(serviceSlug: string): boolean {
  return MATRIX_CITY_SERVICE_SLUGS.includes(serviceSlug)
}

// B2C-услуги — единственные, для которых есть гиперлокальный спрос по районам
// («химчистка дивана малиновка»). B2B-запросы районно не привязаны.
export const MATRIX_B2C_SLUGS = [
  'uborka-kvartir',
  'generalnaya-uborka',
  'uborka-posle-stroitelstva',
  'myte-okon-i-vitrin',
  'himchistka-mebeli',
  'himchistka-kovrov',
  'himchistka-divanov',
  'himchistka-matrasov',
  'uborka-kottedzhej',
]

export function matrixDistricts(locations: Location[]): Location[] {
  return locations.filter((l) => l.type === 'district')
}
