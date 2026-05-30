'use client'

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolio } from '@/content/site';

const sliderVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 1000 : -1000,
    opacity: 0,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 1000 : -1000,
    opacity: 0,
  }),
};

export default function BeforeAfterSlider() {
  const [[page, direction], setPage] = useState([0, 0]);

  const images = portfolio.filter(p => p.tags.includes('Проект'));

  const imageIndex = page % images.length;

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  return (
    <section className="py-section-gap bg-surface border-t border-border-subtle overflow-hidden">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="mb-stack-lg flex flex-col md:flex-row md:items-end justify-between gap-stack-md border-b border-border-subtle pb-stack-lg">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-2">Наши проекты в деталях</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant">Разница, которую вы можете увидеть и почувствовать.</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => paginate(-1)} 
              className="w-12 h-12 border border-border-subtle flex items-center justify-center hover:bg-surface-container-low smooth-transition"
            >
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <button 
              onClick={() => paginate(1)}
              className="w-12 h-12 border border-border-subtle flex items-center justify-center hover:bg-surface-container-low smooth-transition"
            >
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>
        
        <div className="relative h-[600px]">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={page}
              custom={direction}
              variants={sliderVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: 'spring', stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              className="w-full h-full absolute"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
                <div className="relative overflow-hidden h-full">
                  <motion.img
                    src={images[imageIndex].before}
                    alt={`До - ${images[imageIndex].title}`}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  />
                  <div className="absolute top-4 left-4 bg-error text-on-error px-3 py-1 font-label-caps text-label-caps uppercase tracking-widest">До</div>
                </div>
                <div className="relative overflow-hidden h-full">
                  <motion.img
                    src={images[imageIndex].after}
                    alt={`После - ${images[imageIndex].title}`}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  />
                  <div className="absolute top-4 left-4 bg-secondary text-on-secondary px-3 py-1 font-label-caps text-label-caps uppercase tracking-widest">После</div>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 bg-surface/80 backdrop-blur-sm p-6 w-full">
                <h3 className="font-headline-md text-headline-md text-on-surface">{images[imageIndex].title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">{images[imageIndex].description}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
