'use client'

import { ShieldCheck, Users, FileText, Star } from 'lucide-react';

const trustBadges = [
  { 
    icon: <ShieldCheck className="w-8 h-8" />,
    title: 'Гарантия по договору',
    text: 'Несем полную материальную ответственность за ваше имущество.',
  },
  { 
    icon: <Users className="w-8 h-8" />,
    title: 'Опытные клинеры', 
    text: 'Только штатные сотрудники, прошедшие проверку и обучение.', 
  },
  { 
    icon: <FileText className="w-8 h-8" />,
    title: 'Прозрачная отчетность', 
    text: 'Фото-отчеты и акты выполненных работ в личном кабинете.', 
  },
];

export default function TrustBlock() {
  return (<>
<section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface-white">
      <div className="max-w-container-max mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-section-gap">
          <div className="space-y-stack-lg">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-stack-lg border-b border-border-subtle pb-stack-md">
              Стандарты качества SPEKTR
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-stack-md">
              {trustBadges.map((badge, index) => (
                <div key={index} className={`border border-border-subtle p-6 hover:border-primary-container smooth-transition bg-surface ${index === 2 ? 'sm:col-span-2' : ''}`}>
                  <div className="text-primary-container text-[32px] mb-4">{badge.icon}</div>
                  <h4 className="font-headline-sm text-headline-sm text-on-surface mb-2 font-semibold">{badge.title}</h4>
                  <p className="font-body-md text-[14px] text-on-surface-variant">{badge.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-center border-l border-border-subtle pl-0 lg:pl-stack-lg relative">
            <div className="absolute -left-6 top-10 text-border-subtle opacity-50 hidden lg:block">
              <span className="material-symbols-outlined text-[120px]" style={{fontVariationSettings: "'FILL' 1"}}>format_quote</span>
            </div>
            <div className="mb-stack-md flex items-center gap-2">
              <div className="flex text-accent-warning">
                <Star className="w-6 h-6" />
                <Star className="w-6 h-6" />
                <Star className="w-6 h-6" />
                <Star className="w-6 h-6" />
                <Star className="w-6 h-6" />
              </div>
              <span className="font-label-caps text-label-caps text-on-surface font-bold">4.9+</span>
              <span className="text-[12px] text-text-muted ml-2">Отзывы в Google</span>
            </div>
            <h3 className="font-headline-md text-headline-md text-on-surface mb-stack-lg italic leading-relaxed">
              "Нас рекомендуют лидеры рынка. Работаем на репутацию с 2014 года. Идеальная чистота без лишних вопросов."
            </h3>
            <div className="flex items-center gap-4 border-t border-border-subtle pt-stack-md">
              <div className="w-12 h-12 bg-surface-variant rounded-none border border-border-subtle flex items-center justify-center">
                <span className="material-symbols-outlined text-on-surface-variant">apartment</span>
              </div>
              <div>
                <div className="font-label-caps text-label-caps text-on-surface uppercase tracking-widest font-bold">Корпоративные клиенты</div>
                <div className="text-[14px] text-text-muted">Более 500 офисов в обслуживании</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
