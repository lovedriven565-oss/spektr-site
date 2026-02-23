import { Metadata } from 'next'
import { loadProducts } from '@/data/loadProducts'
import Breadcrumbs from '@/components/Breadcrumbs'
import CartView from '@/components/shop/CartView'

export const metadata: Metadata = {
  title: 'Корзина — SPEKTR',
  description: 'Ваша корзина товаров для клининга.',
}

export default function CartPage() {
  const products = loadProducts()

  return (
    <div className="bg-white">
      <Breadcrumbs items={[{ label: 'Корзина' }]} />
      <CartView products={products} />
    </div>
  )
}
