'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { hero } from '@/content/site'

export default function AnimatedCTA() {
  return (
    <Link href={hero.cta1.path}>
      <motion.button
        className="btn btn-primary-new px-8 py-4 text-lg shadow-lg shadow-emerald-500/30"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
      >
        Рассчитать стоимость <ArrowRight className="ml-2 w-5 h-5" />
      </motion.button>
    </Link>
  )
}
