import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Цены на клининг в Минске — прайс-лист Спектр 2025',
  description: 'Актуальные цены на все виды клининговых услуг в Минске: контрактная уборка от 3.80 BYN/м², генеральная от 6 BYN/м², послестрой от 7 BYN/м². Онлайн-калькулятор.',
  alternates: { canonical: 'https://spectrclean.by/prices' },
  openGraph: {
    title: 'Цены на клининг в Минске — прайс-лист Спектр 2025',
    description: 'Прайс-лист на клининговые услуги. Контракт, разовые работы, специализации.',
    type: 'website',
    locale: 'ru_BY',
  },
}

export default function PricesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
