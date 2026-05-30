"use client"

import Link from 'next/link'
import { navigation, contacts, siteConfig } from '@/content/site'

export default function NewFooter() {
  return (
    <footer className="bg-surface dark:bg-on-surface font-body-md text-body-md border-t border-border-subtle dark:border-outline-variant w-full bottom-0">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-stack-lg px-margin-desktop py-section-gap max-w-container-max mx-auto">
        <div className="col-span-1 md:col-span-2">
          <a className="font-headline-md text-headline-md font-bold tracking-tight text-on-surface dark:text-surface mb-stack-md block" href="#">SPEKTR</a>
          <p className="text-text-muted dark:text-outline max-w-md mt-4">{siteConfig.description}</p>
        </div>
        <div>
          <h4 className="font-label-caps text-label-caps uppercase text-on-surface dark:text-surface mb-stack-md">Legal & Info</h4>
          <ul className="space-y-3">
            <li><a className="text-text-muted dark:text-outline hover:text-primary dark:hover:text-primary-fixed transition-colors opacity-80 hover:opacity-100" href="/privacy">Privacy Policy</a></li>
            <li><a className="text-text-muted dark:text-outline hover:text-primary dark:hover:text-primary-fixed transition-colors opacity-80 hover:opacity-100" href="/terms">Terms of Service</a></li>
          </ul>
        </div>
        <div className="flex flex-col justify-between">
          <div>
            <h4 className="font-label-caps text-label-caps uppercase text-on-surface dark:text-surface mb-stack-md">Contact</h4>
            <p className="text-text-muted dark:text-outline opacity-80">{contacts.email}</p>
            <p className="text-text-muted dark:text-outline opacity-80">{contacts.phone}</p>
          </div>
          <div className="mt-stack-lg md:mt-0">
            <p className="text-text-muted dark:text-outline text-sm uppercase tracking-wider opacity-60">© {new Date().getFullYear()} {siteConfig.name}. ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
