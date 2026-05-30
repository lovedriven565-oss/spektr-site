'use client'

import { useState } from 'react';
import Link from "next/link";
import { navigation } from "@/content/site";
import { Menu, X } from 'lucide-react';

export default function NewHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="bg-surface-white/90 backdrop-blur-md w-full top-0 sticky z-50 border-b border-border-subtle">
      <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-6 max-w-container-max mx-auto">
        <Link className="font-headline-lg text-headline-lg font-black tracking-tighter text-on-surface hover:opacity-70 transition-opacity duration-300" href="/">
          SPEKTR
        </Link>
        <div className="hidden md:flex gap-8 items-center">
          <Link className="text-secondary font-bold border-b-2 border-secondary font-label-caps text-label-caps uppercase tracking-widest pb-1 hover:opacity-70 transition-opacity duration-300" href="/b2b">Business</Link>
          <Link className="text-on-surface-variant hover:text-on-surface transition-colors font-label-caps text-label-caps uppercase tracking-widest pb-1 hover:opacity-70 duration-300" href="/">Home</Link>
          <Link className="text-on-surface-variant hover:text-on-surface transition-colors font-label-caps text-label-caps uppercase tracking-widest pb-1 hover:opacity-70 duration-300" href="/prices">Prices</Link>
          <Link className="text-on-surface-variant hover:text-on-surface transition-colors font-label-caps text-label-caps uppercase tracking-widest pb-1 hover:opacity-70 duration-300" href="/contacts">Contacts</Link>
        </div>
        <a className="hidden md:inline-flex bg-primary-container text-surface-white px-6 py-3 font-label-caps text-label-caps uppercase tracking-widest rounded-none hover:bg-primary transition-colors duration-200 scale-95 hover:scale-100 ease-in-out" href="/quote">
          Book Now
        </a>
        <button className="md:hidden text-on-surface" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="flex flex-col items-center gap-4 py-4">
            <Link className="text-secondary font-bold border-b-2 border-secondary font-label-caps text-label-caps uppercase tracking-widest pb-1 hover:opacity-70 transition-opacity duration-300" href="/b2b" onClick={() => setIsMenuOpen(false)}>Business</Link>
            <Link className="text-on-surface-variant hover:text-on-surface transition-colors font-label-caps text-label-caps uppercase tracking-widest pb-1 hover:opacity-70 duration-300" href="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link className="text-on-surface-variant hover:text-on-surface transition-colors font-label-caps text-label-caps uppercase tracking-widest pb-1 hover:opacity-70 duration-300" href="/prices" onClick={() => setIsMenuOpen(false)}>Prices</Link>
            <Link className="text-on-surface-variant hover:text-on-surface transition-colors font-label-caps text-label-caps uppercase tracking-widest pb-1 hover:opacity-70 duration-300" href="/contacts" onClick={() => setIsMenuOpen(false)}>Contacts</Link>
            <a className="hidden md:inline-flex bg-primary-container text-surface-white px-6 py-3 font-label-caps text-label-caps uppercase tracking-widest rounded-none hover:bg-primary transition-colors duration-200 scale-95 hover:scale-100 ease-in-out" href="/quote" onClick={() => setIsMenuOpen(false)}>
              Book Now
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
