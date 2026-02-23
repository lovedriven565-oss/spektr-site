import { Metadata } from 'next'
import Link from 'next/link'
import { Package, ArrowRight } from 'lucide-react'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Магазин профессиональных средств — скоро открытие | SPEKTR',
  description: 'Магазин профессиональной химии и инвентаря для клининга скоро откроется. Kärcher, Prosept, Grass, Vermop — доставка по Минску.',
  alternates: { canonical: '/shop' },
}

export default function ShopPage() {
  return (
    <div className="bg-white">
      <Breadcrumbs items={[{ label: 'Магазин средств' }]} />

      <section className="hero-gradient py-20 md:py-32">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-sm mb-8">
              <Package className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl md:text-5xl font-bold mb-6 gradient-text">Магазин скоро откроется</h1>
            <p className="text-lg text-slate-300 mb-4">
              Мы готовим магазин профессиональной химии и инвентаря для клининга.
            </p>
            <p className="text-slate-400 mb-10">
              Kärcher, Prosept, Grass, Pro-Brite, Vermop — те же средства, которыми работают наши бригады, будут доступны для заказа с доставкой по Минску.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/quote" className="btn btn-primary">
                Запросить расчёт услуг <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <Link href="/contacts" className="btn bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 border border-white/20">
                Связаться с нами
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
