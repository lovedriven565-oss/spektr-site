import '../styles/WorldHero.css'
import Image from 'next/image'
import Link from 'next/link'
import { Check, ArrowUpRight } from 'lucide-react'
import type { WorldDef } from '../data/home'
import SlotsCounter from './SlotsCounter'

export default function WorldHero({ world, showSlots = true }: { world: WorldDef; showSlots?: boolean }) {
  return (
    <section className="v2-world-hero" aria-label={world.eyebrow}>
      <div className="v2-world-hero__media">
        {world.heroVideoMp4 ? (
          <>
            <Image
              src={world.heroPoster ?? world.cover}
              alt=""
              fill
              priority
              sizes="100vw"
              className="v2-world-hero__img"
              aria-hidden="true"
            />
            <video
              className="v2-world-hero__bg-video"
              src={world.heroVideoMp4}
              poster={world.heroPoster}
              autoPlay
              muted
              loop
              playsInline
              aria-hidden="true"
            />
          </>
        ) : (
          <Image
            src={world.cover}
            alt={world.title}
            fill
            priority
            sizes="100vw"
            className="v2-world-hero__img"
          />
        )}
        <span className="v2-world-hero__veil" />
      </div>
      <div className="v2-container v2-world-hero__content">
        <span className="v2-eyebrow v2-world-hero__eyebrow">{world.eyebrow}</span>
        <h1 className="v2-display v2-world-hero__title">{world.title}</h1>
        <p className="v2-lede v2-world-hero__sub">{world.subtitle}</p>
        <ul className="v2-world-hero__bullets">
          {world.bullets.map((b) => (
            <li key={b}>
              <Check size={16} strokeWidth={2.5} />
              {b}
            </li>
          ))}
        </ul>
        <Link href="/#cta" className="v2-btn v2-btn--accent v2-world-hero__cta">
          {world.cta}
          <ArrowUpRight size={18} />
        </Link>
        {showSlots && (
          <div className="v2-world-hero__slots">
            <SlotsCounter />
          </div>
        )}
      </div>
    </section>
  )
}
