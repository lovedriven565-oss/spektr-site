import Link from 'next/link'
import { Phone } from 'lucide-react'
import type { ServiceLanding } from '@/content/serviceLandings'
import type { Location } from '@/content/locations'
import { contacts, hero } from '@/content/site'

interface ServiceHeroProps {
  service: ServiceLanding;
  location: Location;
}

export default function ServiceHero({ service, location }: ServiceHeroProps) {
  const h1 = `${service.h1} в ${location.name_prepositional}`

  return (
    <section className="hero-gradient py-16 md:py-24">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-6 gradient-text">{h1}</h1>
          <p className="text-lg text-slate-300 mb-8">{service.offer}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={hero.cta1.path} className="btn btn-primary">
              {hero.cta1.text}
            </Link>
            <a href={`tel:${contacts.phone}`} className="btn bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 border border-white/20">
              <Phone className="w-4 h-4 mr-2" /> {contacts.phone}
            </a>
          </div>
          <p className="mt-6 text-2xl font-bold gradient-text">{service.priceFrom}</p>
        </div>
      </div>
    </section>
  )
}
