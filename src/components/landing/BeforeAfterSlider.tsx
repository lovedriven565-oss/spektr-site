'use client'

import { useState, useEffect, useRef } from 'react';

export default function BeforeAfterSlider() {
  const [sliderValue, setSliderValue] = useState(50);
  const sliderRef = useRef<HTMLDivElement>(null);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderValue(Number(e.target.value));
  };

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const beforeContainer = slider.querySelector('#before-image-container') as HTMLDivElement | null;
    const handle = slider.querySelector('#slider-handle') as HTMLDivElement | null;
    const beforeImg = beforeContainer?.querySelector('img') as HTMLImageElement | null;

    if (!beforeContainer || !handle || !beforeImg) return;

    const updateSlider = () => {
      const val = sliderValue;
      beforeContainer.style.width = val + '%';
      handle.style.left = val + '%';
      const containerWidth = slider.offsetWidth;
      beforeImg.style.width = containerWidth + 'px';
    };

    updateSlider();

    window.addEventListener('resize', updateSlider);

    return () => {
      window.removeEventListener('resize', updateSlider);
    };
  }, [sliderValue]);

  return (
    <section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-surface-white border-t border-border-subtle">
      <div className="max-w-container-max mx-auto">
        <div className="mb-stack-lg border-b border-border-subtle pb-stack-lg">
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-2">Результат, который говорит сам за себя</h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">Мы превращаем хаос в идеальное рабочее пространство.</p>
        </div>
        <div ref={sliderRef} className="relative w-full aspect-video md:aspect-[21/9] overflow-hidden group cursor-ew-resize" id="before-after-slider">
          <img alt="После уборки" className="absolute inset-0 w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJ9Z4pW1sC_ZUApoEarf39Mi7vijgK-20vBW1Y44L44Q1dN8ApAuz7Yyj1onMBg6iVXddXmB01OlcJ5KRsTd1n6ZOqIBu_qfmgSvp4M8GOdSNPm0HzVjVYuN4eG9Wl5SEcr1ppBMIATazhisArZl49yDZZmTjsVL3b2O3yCHOx-zQrQovULoT1a65mlb-3YN1h8Fog0two7nAXYzYrKNI1Yzftkf884UOj2tOHM435jMJfGhoXQaYQoJtNV2Esm8U1DcsuYmwImA"/>
          <div className="absolute bottom-8 right-8 z-20 bg-surface-white/90 px-4 py-2 font-label-caps text-label-caps uppercase tracking-widest">ПОСЛЕ</div>
          <div className="absolute inset-0 w-1/2 overflow-hidden border-r-2 border-primary-container z-10" id="before-image-container">
            <img alt="До уборки" className="absolute inset-0 w-full h-full object-cover max-w-none" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4o0RRxKNv8iZMQTLFFj3jRPo9VOw4N81DVQfJ6a-NjRtM1Qbe8Mw2LCnIlrICGjM2oiF1RRjD8-Z31ixXiIou6nfc7NI4Sgt3th5KKGIbyDTqGYf4xM4bbYmztoC7icVrnWDP-1PYi8t1Oaa_OVItzm_222vJMRPFpyS2xFFqBguoKr0njxhHMQkjvJrWbN9YX2KE07YIQXHq5vpNpStx6Ih8nC6CnJPfCZ6LyjrRNIQh6kY_XRyf2c01QJ8zsbTPN1KswhtcxQ" style={{width: '100vw'}}/>
            <div className="absolute bottom-8 left-8 z-20 bg-primary-container text-surface-white px-4 py-2 font-label-caps text-label-caps uppercase tracking-widest">ДО</div>
          </div>
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 z-30 pointer-events-none flex items-center justify-center" id="slider-handle" style={{left: '50%'}}>
            <div className="w-10 h-10 bg-primary-container rounded-full flex items-center justify-center shadow-xl">
              <span className="material-symbols-outlined text-surface-white">unfold_more</span>
            </div>
          </div>
          <input className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-40" id="comparison-range" max="100" min="0" type="range" value={sliderValue} onChange={handleSliderChange}/>
        </div>
      </div>
    </section>
  );
}
