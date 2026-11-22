
import { locations } from '@/content/locations'

/**
 * Pricing Engine v2.1 — математическая модель ценообразования Спектр Клининг
 *
 * Формула: P = S × p₀ × β × α × γ × δ
 *   S  — площадь (м²) или количество единиц
 *   p₀ — базовая ставка за единицу
 *   β  — коэффициент сложности объекта (complexity)
 *   α  — коэффициент срочности (urgency)
 *   γ  — скидочный множитель за периодичность (recurring discount)
 *   δ  — региональный коэффициент (location delta)
 */

export interface PricingParams {
  area: number
  serviceId: string
  objectTypeId: string
  locationId: string // slug города
  urgencyId?: string
  periodicityId?: string
}

export interface PricingBreakdown {
  basePrice: number
  area: number
  subtotal: number
  complexityBeta: number
  complexityLabel: string
  urgencyAlpha: number
  urgencyLabel: string
  recurringGamma: number
  recurringLabel: string
  locationDelta: number
  locationLabel: string
  total: number
  minOrder: number
  isContract: boolean
  unit: string
  explanation: string[]
}

// Базовые ставки (p₀)
export const baseRates: Record<string, { label: string; price: number; unit: string; isContract: boolean }> = {
  contract: { label: 'Регулярная уборка по договору', price: 3.80, unit: 'м²/мес', isContract: true },
  general: { label: 'Генеральная уборка', price: 6.00, unit: 'м²', isContract: false },
  'post-construction': { label: 'Послестроительная уборка', price: 7.00, unit: 'м²', isContract: false },
  windows: { label: 'Мойка окон', price: 3.00, unit: 'м²', isContract: false },
  floors: { label: 'Размывка полов', price: 3.50, unit: 'м²', isContract: false },
  furniture: { label: 'Химчистка мебели', price: 8.00, unit: 'шт.', isContract: false },
  shops: { label: 'Мойка магазинов', price: 1.50, unit: 'м²', isContract: false },
  pool: { label: 'Чистка бассейнов', price: 5.00, unit: 'м²', isContract: false },
  food: { label: 'Клининг пищевого производства', price: 4.50, unit: 'м²', isContract: false },
  industrial: { label: 'Industrial Heavy', price: 1.10, unit: 'м²', isContract: false },
  warehouse: { label: 'Уборка складов', price: 1.10, unit: 'м²', isContract: false },
  carpets: { label: 'Химчистка ковров', price: 4.00, unit: 'м²', isContract: false },
  parking: { label: 'Уборка паркингов', price: 0.80, unit: 'м²', isContract: false },
}

// Коэффициенты сложности β (complexity)
export const complexityCoefficients: Record<string, { label: string; beta: number; description: string }> = {
  office: { label: 'Офис / БЦ', beta: 1.0, description: 'Стандартные помещения' },
  retail: { label: 'Торговый центр', beta: 1.1, description: 'Высокий трафик, витрины' },
  food: { label: 'Пищевое производство', beta: 1.3, description: 'HACCP, цветовая кодировка' },
  server: { label: 'Серверная / ИТ', beta: 1.4, description: 'HEPA, антистатика, NDA' },
  industrial: { label: 'Промышленный объект', beta: 0.8, description: 'Большие площади, упрощённый доступ' },
  other: { label: 'Другое', beta: 1.1, description: 'Индивидуальные условия' },
  residential: { label: 'Жилая недвижимость', beta: 1.15, description: 'Квартиры, коттеджи' },
  medical: { label: 'Медицинский объект', beta: 1.5, description: 'Дезрежим, стерильность' },
  parking: { label: 'Паркинг / подземный', beta: 1.2, description: 'Salt Reset, механизация' },
}

// Коэффициенты срочности α (urgency)
export const urgencyCoefficients: Record<string, { label: string; alpha: number; description: string }> = {
  standard: { label: 'Стандарт (3–5 дней)', alpha: 1.0, description: 'Плановый заказ' },
  express: { label: 'Экспресс (1–2 дня)', alpha: 1.15, description: 'Бригада в течение 48 часов' },
  urgent: { label: 'Срочно (в день обращения)', alpha: 1.35, description: 'Выезд в течение 12 часов' },
  night: { label: 'Ночная смена', alpha: 1.5, description: 'Работа 22:00–06:00' },
  holiday: { label: 'Выходной / праздник', alpha: 1.6, description: 'Работа в праздничные дни' },
}

// Скидочные множители γ (recurring discount)
export const recurringDiscounts: Record<string, { label: string; gamma: number; description: string }> = {
  once: { label: 'Разовый заказ', gamma: 1.0, description: 'Без скидки' },
  monthly: { label: '1 раз в месяц', gamma: 0.95, description: 'Скидка 5%' },
  weekly: { label: '1–2 раза в неделю', gamma: 0.88, description: 'Скидка 12%' },
  '5days': { label: '5 раз в неделю', gamma: 0.82, description: 'Скидка 18%' },
  '7days': { label: '7 раз в неделю', gamma: 0.78, description: 'Скидка 22%' },
  contract3m: { label: 'Контракт 3 мес', gamma: 0.85, description: 'Скидка 15%' },
  contract6m: { label: 'Контракт 6 мес', gamma: 0.75, description: 'Скидка 25%' },
  contract12m: { label: 'Контракт 12 мес', gamma: 0.68, description: 'Скидка 32%' },
}

const MIN_ORDER_BYN = 200

export function calculatePrice(params: PricingParams): PricingBreakdown {
  const service = baseRates[params.serviceId]
  if (!service) {
    throw new Error(`Unknown service: ${params.serviceId}`)
  }

  const complexity = complexityCoefficients[params.objectTypeId] || complexityCoefficients.other
  const beta = complexity.beta

  const urgency = urgencyCoefficients[params.urgencyId || 'standard'] || urgencyCoefficients.standard
  const alpha = urgency.alpha

  const recurring = recurringDiscounts[params.periodicityId || 'once'] || recurringDiscounts.once
  // Разовые услуги не получают скидок за периодичность — контрактной скидки на уборку после ремонта не существует
  const gamma = params.serviceId === 'post-construction' ? 1 : recurring.gamma

  const location = locations.find(l => l.slug === params.locationId) || locations.find(l => l.slug === 'minsk')!
  const delta = location.delta

  const subtotal = params.area * service.price
  const totalRaw = subtotal * beta * alpha * gamma * delta
  const total = params.area > 0 ? Math.ceil(totalRaw) : 0

  const explanation: string[] = []
  explanation.push(`Базовая ставка: ${service.price.toFixed(2)} BYN/${service.unit}`)
  explanation.push(`Площадь / объём: ${params.area} ${service.unit.split('/')[0]}`)
  explanation.push(`Коэфф. сложности (β): ${beta.toFixed(2)} (${complexity.label})`)
  if (delta !== 1) explanation.push(`Региональный коэфф. (δ): ${delta.toFixed(2)} (${location.name})`)
  if (alpha !== 1) explanation.push(`Коэфф. срочности (α): ${alpha.toFixed(2)} (${urgency.label})`)
  if (gamma !== 1) explanation.push(`Скидка периодичности (γ): ${gamma.toFixed(2)} (${recurring.label})`)
  explanation.push(`Итого: ${total.toLocaleString('ru-RU')} BYN`)

  return {
    basePrice: service.price,
    area: params.area,
    subtotal,
    complexityBeta: beta,
    complexityLabel: complexity.label,
    urgencyAlpha: alpha,
    urgencyLabel: urgency.label,
    recurringGamma: gamma,
    recurringLabel: recurring.label,
    locationDelta: delta,
    locationLabel: location.name,
    total,
    minOrder: MIN_ORDER_BYN,
    isContract: service.isContract,
    unit: service.unit,
    explanation,
  }
}

export function getAllServiceOptions() {
  return Object.entries(baseRates).map(([id, data]) => ({ id, ...data }))
}

export function getAllComplexityOptions() {
  return Object.entries(complexityCoefficients).map(([id, data]) => ({ id, ...data }))
}

export function getAllUrgencyOptions() {
  return Object.entries(urgencyCoefficients).map(([id, data]) => ({ id, ...data }))
}

export function getAllRecurringOptions() {
  return Object.entries(recurringDiscounts).map(([id, data]) => ({ id, ...data }))
}
