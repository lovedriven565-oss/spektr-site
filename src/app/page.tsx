"use client"

import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { hero } from '@/content/site'
import NewTrustSignals from '@/components/NewTrustSignals'
import NewServices from '@/components/NewServices'

export default function NewHomePage() {
  return (
    <>
      <section className="relative h-screen bg-cover bg-center" style={{ backgroundImage: "url('/images/covers/new-hero.jpg')" }}>
        <div className="absolute inset-0 bg-white/50 backdrop-blur-sm" />
        <div className="container-custom relative z-10 flex flex-col items-center justify-center h-full text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-navy-900 mb-6 max-w-4xl">
            Чистота, которая работает на ваш бизнес
          </h1>
          <p className="text-lg text-slate-700 mb-8 max-w-2xl">
            Профессиональная уборка офисов, магазинов и производств в Минске. Фиксируем цену в договоре, присылаем фото результата и не задаем лишних вопросов.
          </p>
          <Link href={hero.cta1.path} className="btn btn-primary-new px-8 py-4 text-lg">
            Рассчитать стоимость <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
      <NewTrustSignals />
      <NewServices />
    </>
  )
}
