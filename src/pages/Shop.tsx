import { Search } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { applyFilters, CATEGORIES, PRODUCTS, readFilters, SORTS } from '../lib/products'
import { useStore, useTitle } from '../lib/store'
import { Grid } from '../components/ui'

const PRICES = [200, 300, 400, 500]

/** Filters live in the URL, so a selection can be shared or found again with "back". */
export function Shop() {
  const { t, price } = useStore()
  const s = t.shop
  const [params, setParams] = useSearchParams()
  const f = readFilters(params)
  const found = applyFilters(PRODUCTS, f)
  const title = f.category ? t.cat[f.category] : f.only ? t.nav[f.only] : s.title
  useTitle(title)

  const set = (key: string, value: string | null, replace = false) =>
    setParams(
      (old) => {
        const next = new URLSearchParams(old)
        if (value) next.set(key, value)
        else next.delete(key)
        return next
      },
      { replace, preventScrollReset: true },
    )

  return (
    <div className="wrap pt-10">
      <h1 className="text-4xl sm:text-5xl">{title}</h1>
      <div role="group" aria-label={s.filters} className="mt-7 space-y-4">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          <button type="button" className="pick shrink-0" aria-pressed={!f.category} onClick={() => set('category', null)}>{s.all}</button>
          {CATEGORIES.map((c) => (
            <button key={c} type="button" className="pick shrink-0" aria-pressed={f.category === c} onClick={() => set('category', f.category === c ? null : c)}>{t.cat[c]}</button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-[1fr_auto_200px_200px]">
          <label className="relative col-span-2 lg:col-span-1">
            <span className="sr-only">{t.nav.search}</span>
            <Search className="pointer-events-none absolute start-3 top-4 size-4 text-mute" aria-hidden="true" />
            <input type="search" value={f.q} onChange={(e) => set('q', e.target.value, true)} placeholder={s.search} className="field ps-9" />
          </label>
          <div className="col-span-2 flex gap-2 lg:col-span-1">
            {(['new', 'sale'] as const).map((o) => (
              <button key={o} type="button" className="pick min-h-12" aria-pressed={f.only === o} onClick={() => set('only', f.only === o ? null : o)}>{t.nav[o]}</button>
            ))}
          </div>
          <select aria-label={s.max} value={f.max ?? ''} onChange={(e) => set('max', e.target.value)} className="field">
            <option value="">{s.any}</option>
            {PRICES.map((n) => <option key={n} value={n}>≤ {price(n)}</option>)}
          </select>
          <select aria-label={s.sort} value={f.sort} onChange={(e) => set('sort', e.target.value === 'featured' ? null : e.target.value)} className="field">
            {SORTS.map((k) => <option key={k} value={k}>{s.sorts[k]}</option>)}
          </select>
        </div>
      </div>
      <p role="status" className="mt-6 mb-5 text-mute">{s.count(found.length)}</p>
      {found.length ? (
        <Grid products={found} />
      ) : (
        <div className="bg-soft py-20 text-center">
          <p>{s.none}</p>
          <button type="button" onClick={() => setParams({})} className="btn mt-5">{s.reset}</button>
        </div>
      )}
    </div>
  )
}
