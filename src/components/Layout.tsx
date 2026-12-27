import { useEffect } from 'react'
import { ShoppingBag } from 'lucide-react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { useStore } from '../lib/store'
import { CartDrawer } from './Cart'

export function Layout() {
  const { t, lang, setLang, cart, setCartOpen } = useStore()
  const { pathname, search } = useLocation()
  // Keep the braces: scrollTo() returns a Promise in recent browsers, and React would call it as a cleanup function.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  const links = [
    ['/shop', t.nav.shop],
    ['/shop?only=new', t.nav.new],
    ['/shop?only=sale', t.nav.sale],
    ['/contact', t.nav.contact],
  ]
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-white focus:p-3">{t.nav.skip}</a>
      <header className="sticky top-0 z-10 border-b border-rule bg-white">
        <div className="wrap flex flex-wrap items-center gap-x-8 py-2">
          <Link to="/" className="text-[1.7rem] leading-none font-black tracking-tight" style={{ fontStretch: '118%' }}>
            Fashe<span className="text-coral">.</span>
          </Link>
          <nav aria-label={t.nav.main} className="order-last flex w-full gap-5 overflow-x-auto sm:order-none sm:w-auto sm:gap-7">
            {links.map(([to, label]) => (
              <Link key={to} to={to} aria-current={pathname + search === to ? 'page' : undefined} className="flex min-h-11 items-center font-medium whitespace-nowrap decoration-coral decoration-2 underline-offset-8 hover:underline aria-[current]:underline">
                {label}
              </Link>
            ))}
          </nav>
          <div className="ms-auto flex items-center gap-2">
            <div role="group" aria-label={t.nav.lang} className="flex text-sm">
              {(['fr', 'en'] as const).map((x) => (
                <button key={x} type="button" lang={x} aria-pressed={lang === x} onClick={() => setLang(x)} className="min-h-11 px-2 font-semibold text-mute aria-pressed:text-ink aria-pressed:underline aria-pressed:underline-offset-4">{x.toUpperCase()}</button>
              ))}
            </div>
            <button type="button" onClick={() => setCartOpen(true)} aria-label={`${t.nav.cart} (${cart.count})`} className="relative -me-2 grid size-11 place-items-center">
              <ShoppingBag className="size-6" strokeWidth={1.75} aria-hidden="true" />
              {cart.count > 0 && <span className="num absolute top-0.5 right-0 grid h-5 min-w-5 place-items-center rounded-full bg-coral-dark px-1 text-xs font-bold text-white">{cart.count}</span>}
            </button>
          </div>
        </div>
      </header>
      <main id="main" className="flex-1"><Outlet /></main>
      <footer className="mt-20 bg-ink text-sm text-white/80">
        <div className="wrap flex flex-wrap justify-between gap-x-10 gap-y-2 py-8">
          <p>{t.footer.demo}</p>
          <p>{t.footer.by} <a href="https://github.com/Gasbiachraf" target="_blank" rel="noopener noreferrer" className="text-white underline">Achraf Gasbi</a></p>
        </div>
      </footer>
      <CartDrawer />
    </div>
  )
}
