import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { FREE_FROM } from '../lib/cart'
import { findProduct, PRODUCTS, type Product } from '../lib/products'
import { useStore, useTitle } from '../lib/store'
import { Badge, Grid, Photo, Price, Stepper } from '../components/ui'
import { NotFound } from './NotFound'

export function ProductPage() {
  const product = findProduct(useParams().slug)
  return product ? <Details key={product.slug} product={product} /> : <NotFound />
}

function Details({ product }: { product: Product }) {
  const { t, l, price, addToCart, setCartOpen } = useStore()
  const p = t.product
  useTitle(l(product.name))
  const [photo, setPhoto] = useState(0)
  const [size, setSize] = useState('')
  const [qty, setQty] = useState(1)
  const [missing, setMissing] = useState(false)
  const related = PRODUCTS.filter((x) => x.category === product.category && x !== product).slice(0, 4)

  const submit = () => {
    if (product.sizes.length && !size) return setMissing(true)
    addToCart(product.slug, size, qty)
    setCartOpen(true)
  }

  return (
    <>
      <div className="wrap grid gap-8 pt-6 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:pt-10">
        <div className="flex flex-col gap-3 sm:flex-row-reverse sm:items-start">
          <div className="relative aspect-3/4 w-full flex-1 overflow-hidden bg-soft">
            <Photo name={product.images[photo]} alt={l(product.name)} sizes="(min-width: 1024px) 50vw, 100vw" eager />
            <Badge product={product} />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3 sm:flex-col">
              {product.images.map((name, i) => (
                <button key={name} type="button" aria-label={`${p.photo} ${i + 1}`} aria-pressed={i === photo} onClick={() => setPhoto(i)} className="h-24 w-18 overflow-hidden bg-soft opacity-60 hover:opacity-100 aria-pressed:opacity-100 aria-pressed:ring-2 aria-pressed:ring-ink">
                  <Photo name={name} sizes="72px" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Link to={`/shop?category=${product.category}`} className="inline-flex min-h-11 items-center text-mute underline underline-offset-4 hover:text-ink">{t.cat[product.category]}</Link>
          <h1 className="text-3xl sm:text-4xl">{l(product.name)}</h1>
          <Price product={product} className="mt-3 text-2xl" />
          <p className="mt-5 max-w-[55ch] text-lg leading-relaxed">{l(product.text)}</p>
          {product.sizes.length > 0 && (
            <fieldset className="mt-7">
              <legend className="mb-2 font-semibold">{p.size}</legend>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button key={s} type="button" aria-pressed={s === size} onClick={() => (setSize(s), setMissing(false))} className="pick min-w-12">{s}</button>
                ))}
              </div>
              <p role="alert" className="mt-2 min-h-6 text-coral-dark">{missing && p.pickSize}</p>
            </fieldset>
          )}
          <div className="mt-4 flex flex-wrap gap-3">
            <Stepper value={qty} onChange={setQty} label={p.qty} />
            <button type="button" onClick={submit} className="btn flex-1 sm:flex-none">{p.add}</button>
          </div>
          <p className="num mt-6 border-t border-rule pt-4 text-mute">{p.shipping} {price(FREE_FROM)}</p>
        </div>
      </div>
      {related.length > 0 && (
        <section className="wrap mt-20" aria-labelledby="related">
          <h2 id="related" className="mb-6 text-2xl sm:text-3xl">{p.related}</h2>
          <Grid products={related} />
        </section>
      )}
    </>
  )
}
