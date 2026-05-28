import Link from 'next/link'
import { Mail, ArrowRight } from 'lucide-react'
import { hero, contacts } from '@/content/site'
import type { ServiceLanding } from '@/content/serviceLandings'
import type { Location } from '@/content/locations'

interface ServiceCTAProps {
  service: ServiceLanding;
  location: Location;
}

export default function ServiceCTA({ service, location }: ServiceCTAProps) {
  const h1 = `${service.h1} в ${location.name_prepositional}`
  const mailtoLink = `mailto:${contacts.email}?subject=${encodeURIComponent(`Запрос КП — ${h1}`)}&body=${encodeURIComponent(`Добрый день!\n\nИнтересует услуга: ${h1}\n\nТип объекта: \nАдрес/район: ${location.name}\nПлощадь (м²): \nДополнительная информация: \n\nКонтактные данные:\nИмя: \nТелефон: \n\nС уважением,`)}`

  return (
    <section className="py-16 md:py-20 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />
      <div className="container-custom relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Готовы навести порядок в {location.name_prepositional}?</h2>
          <p className="text-lg text-white/80 mb-8">
            Оставьте заявку, и мы рассчитаем стоимость уборки для вашего объекта.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={hero.cta1.path} className="btn bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg shadow-black/10">
              {hero.cta1.text} <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            <a href={mailtoLink} className="btn bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 border border-white/20">
              <Mail className="w-4 h-4 mr-2" /> Написать на email
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 justify-center text-sm text-white/70">
            <span>✓ Аудит бесплатно</span>
            <span>✓ Расчёт за 24 часа</span>
            <span>✓ {service.slug.includes('private') || service.slug.includes('general') || service.slug.includes('remont') ? 'Гарантия 24 часа' : 'Договор с мат. ответственностью'}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
