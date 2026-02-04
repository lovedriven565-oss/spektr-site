import Link from 'next/link'
import { ArrowRight, Shield, CalendarRange, ClipboardCheck, Home } from 'lucide-react'
import { hero, homeBlocks, specializations } from '@/content/site'

export default function HomePage() {
  return (
    <>
      {/* Hero секция */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{hero.title}</h1>
            <p className="text-lg md:text-xl text-slate-700 mb-8">
              {hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={hero.cta1.path}
                className="btn btn-primary text-center px-8 py-3"
              >
                {hero.cta1.text}
              </Link>
              <Link
                href={hero.cta2.path}
                className="btn btn-outline text-center px-8 py-3"
              >
                {hero.cta2.text}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Блок с плитками */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Плитка "Контракт" */}
            <div className="card hover:-translate-y-1">
              <div className="mb-4 flex items-center">
                <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center mr-4">
                  <ClipboardCheck className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{homeBlocks.contract.title}</h3>
              </div>
              <p className="text-slate-700">
                {homeBlocks.contract.description}
              </p>
            </div>

            {/* Плитка "Проекты" */}
            <div className="card hover:-translate-y-1">
              <div className="mb-4 flex items-center">
                <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center mr-4">
                  <CalendarRange className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{homeBlocks.projects.title}</h3>
              </div>
              <p className="text-slate-700">
                {homeBlocks.projects.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Блок "Специализации" */}
      <section className="py-16 bg-slate-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold mb-12 text-center">Отраслевые решения</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {specializations.map((spec) => (
              <div key={spec.id} className="card hover:-translate-y-1">
                <div className="mb-4 flex items-center">
                  {/* Здесь можно динамически использовать иконки, но для простоты сделаем так */}
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 flex items-center justify-center mr-4">
                    <span className="text-white text-2xl font-bold">{spec.title.charAt(0)}</span>
                  </div>
                  <h3 className="text-xl font-semibold">{spec.title}</h3>
                </div>
                <p className="text-slate-700 mb-4">
                  {spec.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Блок "Доверие" */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center">
                <Shield className="w-8 h-8 text-primary" />
              </div>
            </div>
            <h2 className="text-3xl font-bold mb-6 text-center">{homeBlocks.trust.title}</h2>
            <p className="text-lg text-center text-slate-700">
              {homeBlocks.trust.description}
            </p>
          </div>
        </div>
      </section>

      {/* Блок "Частным клиентам" */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                <Home className="w-8 h-8 text-white" />
              </div>
            </div>
            <h2 className="text-3xl font-bold mb-6">{homeBlocks.private.title}</h2>
            <p className="text-lg mb-8">
              {homeBlocks.private.description}
            </p>
            <Link
              href={homeBlocks.private.path}
              className="inline-flex items-center btn bg-white text-indigo-600 hover:bg-indigo-50"
            >
              Узнать больше <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
