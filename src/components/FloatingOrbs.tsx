'use client'

import { motion } from 'framer-motion'

const orbs = [
  { size: 300, x: '10%', y: '20%', delay: 0, duration: 20, color: 'from-emerald-500/20 to-gold-400/10' },
  { size: 200, x: '70%', y: '10%', delay: 2, duration: 25, color: 'from-gold-400/15 to-emerald-500/10' },
  { size: 250, x: '80%', y: '60%', delay: 4, duration: 22, color: 'from-emerald-600/15 to-gold-500/10' },
  { size: 180, x: '20%', y: '70%', delay: 1, duration: 18, color: 'from-gold-500/20 to-emerald-400/10' },
]

export default function FloatingOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full bg-gradient-to-br ${orb.color} blur-3xl`}
          style={{
            width: orb.size,
            height: orb.size,
            left: orb.x,
            top: orb.y,
          }}
          animate={{
            x: [0, 30, -20, 10, 0],
            y: [0, -20, 15, -10, 0],
            scale: [1, 1.1, 0.95, 1.05, 1],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: orb.delay,
          }}
        />
      ))}
    </div>
  )
}
