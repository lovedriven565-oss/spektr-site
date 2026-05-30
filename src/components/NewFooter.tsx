"use client"

import Link from 'next/link'
import { navigation, contacts, siteConfig } from '@/content/site'

export default function NewFooter() {
  return (
    <footer className="bg-surface border-t border-border-subtle w-full bottom-0">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-stack-lg px-margin-mobile md:px-margin-desktop py-section-gap max-w-container-max mx-auto">
        <div className="col-span-1 md:col-span-1 flex flex-col justify-between">
          <div>
            <h2 className="font-headline-md text-headline-md font-bold tracking-tight text-on-surface mb-4">SPEKTR</h2>
            <p className="font-body-md text-body-md text-text-muted max-w-xs mb-6">Профессиональный клининг в Минске для бизнеса и дома.</p>
          </div>
          <p className="font-label-caps text-label-caps text-text-muted opacity-80 uppercase tracking-widest">
            © {new Date().getFullYear()} Спектр Клининг.<br/>Все права защищены. v5.0
          </p>
        </div>
        <div className="col-span-1 flex flex-col gap-4">
          <h4 className="font-label-caps text-label-caps text-on-surface uppercase tracking-widest mb-2 border-b border-border-subtle pb-2">Навигация</h4>
          <Link className="font-body-md text-body-md text-text-muted hover:text-primary transition-colors duration-200" href="/b2b">Для бизнеса</Link>
          <Link className="font-body-md text-body-md text-text-muted hover:text-primary transition-colors duration-200" href="/">Для дома</Link>
          <Link className="font-body-md text-body-md text-text-muted hover:text-primary transition-colors duration-200" href="/services">Услуги</Link>
          <Link className="font-body-md text-body-md text-text-muted hover:text-primary transition-colors duration-200" href="/prices">Цены</Link>
        </div>
        <div className="col-span-1 flex flex-col gap-4">
          <h4 className="font-label-caps text-label-caps text-on-surface uppercase tracking-widest mb-2 border-b border-border-subtle pb-2">Контакты</h4>
          <a className="font-body-md text-body-md text-text-muted hover:text-primary transition-colors duration-200" href={`tel:${contacts.phone}`}>{contacts.phone}</a>
          <a className="font-body-md text-body-md text-text-muted hover:text-primary transition-colors duration-200" href={`mailto:${contacts.email}`}>{contacts.email}</a>
          <p className="font-body-md text-[14px] text-text-muted mt-2">Минск и Минский район</p>
        </div>
        <div className="col-span-1 flex flex-col gap-4">
          <h4 className="font-label-caps text-label-caps text-on-surface uppercase tracking-widest mb-2 border-b border-border-subtle pb-2">Информация</h4>
          <Link className="font-body-md text-[14px] text-text-muted hover:text-primary transition-colors duration-200" href="/privacy">Политика конфиденциальности</Link>
          <Link className="font-body-md text-[14px] text-text-muted hover:text-primary transition-colors duration-200" href="/terms">Условия использования</Link>
        </div>
      </div>
    </footer>
  )
}
