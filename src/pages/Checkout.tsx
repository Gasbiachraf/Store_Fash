import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { checkAddress, type Address } from '../lib/cart'
import { useStore, useTitle } from '../lib/store'
import { CartLines, Totals } from '../components/Cart'

const FIELDS: { key: keyof Address; auto: string; type?: string }[] = [
  { key: 'name', auto: 'name' },
  { key: 'phone', auto: 'tel', type: 'tel' },
  { key: 'street', auto: 'street-address' },
  { key: 'city', auto: 'address-level2' },
]

export function Checkout() {
  const { t, cart, clearCart } = useStore()
  const c = t.checkout
  useTitle(c.title)
  const [errors, setErrors] = useState<(keyof Address)[]>([])
  const [done, setDone] = useState(false)

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const bad = checkAddress(Object.fromEntries(new FormData(form)) as unknown as Address)
    setErrors(bad)
    if (bad.length) return (form.elements.namedItem(bad[0]) as HTMLInputElement).focus()
    clearCart()
    setDone(true)
    window.scrollTo(0, 0)
  }

  if (done || !cart.count)
    return (
      <div className="wrap max-w-xl py-24 text-center" role={done ? 'status' : undefined}>
        <h1 className="text-3xl sm:text-4xl">{done ? c.done : t.cart.empty}</h1>
        {done && <p className="mt-4 text-lg">{c.doneText}</p>}
        <Link to="/shop" className="btn mt-8">{done ? t.cart.keep : t.home.cta}</Link>
      </div>
    )

  return (
    <div className="wrap grid gap-12 pt-10 lg:grid-cols-[1fr_420px]">
      <div>
        <h1 className="text-3xl sm:text-4xl">{c.title}</h1>
        <p className="mt-3 bg-soft px-4 py-3">{c.demo}</p>
        <form noValidate onSubmit={submit} className="mt-6 grid gap-5">
          {FIELDS.map(({ key, auto, type }) => {
            const bad = errors.includes(key)
            return (
              <div key={key}>
                <label htmlFor={key} className="mb-1.5 block font-semibold">{c[key as 'name']}</label>
                <input id={key} name={key} type={type ?? 'text'} autoComplete={auto} aria-invalid={bad} onChange={() => bad && setErrors((x) => x.filter((k) => k !== key))} aria-describedby={bad ? `${key}-error` : undefined} className="field" />
                {bad && <p id={`${key}-error`} className="mt-1.5 text-coral-dark">{c.errors[key]}</p>}
              </div>
            )
          })}
          <button type="submit" className="btn w-full sm:w-fit">{c.confirm}</button>
        </form>
      </div>
      <section aria-labelledby="summary" className="h-fit border border-rule p-5">
        <h2 id="summary" className="text-xl">{c.summary}</h2>
        <CartLines />
        <div className="border-t border-rule pt-4"><Totals /></div>
      </section>
    </div>
  )
}
