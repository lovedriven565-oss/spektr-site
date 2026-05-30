'use client'

import { useState } from 'react';
import Link from "next/link";
import { navigation } from "@/content/site";
import { Menu, X } from 'lucide-react';

export default function NewHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-surface/80 dark:bg-on-surface/80 backdrop-blur-md w-full top-0 sticky border-b border-border-subtle dark:border-outline-variant z-50">
      <div className="flex justify-between items-center w-full px-margin-desktop py-6 max-w-container-max mx-auto">
        <Link className="font-headline-lg text-headline-lg font-black tracking-tighter text-on-surface dark:text-surface scale-95 duration-200 ease-in-out hover:opacity-70 transition-opacity duration-300" href="/">SPEKTR</Link>
        <nav className="hidden md:flex gap-stack-lg">
          {navigation.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant dark:text-text-muted hover:text-on-surface transition-colors scale-95 duration-200 ease-in-out"
            >
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block">
          <a className="inline-flex items-center justify-center bg-secondary text-on-secondary px-6 py-3 font-label-caps text-label-caps uppercase tracking-widest hover:bg-secondary/90 transition-colors duration-300 btn-transition rounded-DEFAULT" href="#calculator">Book Now</a>
        </div>
        <button aria-label="Menu" className="md:hidden text-on-surface" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {isMenuOpen && (
        <div className="md:hidden">
          <nav className="flex flex-col items-center gap-stack-md py-4">
            {navigation.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant dark:text-text-muted hover:text-on-surface transition-colors scale-95 duration-200 ease-in-out"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <a className="inline-flex items-center justify-center bg-secondary text-on-secondary px-6 py-3 font-label-caps text-label-caps uppercase tracking-widest hover:bg-secondary/90 transition-colors duration-300 btn-transition rounded-DEFAULT" href="#calculator">Book Now</a>
          </nav>
        </div>
      )}
    </header>
  )
}
