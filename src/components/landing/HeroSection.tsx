import Image from 'next/image'
import { hero } from '@/content/site'

export default function HeroSection() {
  return (
    <section className="relative min-h-[80vh] flex items-center border-b border-border-subtle">
      <div className="absolute inset-0 z-0">
        <Image
          priority
          src="/images/covers/new-hero.jpg"
          alt="Профессиональный клининг в Минске"
          fill
          className="w-full h-full object-cover opacity-90"
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAeEAABAwUBAQAAAAAAAAAAAAABAAIDBAUREgYHIv/EABQBAQAAAAAAAAAAAAAAAAAAAAD/xABQBAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AI2ky2s06c3qW9uQ7gC4D76X2pYnySOe8lz3ElxJ5JJ5KoooP//Z"
        />
        <div className="absolute inset-0 bg-surface/40 backdrop-blur-[2px]"></div>
      </div>
      <div className="relative z-10 w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto py-section-gap">
        <div className="max-w-2xl bg-surface p-8 md:p-12 border border-border-subtle">
          <span className="inline-block border border-border-subtle px-3 py-1 font-label-caps text-label-caps text-on-surface-variant uppercase mb-stack-lg">{hero.tagline}</span>
          <h1 className="font-display-xl-mobile text-display-xl-mobile md:font-display-xl md:text-display-xl text-on-surface mb-stack-md text-balance">
            Чистота, которая работает на ваш бизнес
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-stack-lg text-balance">
            {hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-stack-md">
            <a className="inline-flex items-center justify-center bg-secondary text-on-secondary px-8 py-4 font-label-caps text-label-caps uppercase tracking-widest btn-transition hover:bg-secondary/90 rounded-DEFAULT" href="#calculator">
                Calculate Cost
            </a>
            <a className="inline-flex items-center justify-center border border-primary-container text-primary-container px-8 py-4 font-label-caps text-label-caps uppercase tracking-widest btn-transition hover:bg-primary-container hover:text-on-primary rounded-DEFAULT" href="#process">
                Our Process
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
