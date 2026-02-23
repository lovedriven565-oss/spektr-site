'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, CreditCard, Building2, Banknote, Smartphone, Truck, MapPin, Check } from 'lucide-react'
import { useCart } from '@/store/cart'
import type { Product, PaymentMethod, DeliveryMethod, CustomerType, CheckoutData } from '@/types/marketplace'

interface CheckoutFormProps {
  products: Product[]
}

const PAYMENT_OPTIONS: { value: PaymentMethod; label: string; icon: React.ReactNode; description: string }[] = [
  { value: 'card', label: 'Банковская карта', icon: <CreditCard className="w-5 h-5" />, description: 'Visa, Mastercard, Белкарт' },
  { value: 'erip', label: 'ЕРИП', icon: <Building2 className="w-5 h-5" />, description: 'Оплата через систему ЕРИП' },
  { value: 'oplati', label: 'Оплати', icon: <Smartphone className="w-5 h-5" />, description: 'Мобильное приложение Оплати' },
  { value: 'invoice', label: 'Счёт для юрлиц', icon: <Building2 className="w-5 h-5" />, description: 'Безналичный расчёт по УНП' },
  { value: 'cash', label: 'Наличные', icon: <Banknote className="w-5 h-5" />, description: 'При получении курьеру' },
]

export default function CheckoutForm({ products }: CheckoutFormProps) {
  const { productLines, productCount, total, clear } = useCart()
  const [submitted, setSubmitted] = useState(false)

  const [customerType, setCustomerType] = useState<CustomerType>('private')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [unp, setUnp] = useState('')
  const [delivery, setDelivery] = useState<DeliveryMethod>('delivery')
  const [address, setAddress] = useState('')
  const [comment, setComment] = useState('')
  const [payment, setPayment] = useState<PaymentMethod>('card')

  const getProduct = (id: string) => products.find(p => p.id === id)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const checkoutData: CheckoutData = {
      customerType,
      customer: { name, phone, email, company: company || undefined, unp: unp || undefined },
      delivery,
      address: address || undefined,
      comment: comment || undefined,
      paymentMethod: payment,
    }

    // MVP: log to console + localStorage for now
    console.log('[Checkout] Order submitted:', checkoutData)
    console.log('[Checkout] Cart lines:', productLines)

    if (typeof window !== 'undefined') {
      const orders = JSON.parse(localStorage.getItem('spektr_orders') || '[]')
      orders.push({
        ...checkoutData,
        lines: productLines,
        total,
        createdAt: new Date().toISOString(),
      })
      localStorage.setItem('spektr_orders', JSON.stringify(orders))
    }

    clear()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section className="py-20">
        <div className="container-custom text-center max-w-lg mx-auto">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800 mb-3">Заказ оформлен!</h1>
          <p className="text-slate-500 mb-2">
            Мы свяжемся с вами в течение рабочего дня для подтверждения.
          </p>
          <p className="text-sm text-slate-400 mb-8">
            Номер заказа будет отправлен на указанный email.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/shop" className="btn btn-primary">Вернуться в магазин</Link>
            <Link href="/" className="btn btn-outline">На главную</Link>
          </div>
        </div>
      </section>
    )
  }

  if (productCount === 0) {
    return (
      <section className="py-20">
        <div className="container-custom text-center">
          <h1 className="text-2xl font-bold text-slate-800 mb-3">Корзина пуста</h1>
          <p className="text-slate-500 mb-6">Добавьте товары перед оформлением заказа</p>
          <Link href="/shop" className="btn btn-primary">Перейти в магазин</Link>
        </div>
      </section>
    )
  }

  return (
    <section className="py-10 md:py-16">
      <div className="container-custom">
        <Link href="/cart" className="text-sm text-indigo-600 hover:underline flex items-center gap-1 mb-6">
          <ArrowLeft className="w-4 h-4" /> Вернуться в корзину
        </Link>

        <h1 className="text-2xl md:text-3xl font-bold mb-8">Оформление заказа</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left — form fields */}
            <div className="lg:col-span-2 space-y-8">
              {/* Customer type */}
              <div>
                <h2 className="text-lg font-semibold mb-4">Тип покупателя</h2>
                <div className="flex gap-3">
                  {(['private', 'business'] as const).map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setCustomerType(type)}
                      className={`flex-1 py-3 px-4 rounded-xl border text-sm font-medium transition ${
                        customerType === type
                          ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {type === 'private' ? 'Физическое лицо' : 'Юридическое лицо'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact info */}
              <div>
                <h2 className="text-lg font-semibold mb-4">Контактные данные</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-slate-600 mb-1.5">Имя *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={e => setName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300"
                      placeholder="Иван Иванов"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-600 mb-1.5">Телефон *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300"
                      placeholder="+375 29 123-45-67"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm text-slate-600 mb-1.5">Email *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300"
                      placeholder="email@example.com"
                    />
                  </div>

                  {customerType === 'business' && (
                    <>
                      <div>
                        <label className="block text-sm text-slate-600 mb-1.5">Организация *</label>
                        <input
                          type="text"
                          required
                          value={company}
                          onChange={e => setCompany(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300"
                          placeholder="ООО «Компания»"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-slate-600 mb-1.5">УНП *</label>
                        <input
                          type="text"
                          required
                          value={unp}
                          onChange={e => setUnp(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300"
                          placeholder="123456789"
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Delivery */}
              <div>
                <h2 className="text-lg font-semibold mb-4">Доставка</h2>
                <div className="flex gap-3 mb-4">
                  <button
                    type="button"
                    onClick={() => setDelivery('delivery')}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl border text-sm font-medium transition ${
                      delivery === 'delivery'
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Truck className="w-4 h-4" /> Доставка
                  </button>
                  <button
                    type="button"
                    onClick={() => setDelivery('pickup')}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl border text-sm font-medium transition ${
                      delivery === 'pickup'
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <MapPin className="w-4 h-4" /> Самовывоз
                  </button>
                </div>

                {delivery === 'delivery' && (
                  <div>
                    <label className="block text-sm text-slate-600 mb-1.5">Адрес доставки *</label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={e => setAddress(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300"
                      placeholder="г. Минск, ул. Примерная, 1, оф. 100"
                    />
                  </div>
                )}

                {delivery === 'pickup' && (
                  <div className="bg-slate-50 rounded-xl p-4 text-sm text-slate-600">
                    <p className="font-medium mb-1">Пункт самовывоза:</p>
                    <p>г. Минск — адрес уточняется при подтверждении заказа</p>
                  </div>
                )}
              </div>

              {/* Payment */}
              <div>
                <h2 className="text-lg font-semibold mb-4">Оплата</h2>
                <div className="space-y-2">
                  {PAYMENT_OPTIONS
                    .filter(opt => customerType === 'business' || opt.value !== 'invoice')
                    .map(opt => (
                      <label
                        key={opt.value}
                        className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition ${
                          payment === opt.value
                            ? 'border-indigo-500 bg-indigo-50'
                            : 'border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value={opt.value}
                          checked={payment === opt.value}
                          onChange={() => setPayment(opt.value)}
                          className="sr-only"
                        />
                        <div className={`flex-shrink-0 ${payment === opt.value ? 'text-indigo-600' : 'text-slate-400'}`}>
                          {opt.icon}
                        </div>
                        <div>
                          <p className={`text-sm font-medium ${payment === opt.value ? 'text-indigo-700' : 'text-slate-700'}`}>
                            {opt.label}
                          </p>
                          <p className="text-xs text-slate-400">{opt.description}</p>
                        </div>
                        <div className="ml-auto">
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            payment === opt.value ? 'border-indigo-600' : 'border-slate-300'
                          }`}>
                            {payment === opt.value && <div className="w-2.5 h-2.5 rounded-full bg-indigo-600" />}
                          </div>
                        </div>
                      </label>
                    ))}
                </div>
              </div>

              {/* Comment */}
              <div>
                <label className="block text-sm text-slate-600 mb-1.5">Комментарий к заказу</label>
                <textarea
                  value={comment}
                  onChange={e => setComment(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-300 resize-none"
                  placeholder="Пожелания по доставке или заказу..."
                />
              </div>
            </div>

            {/* Right — order summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-slate-50 rounded-2xl p-6 border border-slate-200/60">
                <h2 className="text-lg font-semibold mb-4">Ваш заказ</h2>

                <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                  {productLines.map(line => {
                    const product = getProduct(line.productId)
                    if (!product) return null
                    return (
                      <div key={line.productId} className="flex gap-3">
                        <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-white flex-shrink-0">
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            className="object-contain p-1"
                            sizes="48px"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-slate-700 font-medium line-clamp-1">{product.name}</p>
                          <p className="text-xs text-slate-400">{line.quantity} x {(line.unitPrice || product.price).toFixed(2)}</p>
                        </div>
                        <span className="text-xs font-semibold text-slate-800 whitespace-nowrap">
                          {((line.unitPrice || product.price) * line.quantity).toFixed(2)}
                        </span>
                      </div>
                    )
                  })}
                </div>

                <div className="border-t border-slate-200 pt-4 space-y-2 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Товаров</span>
                    <span className="font-medium">{productCount} шт.</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Доставка</span>
                    <span className="text-sm text-slate-400">Уточняется</span>
                  </div>
                  <div className="border-t border-slate-200 pt-3 flex justify-between">
                    <span className="font-semibold">Итого</span>
                    <span className="text-xl font-bold text-slate-900">{total.toFixed(2)} BYN</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-full py-3 rounded-xl text-center"
                >
                  Подтвердить заказ
                </button>

                <p className="text-[10px] text-slate-400 text-center mt-3">
                  Нажимая «Подтвердить», вы соглашаетесь с условиями обработки данных
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}
