import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { FREE_FROM } from '../lib/cart'
import { useStore } from '../lib/store'
import { Photo, Stepper } from './ui'

export function CartLines() {
  const { t, l, price, cart, setLineQty, setCartOpen } = useStore()
  return (
    <ul className="divide-y divide-rule">
      {cart.items.map(({ product: x, size, qty }) => (
        <li key={x.slug + size} className="flex gap-4 py-4">
          <div className="h-28 w-21 shrink-0 bg-soft">
            <Photo name={x.images[0]} sizes="84px" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex justify-between gap-3">
              <Link to={`/product/${x.slug}`} onClick={() => setCartOpen(false)} className="leading-snug font-medium hover:underline">{l(x.name)}</Link>
              <span className="num font-semibold whitespace-nowrap">{price(x.price * qty)}</span>
            </div>
            {size && <p className="mt-0.5 text-sm text-mute">{t.product.size} {size}</p>}
            <div className="mt-2 flex items-center justify-between">
              <Stepper value={qty} onChange={(n) => setLineQty(x.slug, size, n)} label={`${t.product.qty}, ${l(x.name)}`} />
              <button type="button" onClick={() => setLineQty(x.slug, size, 0)} className="min-h-11 text-sm underline hover:text-coral-dark">
                {t.cart.remove}
                <span className="sr-only"> {l(x.name)}</span>
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function Totals() {
  const { t, price, cart } = useStore()
  return (
    <div>
      {cart.missing > 0 && (
        <div className="mb-4 text-sm">
          <p>{t.cart.plus} <strong className="num">{price(cart.missing)}</strong> {t.cart.missing}</p>
          <div className="mt-2 h-1 bg-rule" aria-hidden="true">
            <div className="h-full bg-coral transition-all" style={{ width: `${(cart.subtotal / FREE_FROM) * 100}%` }} />
          </div>
        </div>
      )}
      <dl className="num space-y-1.5">
        <div className="flex justify-between"><dt>{t.cart.subtotal}</dt><dd>{price(cart.subtotal)}</dd></div>
        <div className="flex justify-between"><dt>{t.cart.shipping}</dt><dd>{cart.shipping ? price(cart.shipping) : t.cart.free}</dd></div>
        <div className="flex justify-between border-t border-rule pt-2 text-lg font-bold"><dt>{t.cart.total}</dt><dd>{price(cart.total)}</dd></div>
      </dl>
    </div>
  )
}

export function CartDrawer() {
  const { t, cart, cartOpen, setCartOpen } = useStore()
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (cartOpen) ref.current?.showModal()
    else ref.current?.close()
  }, [cartOpen])
  const close = () => setCartOpen(false)

  return (
    <dialog ref={ref} className="drawer bg-white text-ink" aria-labelledby="cart-title" onClose={close} onClick={(e) => e.target === e.currentTarget && close()}>
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-rule px-5 py-3">
          <h2 id="cart-title" className="text-xl">{t.cart.title} ({cart.count})</h2>
          <button type="button" onClick={close} aria-label={t.cart.close} className="-me-2 grid size-11 place-items-center">
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        {cart.count ? (
          <>
            <div className="flex-1 overflow-y-auto px-5"><CartLines /></div>
            <div className="border-t border-rule p-5">
              <Totals />
              <Link to="/checkout" onClick={close} className="btn mt-5 w-full">{t.cart.checkout}</Link>
            </div>
          </>
        ) : (
          <div className="grid flex-1 place-content-center justify-items-center gap-5 p-5 text-center">
            <p>{t.cart.empty}</p>
            <Link to="/shop" onClick={close} className="btn">{t.home.cta}</Link>
          </div>
        )}
      </div>
    </dialog>
  )
}
