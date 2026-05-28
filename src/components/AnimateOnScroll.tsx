'use client';

import { motion } from 'framer-motion';

const AnimateOnScroll = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  const variants = {
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay } },
    hidden: { opacity: 0, y: 20 },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={variants}
    >
      {children}
    </motion.div>
  );
};

export default AnimateOnScroll;