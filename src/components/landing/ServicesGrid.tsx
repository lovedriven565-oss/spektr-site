'use client'

import Link from 'next/link';
import { services } from '@/content/site';

const tags = ['B2B', 'Комплекс', 'Спец', 'Детали', 'Химчистка'];
const featuredImages = [
  null,
  '/images/covers/blog-general-cleaning.webp',
  null,
  null,
  '/images/covers/blog-sofa.webp',
];

export default function ServicesGrid() {
  const displayedServices = services.slice(0, 5);

  return (
    <section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface-white border-t border-b border-border-subtle">
      <div className="max-w-container-max mx-auto">
        <div className="mb-stack-lg flex flex-col md:flex-row md:items-end justify-between gap-stack-md border-b border-border-subtle pb-stack-lg">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-2">Ключевые направления</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant">Профессиональный подход к любой задаче</p>
          </div>
          <Link className="font-label-caps text-label-caps text-primary-container uppercase tracking-widest hover:text-primary smooth-transition inline-flex items-center gap-1" href="/services">
            Все услуги <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-l border-t border-border-subtle">
          {displayedServices.map((service, i) => {
            const isFeatured = featuredImages[i] !== null;
            const isWide = i === 4;

            if (isFeatured) {
              return (
                <div
                  key={service.id}
                  className={`border-r border-b border-border-subtle relative overflow-hidden group bg-surface-white h-full min-h-[300px] ${isWide ? 'md:col-span-2' : ''}`}
                >
                  <img
                    alt={service.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 smooth-transition mix-blend-multiply"
                    src={featuredImages[i]!}
                  />
                  <div className={`absolute inset-0 ${isWide ? 'bg-gradient-to-r from-surface-white via-surface-white/90 to-transparent' : 'bg-gradient-to-t from-surface-white via-surface-white/80 to-transparent'}`}></div>
                  <div className={`absolute ${isWide ? 'inset-y-0 left-0 p-8 md:p-10 z-10 flex flex-col justify-center max-w-md' : 'bottom-0 left-0 w-full p-8 md:p-10 z-10'}`}>
                    <div className="mb-stack-md self-start">
                      <span className="inline-block border border-border-subtle px-3 py-1 font-label-caps text-label-caps text-on-surface uppercase tracking-widest bg-surface-white/90">
                        {tags[i]}
                      </span>
                    </div>
                    <h3 className="font-headline-md text-headline-md text-on-surface mb-stack-sm">{service.title}</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant mb-stack-lg">{service.description}</p>
                    {isWide ? (
                      <Link className="inline-flex items-center gap-2 font-label-caps text-label-caps text-primary-container uppercase tracking-widest group-hover:text-primary smooth-transition" href={`/services/${service.id}`}>
                        Подробнее <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                      </Link>
                    ) : null}
                  </div>
                </div>
              );
            }

            return (
              <div key={service.id} className="border-r border-b border-border-subtle p-8 md:p-10 interactive-hover group bg-surface-white">
                <div className="mb-stack-md">
                  <span className="inline-block border border-border-subtle px-3 py-1 font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest bg-surface-white">
                    {tags[i]}
                  </span>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-stack-sm group-hover:text-primary-container smooth-transition">{service.title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-stack-lg">{service.description}</p>
                <Link className="inline-flex items-center justify-center w-10 h-10 border border-border-subtle group-hover:border-primary-container group-hover:bg-primary-container group-hover:text-surface-white smooth-transition" href={`/services/${service.id}`}>
                  <span className="material-symbols-outlined">arrow_outward</span>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
