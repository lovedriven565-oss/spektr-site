import Image from 'next/image'
import { hero } from '@/content/site'
import AnimatedCTA from './AnimatedCTA'

export default function HeroSection() {
  return (
    <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center">
      <Image
        priority
        src="/images/covers/new-hero.jpg"
        alt="Профессиональный клининг в Минске"
        fill
        className="object-cover object-center"
        placeholder="blur"
        blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAeEAABAwUBAQAAAAAAAAAAAAABAAIDBAUREgYHIv/EABQBAQAAAAAAAAAAAAAAAAAAAAD/xABQBAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AI2ky2s06c3qW9uQ7gC4D76X2pYnySOe8lz3ElxJ5JJ5KoooP//Z"
      />
      <div className="absolute inset-0 bg-navy-900/50 backdrop-blur-sm" />
      <div className="container-custom relative z-10 flex flex-col items-center text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 max-w-4xl shadow-black/50 [text-shadow:0_2px_4px_var(--tw-shadow)]">
          Чистота, которая работает на ваш бизнес
        </h1>
        <p className="text-lg text-slate-200 mb-8 max-w-2xl shadow-black/50 [text-shadow:0_1px_3px_var(--tw-shadow)]">
          {hero.subtitle}
        </p>
        <AnimatedCTA />
      </div>
    </section>
  )
}
