import type { CustomerType } from '@/types/marketplace'

// =====================================================================
// Customer Type Store — private | business
// Persisted in localStorage. Affects pricing display (tier vs retail)
// =====================================================================

const STORAGE_KEY = 'spektr_customer_type'

export function getCustomerType(): CustomerType {
  if (typeof window === 'undefined') return 'private'
  try {
    const val = localStorage.getItem(STORAGE_KEY)
    if (val === 'business' || val === 'private') return val
  } catch {
    // ignore
  }
  return 'private'
}

export function setCustomerType(type: CustomerType): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, type)
  window.dispatchEvent(new CustomEvent('spektr:customer:change', { detail: type }))
}

export function isBusiness(): boolean {
  return getCustomerType() === 'business'
}
