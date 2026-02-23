import { Metadata } from 'next'
import { loadProducts } from '@/data/loadProducts'
import Breadcrumbs from '@/components/Breadcrumbs'
import CheckoutForm from '@/components/shop/CheckoutForm'

export const metadata: Metadata = {
  title: 'Оформление заказа — SPEKTR',
  description: 'Оформление заказа на профессиональные средства для клининга.',
}

export default function CheckoutPage() {
  const products = loadProducts()

  return (
    <div className="bg-white">
      <Breadcrumbs items={[
        { label: 'Корзина', href: '/cart' },
        { label: 'Оформление заказа' },
      ]} />
      <CheckoutForm products={products} />
    </div>
  )
}
