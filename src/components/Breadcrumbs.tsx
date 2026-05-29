import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

interface BreadcrumbItem {
  label: string
  href?: string
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

import { cn } from '@/lib/utils';

export default function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  const allItems = [{ label: 'Главная', href: '/' }, ...items]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: allItems.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: `https://spectrclean.by${item.href}` } : {}),
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className={cn("container-custom py-3", className)}>
        <ol className="flex items-center flex-wrap gap-1 text-sm text-slate-500">
          {allItems.map((item, i) => (
            <li key={i} className="flex items-center">
              {i > 0 && <ChevronRight className="w-3.5 h-3.5 mx-1 text-slate-400" />}
              {item.href && i < allItems.length - 1 ? (
                <Link href={item.href} className="hover:text-indigo-600 transition">
                  {item.label}
                </Link>
              ) : (
                <span className="text-slate-800 font-medium">{item.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  )
}
