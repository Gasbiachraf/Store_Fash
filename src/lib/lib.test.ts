import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { add, checkAddress, MAX_QTY, restore, setQty, SHIPPING, totals } from './cart'
import { dict } from './i18n'
import { applyFilters, CATEGORIES, PRODUCTS, readFilters } from './products'

const search = (q: string) => applyFilters(PRODUCTS, readFilters(new URLSearchParams(q)))

describe('catalogue', () => {
  it('has unique slugs, existing photos and real discounts', () => {
    expect(new Set(PRODUCTS.map((x) => x.slug)).size).toBe(PRODUCTS.length)
    for (const x of PRODUCTS) {
      for (const i of x.images) for (const w of [400, 720]) expect(existsSync(`public/img/${i}-${w}.webp`), i).toBe(true)
      if (x.oldPrice) expect(x.oldPrice).toBeGreaterThan(x.price)
    }
    for (const c of CATEGORIES) expect(PRODUCTS.some((x) => x.category === c)).toBe(true)
  })
  it('searches in both languages, without accents', () => {
    expect(search('q=chine').map((x) => x.slug)).toEqual(['sac-a-dos-chine'])
    expect(search('q=black watch').map((x) => x.slug)).toEqual(['montre-noire'])
  })
  it('combines filters and sorts by price', () => {
    const r = search('category=tops&max=300&sort=asc')
    expect(r.length).toBeGreaterThan(1)
    expect(r.every((x) => x.category === 'tops' && x.price <= 300)).toBe(true)
    expect(r.map((x) => x.price)).toEqual([...r.map((x) => x.price)].sort((a, b) => a - b))
  })
  it('ignores unknown values in the URL', () => {
    expect(search('category=x&only=y&sort=z&max=abc')).toHaveLength(PRODUCTS.length)
  })
})

describe('cart', () => {
  it('merges the same size, separates others and caps quantity', () => {
    let c = add([], 't-shirt-blanc', 'M', 1)
    c = add(c, 't-shirt-blanc', 'M', 2)
    c = add(c, 't-shirt-blanc', 'L', 1)
    expect(c.map((l) => l.qty)).toEqual([3, 1])
    expect(add(c, 't-shirt-blanc', 'M', 99)[0].qty).toBe(MAX_QTY)
    expect(setQty(c, 't-shirt-blanc', 'M', 0)).toHaveLength(1)
  })
  it('charges delivery below the threshold only', () => {
    expect(totals([])).toMatchObject({ count: 0, total: 0, shipping: 0 })
    expect(totals([{ slug: 't-shirt-blanc', size: 'M', qty: 1 }])).toMatchObject({ subtotal: 149, shipping: SHIPPING, total: 149 + SHIPPING })
    expect(totals([{ slug: 'trench-beige', size: 'M', qty: 1 }])).toMatchObject({ shipping: 0, total: 890, missing: 0 })
  })
  it('drops invalid saved lines', () => {
    const ok = { slug: 'montre-noire', size: '', qty: 1 }
    expect(restore([ok, null, { slug: 'gone', size: '', qty: 1 }, { slug: 'jean-skinny', size: '99', qty: 1 }, { ...ok, qty: -2 }])).toEqual([ok])
    expect(restore('oops')).toEqual([])
  })
  it('checks the delivery address', () => {
    expect(checkAddress({ name: 'Sara L.', phone: '06 12 34 56 78', street: '12 rue des Fleurs', city: 'Rabat' })).toEqual([])
    expect(checkAddress({ name: '', phone: '12', street: '', city: '' })).toEqual(['name', 'phone', 'street', 'city'])
  })
})

it('French and English have the same keys', () => {
  const keys = (o: object): string[] => Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' ? keys(v).map((s) => `${k}.${s}`) : [k]))
  expect(keys(dict.en)).toEqual(keys(dict.fr))
})
