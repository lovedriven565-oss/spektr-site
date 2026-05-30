'use client'

import Link from 'next/link';
import { services } from '@/content/site';

export default function ServicesGrid() {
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
          {services.map((service) => (
            <div key={service.id} className="border-r border-b border-border-subtle p-8 md:p-10 interactive-hover group bg-surface-white">
              <div className="mb-stack-md">
                <span className="inline-block border border-border-subtle px-3 py-1 font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest bg-surface-white">{service.tag}</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-stack-sm group-hover:text-primary-container smooth-transition">{service.title}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-stack-lg">{service.description}</p>
              <Link className="inline-flex items-center justify-center w-10 h-10 border border-border-subtle group-hover:border-primary-container group-hover:bg-primary-container group-hover:text-surface-white smooth-transition" href={`/services/${service.id}`}>
                <span className="material-symbols-outlined">arrow_outward</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
