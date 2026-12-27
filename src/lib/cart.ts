import { findProduct, type Product } from './products'

export interface Line {
  slug: string
  size: string
  qty: number
}
export const MAX_QTY = 10
export const FREE_FROM = 600
export const SHIPPING = 35

const same = (a: Line, slug: string, size: string) => a.slug === slug && a.size === size
const clamp = (n: number) => Math.min(MAX_QTY, Math.max(1, Math.round(n)))

/** The same article in another size is a separate line. */
export function add(lines: Line[], slug: string, size: string, qty: number): Line[] {
  return lines.some((l) => same(l, slug, size)) ? lines.map((l) => (same(l, slug, size) ? { ...l, qty: clamp(l.qty + qty) } : l)) : [...lines, { slug, size, qty: clamp(qty) }]
}
export function setQty(lines: Line[], slug: string, size: string, qty: number): Line[] {
  return qty < 1 ? lines.filter((l) => !same(l, slug, size)) : lines.map((l) => (same(l, slug, size) ? { ...l, qty: clamp(qty) } : l))
}

/** Drops anything in a saved cart that no longer matches the catalogue. */
export function restore(raw: unknown): Line[] {
  if (!Array.isArray(raw)) return []
  return raw.filter((l): l is Line => {
    const x = findProduct(l?.slug)
    return !!x && Number.isInteger(l.qty) && l.qty >= 1 && l.qty <= MAX_QTY && (x.sizes.length ? x.sizes.includes(l.size) : l.size === '')
  })
}

export function totals(lines: Line[]) {
  const items = lines.map((l) => ({ ...l, product: findProduct(l.slug) as Product }))
  const count = lines.reduce((n, l) => n + l.qty, 0)
  const subtotal = items.reduce((n, l) => n + l.qty * l.product.price, 0)
  const shipping = !count || subtotal >= FREE_FROM ? 0 : SHIPPING
  return { items, count, subtotal, shipping, total: subtotal + shipping, missing: Math.max(0, FREE_FROM - subtotal) }
}

export interface Address {
  name: string
  phone: string
  street: string
  city: string
}
export function checkAddress(a: Address): (keyof Address)[] {
  const bad: (keyof Address)[] = []
  if (a.name.trim().length < 2) bad.push('name')
  if (!/^\+?\d{9,15}$/.test(a.phone.replace(/[\s.()-]/g, ''))) bad.push('phone')
  if (a.street.trim().length < 5) bad.push('street')
  if (a.city.trim().length < 2) bad.push('city')
  return bad
}
