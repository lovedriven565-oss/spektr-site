
'use client';

import { useState } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { 
  ArrowRight, Info, CheckCircle2, Sparkles, Building2, Home, 
  Briefcase, Factory, Warehouse, Store, Droplets, Armchair,
  Send
} from 'lucide-react';
import { prices } from '@/content/site';
import Breadcrumbs from '@/components/Breadcrumbs';
import CostCalculator from '@/components/CostCalculator';
import { BentoGrid, BentoGridItem } from '@/components/ui/bento-grid';
import { motion, AnimatePresence } from 'framer-motion';

const categoryIcons: Record<string, any> = {
  'B2B Контракт': Briefcase,
  'Разовые работы': Sparkles,
  'Специализация': Factory,
  'Окна и фасады': Droplets,
  'Полы и мебель': Armchair,
  'Розница': Store,
};

const categories = [...new Set(prices.items.map(i => i.category))];

export default function PricesPage() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  const filteredItems = prices.items.filter(item => item.category === activeCategory);

  return (
    <div className="bg-black text-white">
      <div className="container-custom py-10 md:py-20">
        <Breadcrumbs items={[{ label: 'Цены' }]} className="mb-8" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Прозрачная стоимость клининга</h1>
          <p className="text-lg text-neutral-400 max-w-3xl">
            Без скрытых наценок и переплат. Называем окончательную цену после бесплатного осмотра объекта.
          </p>
        </motion.div>

        <div className="my-12 flex flex-wrap gap-3 md:gap-4">
          {categories.map((cat) => {
            const Icon = categoryIcons[cat] || Sparkles;
            return (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all whitespace-nowrap border ${activeCategory === cat ? 'bg-white text-black border-white' : 'bg-transparent text-white border-white/20 hover:bg-white/10'}`}
              >
                <Icon className={`w-4 h-4 ${activeCategory === cat ? 'text-emerald-400' : ''}`} />
                {cat}
              </motion.button>
            );
          })}
        </div>

        <motion.div layout>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredItems.map((item, i) => (
                   <div key={i} className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm flex flex-col">
                        <h3 className="font-bold text-lg text-white group-hover:text-emerald-400 transition-colors">
                          {item.service}
                        </h3>
                        <p className="text-sm text-neutral-400 mt-2 flex-grow">{item.note}</p>
                        <div className="flex items-end justify-between mt-6">
                          <div>
                              <div className="text-3xl font-black text-white leading-none">
                                  {item.price}
                              </div>
                              <div className="text-xs text-neutral-400 font-bold uppercase mt-1 tracking-tight">
                                  {item.unit}
                              </div>
                          </div>
                          <Link 
                            href={`/quote?service=${encodeURIComponent(item.service)}`}
                            className="bg-white/10 text-white p-3 rounded-xl hover:bg-white/20 transition-all shadow-md group-hover:scale-105"
                            aria-label="Заказать"
                          >
                            <Send className="w-5 h-5" />
                          </Link>
                        </div>
                    </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      <div className="bg-white/5 py-16 md:py-24">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-10"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-3">Калькулятор стоимости</h2>
              <p className="text-neutral-400">Получите мгновенный ориентировочный расчет стоимости для вашего объекта.</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <CostCalculator />
            </motion.div>
          </div>
        </div>
      </div>

      <div className="container-custom py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">От чего зависит цена?</h2>
            <p className="text-neutral-400 max-w-xl mx-auto">4 фактора, которые влияют на итоговую сумму в договоре.</p>
        </motion.div>
        <BentoGrid className="auto-rows-auto">
            {[
                { title: 'Площадь и тип объекта', text: 'Чем больше площадь, тем ниже цена за квадратный метр. Склады дешевле офисов из-за сложности покрытий.', className: 'lg:col-span-1' },
                { title: 'Степень загрязнения', text: 'Уборка после капремонта требует больше времени и химии, чем обычное поддерживающее обслуживание.', className: 'lg:col-span-1' },
                { title: 'График и время', text: 'Ночные смены и работы в праздничные дни могут иметь повышающий коэффициент.', className: 'lg:col-span-1' },
                { title: 'Дополнительные опции', text: 'Мойка окон на высоте, кристаллизация мрамора или химчистка мебели рассчитываются отдельно.', className: 'lg:col-span-1' },
            ].map((item, i) => (
                <BentoGridItem
                    key={i}
                    title={item.title}
                    description={item.text}
                    icon={<span className="text-2xl font-bold text-emerald-400">{String(i + 1).padStart(2, '0')}</span>}
                    className={`border border-white/10 bg-white/5 backdrop-blur-sm ${item.className}`}
                />
            ))}
        </BentoGrid>
      </div>
    </div>
  );
}
