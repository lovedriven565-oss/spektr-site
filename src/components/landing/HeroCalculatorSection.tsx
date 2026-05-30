'use client'

import { useState, useEffect } from 'react';

export default function HeroCalculatorSection() {
  const [area, setArea] = useState(150);
  const [price, setPrice] = useState(750);

  useEffect(() => {
    const baseRate = 5;
    setPrice(Math.floor(area * baseRate));
  }, [area]);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setArea(Number(e.target.value));
  };

  return (<>
<section className="pt-section-gap pb-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto relative overflow-hidden">
       <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
         <div className="lg:col-span-7 flex flex-col gap-stack-lg z-10">
           <h1 className="font-display-xl-mobile text-display-xl-mobile md:font-display-xl md:text-display-xl text-on-surface">
             Чистота, которая работает на ваш бизнес
           </h1>
           <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
             Берем на себя всю рутину по уборке вашего бизнеса. Работаем по официальному договору, фиксируем цены и сроки.
           </p>
           <div className="flex flex-wrap gap-4 pt-stack-sm">
             <a className="bg-primary-container text-surface-white px-8 py-4 font-label-caps text-label-caps uppercase tracking-widest hover:bg-primary smooth-transition inline-flex items-center gap-2" href="#calculator">
               Рассчитать стоимость
               <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
             </a>
           </div>
         </div>
         <div className="lg:col-span-5 glass-panel p-8 md:p-12 z-10 relative" id="calculator">
           <div className="absolute top-0 right-0 p-4 opacity-10">
             <span className="material-symbols-outlined text-[64px]" style={{fontVariationSettings: "'FILL' 1"}}>cleaning_services</span>
           </div>
           <h3 className="font-headline-md text-headline-md text-on-surface mb-stack-lg border-b border-border-subtle pb-4">
             Рассчитайте стоимость уборки
           </h3>
           <div className="space-y-stack-lg">
             <div>
               <div className="flex justify-between items-end mb-stack-sm">
                 <label className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Площадь помещения</label>
                 <div className="font-headline-lg text-headline-lg text-on-surface">
                   <span className="">{area}</span> <span className="text-body-lg text-text-muted">м²</span>
                 </div>
               </div>
               <div className="relative pt-4 pb-2">
                 <div className="absolute w-full h-[2px] bg-border-subtle top-1/2 -translate-y-1/2"></div>
                 <div className="absolute h-[2px] bg-primary-container top-1/2 -translate-y-1/2" style={{width: `${((area - 20) / (1000 - 20)) * 100}%`}}></div>
                 <input className="w-full relative z-10 h-2 opacity-0 cursor-pointer" id="area-slider" max="1000" min="20" type="range" value={area} onChange={handleSliderChange}/>
                 <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-primary-container border-2 border-surface-white rounded-full shadow-sm pointer-events-none" style={{left: `calc(${((area - 20) / (1000 - 20)) * 100}% - 8px)`}}></div>
               </div>
               <div className="flex justify-between text-label-caps font-label-caps text-text-muted mt-2">
                 <span className="">20 м²</span>
                 <span className="">1000 м²</span>
               </div>
             </div>
             <div className="pt-stack-md border-t border-border-subtle">
               <div className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest mb-2">Ориентировочная стоимость</div>
               <div className="font-display-xl-mobile text-display-xl-mobile text-[#2ECC71]">
                 <span className="">{price}</span> <span className="text-headline-md font-headline-md">BYN</span>
               </div>
               <p className="text-[12px] text-text-muted mt-2">*Точная стоимость рассчитывается после осмотра объекта</p>
             </div>
             <a href="/quote" className="block w-full border border-primary-container text-primary-container py-4 font-label-caps text-label-caps uppercase tracking-widest text-center hover:bg-primary-container hover:text-surface-white smooth-transition">
               Оставить заявку
             </a>
           </div>
         </div>
       </div>
     </section>
    </>
  );
}
