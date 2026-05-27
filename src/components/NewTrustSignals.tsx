"use client"

import { ShieldCheck, Users, FileText } from 'lucide-react'

const trustBadges = [
  { icon: <ShieldCheck className="w-8 h-8 text-blue-600" />, text: 'Работаем по договору с гарантией' },
  { icon: <Users className="w-8 h-8 text-blue-600" />, text: 'Клинеры с опытом от 2 лет' },
  { icon: <FileText className="w-8 h-8 text-blue-600" />, text: 'Присылаем фото-отчеты' },
]

export default function NewTrustSignals() {
  return (
    <section className="bg-white py-16">
      <div className="container-custom mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {trustBadges.map((badge, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="mb-4">
                {badge.icon}
              </div>
              <p className="text-lg font-semibold text-navy-900">{badge.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
