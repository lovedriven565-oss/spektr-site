import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Примеры работ — фото до и после | SPEKTR Cleaning',
  description: 'Реальные результаты клининга: генеральная уборка, послестроительная, мойка магазинов, чистка бассейнов. Фото до и после на объектах в Минске.',
  alternates: { canonical: '/portfolio' },
}

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
