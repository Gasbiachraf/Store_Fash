import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { add, restore, setQty, totals, type Line } from './cart'
import { dict, type Lang } from './i18n'
import type { Text } from './products'

function read(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null')
  } catch {
    return null
  }
}
function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage unavailable: keep it for this visit only */
  }
}

function useStoreValue() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = read('fashe:lang')
    return saved === 'fr' || saved === 'en' ? saved : navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en'
  })
  const [lines, setLines] = useState<Line[]>(() => restore(read('fashe:cart')))
  const [cartOpen, setCartOpen] = useState(false)

  useEffect(() => {
    document.documentElement.lang = lang
    write('fashe:lang', lang)
  }, [lang])
  useEffect(() => write('fashe:cart', lines), [lines])

  return useMemo(() => {
    const money = new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-US', { maximumFractionDigits: 0 })
    return {
      lang,
      setLang,
      t: dict[lang],
      l: (text: Text) => text[lang],
      price: (n: number) => `${money.format(n)} DH`,
      cart: totals(lines),
      addToCart: (slug: string, size: string, qty: number) => setLines((x) => add(x, slug, size, qty)),
      setLineQty: (slug: string, size: string, qty: number) => setLines((x) => setQty(x, slug, size, qty)),
      clearCart: () => setLines([]),
      cartOpen,
      setCartOpen,
    }
  }, [lang, lines, cartOpen])
}

const Ctx = createContext<ReturnType<typeof useStoreValue> | null>(null)
export function StoreProvider({ children }: { children: ReactNode }) {
  return <Ctx.Provider value={useStoreValue()}>{children}</Ctx.Provider>
}
export function useStore() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useStore must be used inside StoreProvider')
  return v
}
export function useTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · Fashe` : 'Fashe'
  }, [title])
}
