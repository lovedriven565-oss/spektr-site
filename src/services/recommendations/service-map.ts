import type { MarketplaceService } from '@/types/marketplace'

// =====================================================================
// Marketplace Service Map
// Links existing cleaning services to product tags and brand affinities
// Used by RecommendationService for cross-sell on service landing pages
// =====================================================================

export const marketplaceServices: MarketplaceService[] = [
  {
    id: 'contract',
    slug: 'uborka-ofisov-na-kontrakte',
    name: 'Контрактная уборка офисов',
    tags: ['office', 'daily', 'contract', 'floors', 'sanitary', 'professional'],
    brandAffinities: ['karcher', 'vermop', 'grass'],
  },
  {
    id: 'general',
    slug: 'generalnaya-uborka',
    name: 'Генеральная уборка',
    tags: ['floors', 'sanitary', 'windows', 'professional', 'degreaser'],
    brandAffinities: ['karcher', 'prosept'],
  },
  {
    id: 'post-construction',
    slug: 'uborka-posle-stroitelstva',
    name: 'Послестроительная уборка',
    tags: ['floors', 'windows', 'industrial', 'degreaser', 'professional'],
    brandAffinities: ['karcher', 'prosept'],
  },
  {
    id: 'windows',
    slug: 'myte-okon-i-vitrin',
    name: 'Мойка окон и витрин',
    tags: ['windows', 'glass', 'professional'],
    brandAffinities: ['prosept'],
  },
  {
    id: 'floors',
    slug: 'mehanizirovannaya-uborka-polov',
    name: 'Механизированная уборка полов',
    tags: ['floors', 'industrial', 'professional', 'degreaser'],
    brandAffinities: ['karcher', 'grass'],
  },
  {
    id: 'furniture',
    slug: 'himchistka-mebeli-i-kovrov',
    name: 'Химчистка мебели и ковров',
    tags: ['carpets', 'furniture', 'extraction', 'professional', 'spotremover'],
    brandAffinities: ['karcher', 'pro-brite'],
  },
  {
    id: 'shops',
    slug: 'moyka-magazinov',
    name: 'Мойка магазинов',
    tags: ['floors', 'daily', 'sanitary', 'glass', 'professional'],
    brandAffinities: ['grass', 'vermop'],
  },
  {
    id: 'pool',
    slug: 'chistka-basseinov',
    name: 'Чистка бассейнов',
    tags: ['limescale', 'disinfection', 'chlorine', 'professional'],
    brandAffinities: ['prosept'],
  },
  {
    id: 'food',
    slug: 'klining-pischevogo-proizvodstva',
    name: 'Клининг пищевого производства',
    tags: ['food', 'haccp', 'disinfection', 'certified', 'professional'],
    brandAffinities: ['prosept', 'grass'],
  },
  {
    id: 'parking',
    slug: 'uborka-parkingov',
    name: 'Уборка паркингов',
    tags: ['floors', 'industrial', 'degreaser', 'professional'],
    brandAffinities: ['karcher'],
  },
  {
    id: 'warehouse',
    slug: 'uborka-skladov',
    name: 'Уборка складов',
    tags: ['floors', 'industrial', 'professional'],
    brandAffinities: ['karcher', 'grass'],
  },
]
