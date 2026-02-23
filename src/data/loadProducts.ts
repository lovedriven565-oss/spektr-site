import fs from 'fs'
import path from 'path'
import type {
  Product,
  Brand,
  Category,
  ProductAttribute,
  PriceTier,
  ProductAvailability,
  PurchaseMode,
  FulfillmentType,
  CatalogData,
  AttributeType,
} from '@/types/marketplace'

// =====================================================================
// CSV Parser — build-time only
// Single source of truth: src/data/products.csv
// =====================================================================

const CSV_PATH = path.join(process.cwd(), 'src', 'data', 'products.csv')

const REQUIRED_COLUMNS = [
  'slug', 'name', 'short_description', 'brand', 'category',
  'price_byn', 'unit', 'purchase_mode', 'tags', 'featured', 'availability',
] as const

const VALID_PURCHASE_MODES: PurchaseMode[] = ['internal', 'partner', 'hybrid']
const VALID_AVAILABILITY: ProductAvailability[] = ['in_stock', 'out_of_stock', 'preorder', 'dropship']

// ===================== CSV PARSING ===================================

function parseCSV(raw: string): Record<string, string>[] {
  const lines = raw.replace(/\r\n/g, '\n').split('\n').filter(l => l.trim() !== '')
  if (lines.length < 2) {
    throw new Error('[loadProducts] CSV пуст или содержит только заголовки')
  }

  const headers = parseCSVLine(lines[0])
  const rows: Record<string, string>[] = []

  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i])
    if (values.length !== headers.length) {
      throw new Error(
        `[loadProducts] Строка ${i + 1}: ожидалось ${headers.length} колонок, получено ${values.length}.\n` +
        `  Заголовки: ${headers.join(', ')}\n` +
        `  Значения: ${values.join(', ')}`
      )
    }
    const row: Record<string, string> = {}
    headers.forEach((h, idx) => { row[h.trim()] = values[idx].trim() })
    rows.push(row)
  }

  return rows
}

function parseCSVLine(line: string): string[] {
  const result: string[] = []
  let current = ''
  let inQuotes = false

  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    if (inQuotes) {
      if (char === '"') {
        if (i + 1 < line.length && line[i + 1] === '"') {
          current += '"'
          i++
        } else {
          inQuotes = false
        }
      } else {
        current += char
      }
    } else {
      if (char === '"') {
        inQuotes = true
      } else if (char === ',') {
        result.push(current)
        current = ''
      } else {
        current += char
      }
    }
  }
  result.push(current)
  return result
}

// ===================== VALIDATION ====================================

function validateRow(row: Record<string, string>, lineNum: number): void {
  for (const col of REQUIRED_COLUMNS) {
    if (!row[col] || row[col].trim() === '') {
      throw new Error(
        `[loadProducts] Строка ${lineNum}: обязательное поле "${col}" пустое или отсутствует.\n` +
        `  slug="${row['slug'] || '???'}", name="${row['name'] || '???'}"`
      )
    }
  }

  const price = parseFloat(row['price_byn'])
  if (isNaN(price) || price < 0) {
    throw new Error(
      `[loadProducts] Строка ${lineNum}: price_byn="${row['price_byn']}" — не валидная цена.\n` +
      `  slug="${row['slug']}"`
    )
  }

  const mode = row['purchase_mode'] as PurchaseMode
  if (!VALID_PURCHASE_MODES.includes(mode)) {
    throw new Error(
      `[loadProducts] Строка ${lineNum}: purchase_mode="${row['purchase_mode']}" — допустимые: ${VALID_PURCHASE_MODES.join(', ')}.\n` +
      `  slug="${row['slug']}"`
    )
  }

  if ((mode === 'partner' || mode === 'hybrid') && !row['buy_url']?.trim()) {
    throw new Error(
      `[loadProducts] Строка ${lineNum}: purchase_mode="${mode}" требует buy_url.\n` +
      `  slug="${row['slug']}"`
    )
  }

  const avail = row['availability'] as ProductAvailability
  if (!VALID_AVAILABILITY.includes(avail)) {
    throw new Error(
      `[loadProducts] Строка ${lineNum}: availability="${row['availability']}" — допустимые: ${VALID_AVAILABILITY.join(', ')}.\n` +
      `  slug="${row['slug']}"`
    )
  }

  if (row['featured'] !== 'true' && row['featured'] !== 'false') {
    throw new Error(
      `[loadProducts] Строка ${lineNum}: featured="${row['featured']}" — допустимые: true, false.\n` +
      `  slug="${row['slug']}"`
    )
  }
}

// ===================== ATTRIBUTE PARSING ==============================
// Format: "key=value:type:filterable;key=value:type:filterable"
// Example: "volumeMl=2500:number:true;ph=7:number:false"

function parseAttributes(raw: string): ProductAttribute[] {
  if (!raw || raw.trim() === '') return []

  return raw.split(';').map(chunk => {
    const [keyVal, typeStr, filterStr] = chunk.split(':')
    const eqIndex = keyVal.indexOf('=')
    if (eqIndex === -1) {
      throw new Error(`[loadProducts] Невалидный атрибут: "${chunk}" — ожидается "key=value:type:filterable"`)
    }

    const key = keyVal.substring(0, eqIndex).trim()
    const value = keyVal.substring(eqIndex + 1).trim()
    const type: AttributeType = (typeStr?.trim() as AttributeType) || 'string'
    const filterable = filterStr?.trim() === 'true'

    let valueNum: number | undefined
    if (type === 'number') {
      const parsed = parseFloat(value)
      if (!isNaN(parsed)) valueNum = parsed
    }

    return {
      key,
      label: key,
      value,
      valueNum,
      type,
      filterable,
    }
  })
}

// ===================== PRICE TIERS PARSING ============================
// Format: "5:45|10:40" → [{minQty:5, price:45}, {minQty:10, price:40}]

function parsePriceTiers(raw: string): PriceTier[] | undefined {
  if (!raw || raw.trim() === '') return undefined

  return raw.split('|').map(chunk => {
    const [qtyStr, priceStr] = chunk.split(':')
    const minQty = parseInt(qtyStr, 10)
    const price = parseFloat(priceStr)
    if (isNaN(minQty) || isNaN(price)) {
      throw new Error(`[loadProducts] Невалидный price_tier: "${chunk}" — ожидается "minQty:price"`)
    }
    return { minQty, price }
  })
}

// ===================== TAGS PARSING ==================================

function parseTags(raw: string): string[] {
  if (!raw || raw.trim() === '') return []
  return raw.split(',').map(t => t.trim()).filter(Boolean)
}

// ===================== IMAGES PARSING ================================

function parseImages(raw: string): string[] {
  if (!raw || raw.trim() === '') return ['/images/shop/placeholder.webp']
  return raw.split(',').map(img => {
    const trimmed = img.trim()
    return trimmed.startsWith('/') ? trimmed : `/images/shop/${trimmed}`
  })
}

// ===================== SLUG GENERATION ===============================

function toSlug(str: string): string {
  return str
    .toLowerCase()
    .replace(/[äÄ]/g, 'a').replace(/[öÖ]/g, 'o').replace(/[üÜ]/g, 'u')
    .replace(/[а-яА-ЯёЁ]/g, (c) => {
      const map: Record<string, string> = {
        'а':'a','б':'b','в':'v','г':'g','д':'d','е':'e','ё':'yo','ж':'zh',
        'з':'z','и':'i','й':'y','к':'k','л':'l','м':'m','н':'n','о':'o',
        'п':'p','р':'r','с':'s','т':'t','у':'u','ф':'f','х':'kh','ц':'ts',
        'ч':'ch','ш':'sh','щ':'sch','ъ':'','ы':'y','ь':'','э':'e','ю':'yu','я':'ya',
      }
      return map[c.toLowerCase()] || ''
    })
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

// ===================== UTM BUILDER ===================================

function buildPartnerUtm(slug: string): Record<string, string> {
  return {
    utm_source: 'spectrclean',
    utm_medium: 'referral',
    utm_campaign: 'shop',
    utm_content: slug,
  }
}

// ===================== ROW → PRODUCT =================================

function rowToProduct(row: Record<string, string>, lineNum: number): Product {
  validateRow(row, lineNum)

  const purchaseMode = row['purchase_mode'] as PurchaseMode
  const slug = row['slug']
  const brandName = row['brand']
  const categoryName = row['category']

  const product: Product = {
    id: slug,
    slug,
    sku: slug.toUpperCase().replace(/-/g, '_'),
    name: row['name'],
    shortDescription: row['short_description'],
    description: row['description'] || row['short_description'],
    brandId: toSlug(brandName),
    brandName,
    categoryId: toSlug(categoryName),
    categoryName,
    tags: parseTags(row['tags']),
    attributes: parseAttributes(row['attrs'] || ''),
    images: parseImages(row['images'] || ''),
    price: parseFloat(row['price_byn']),
    currency: 'BYN',
    compareAtPrice: row['compare_at_price'] ? parseFloat(row['compare_at_price']) || undefined : undefined,
    priceTiers: parsePriceTiers(row['price_tiers'] || ''),
    availability: row['availability'] as ProductAvailability,
    stockQty: row['availability'] === 'in_stock' ? 100 : 0,
    leadTimeDays: row['lead_time_days'] ? parseInt(row['lead_time_days'], 10) || undefined : undefined,
    fulfillment: purchaseMode === 'partner' ? 'seller_stock' : 'spectrclean_stock',
    unit: row['unit'],
    purchaseMode,
    featured: row['featured'] === 'true',
    createdAt: new Date().toISOString(),
  }

  if (purchaseMode === 'partner' || purchaseMode === 'hybrid') {
    product.partner = {
      sellerName: row['partner_name'] || brandName,
      buyUrl: row['buy_url'],
      utm: buildPartnerUtm(slug),
      promoCode: row['promo_code'] || undefined,
      termsNote: row['promo_code']
        ? `Скидка по промокоду ${row['promo_code']}`
        : 'Покупка на сайте партнёра',
    }
  }

  return product
}

// ===================== AUTO-GENERATE BRANDS & CATEGORIES =============

function extractBrands(products: Product[]): Brand[] {
  const map = new Map<string, Brand>()
  for (const p of products) {
    if (!map.has(p.brandId)) {
      map.set(p.brandId, {
        id: p.brandId,
        slug: p.brandId,
        name: p.brandName,
      })
    }
  }
  return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name))
}

function extractCategories(products: Product[]): Category[] {
  const map = new Map<string, Category>()
  let sortOrder = 0
  for (const p of products) {
    if (!map.has(p.categoryId)) {
      map.set(p.categoryId, {
        id: p.categoryId,
        slug: p.categoryId,
        name: p.categoryName,
        parentId: null,
        sortOrder: sortOrder++,
      })
    }
  }
  return Array.from(map.values()).sort((a, b) => a.sortOrder - b.sortOrder)
}

// ===================== MAIN LOADER ===================================

let _cache: CatalogData | null = null

export function loadCatalog(): CatalogData {
  if (_cache) return _cache

  let rawCSV: string
  try {
    rawCSV = fs.readFileSync(CSV_PATH, 'utf-8')
  } catch (err) {
    throw new Error(
      `[loadProducts] Не удалось прочитать CSV: ${CSV_PATH}\n` +
      `  Убедитесь, что файл src/data/products.csv существует.\n` +
      `  Ошибка: ${err instanceof Error ? err.message : err}`
    )
  }

  const rows = parseCSV(rawCSV)

  const slugsSeen = new Set<string>()
  const products: Product[] = []

  for (let i = 0; i < rows.length; i++) {
    const lineNum = i + 2
    const product = rowToProduct(rows[i], lineNum)

    if (slugsSeen.has(product.slug)) {
      throw new Error(
        `[loadProducts] Строка ${lineNum}: дублирующийся slug="${product.slug}". Slug должен быть уникальным.`
      )
    }
    slugsSeen.add(product.slug)
    products.push(product)
  }

  const brands = extractBrands(products)
  const categories = extractCategories(products)

  console.log(
    `[loadProducts] Загружено: ${products.length} товаров, ` +
    `${brands.length} брендов, ${categories.length} категорий`
  )

  _cache = { products, brands, categories }
  return _cache
}

// ===================== CONVENIENCE HELPERS ============================

export function loadProducts(): Product[] {
  return loadCatalog().products
}

export function loadBrands(): Brand[] {
  return loadCatalog().brands
}

export function loadCategories(): Category[] {
  return loadCatalog().categories
}

export function getProductBySlug(slug: string): Product | undefined {
  return loadProducts().find(p => p.slug === slug)
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return loadProducts().filter(p => p.categoryId === categorySlug)
}

export function getProductsByBrand(brandSlug: string): Product[] {
  return loadProducts().filter(p => p.brandId === brandSlug)
}

export function getBrandBySlug(slug: string): Brand | undefined {
  return loadBrands().find(b => b.slug === slug)
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return loadCategories().find(c => c.slug === slug)
}

export function getFeaturedProducts(): Product[] {
  return loadProducts().filter(p => p.featured)
}
