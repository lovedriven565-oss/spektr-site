import variants from './image-variants.json'

// images.unoptimized=true (Cloudflare Pages) disables next/image srcset
// generation. We pre-generate "<name>-414w.webp" and "<name>-828w.webp"
// variants (gen-responsive.mjs) and resolve them through this manifest instead.
const table = variants as Record<string, { w: number; xs?: string; sm: string }>

export function responsiveSrcSet(src: string): string | undefined {
  const v = table[src]
  if (!v) return undefined
  const small = v.xs ? `${v.xs} 414w, ` : ''
  return `${small}${v.sm} 828w, ${src} ${v.w}w`
}
