import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CATEGORIES, PRODUCTS, type Category, type Product } from '../lib/products'
import { useStore, useTitle } from '../lib/store'
import { Grid, Photo } from '../components/ui'

const COVER: Record<Category, string> = { dresses: 'banner-02', tops: 'item-03', denim: 'banner-06', shoes: 'banner-07', bags: 'item-01', accessories: 'item-08' }

export function Home() {
  const { t, price } = useStore()
  const h = t.home
  useTitle()
  const from = Math.min(...PRODUCTS.filter((x) => x.category === 'accessories').map((x) => x.price))
  return (
    <>
      <section className="relative overflow-hidden bg-[#f5f5f8]">
        <img src="/img/hero-1600.webp" srcSet="/img/hero-900.webp 900w, /img/hero-1600.webp 1600w" sizes="100vw" alt="" fetchPriority="high" className="h-[88vw] max-h-[460px] w-full object-cover object-[86%_top] sm:absolute sm:inset-0 sm:h-full sm:max-h-none sm:object-[right_top]" />
        <div className="wrap relative py-10 sm:flex sm:min-h-[min(640px,78vh)] sm:flex-col sm:justify-center">
          <h1 className="max-w-[13ch] text-4xl leading-[1.02] sm:text-6xl lg:text-7xl">{h.title}</h1>
          <p className="mt-5 max-w-sm text-lg">{h.text}</p>
          <Link to="/shop" className="btn mt-8 w-fit">{h.cta}</Link>
        </div>
      </section>

      <section className="wrap mt-16" aria-labelledby="cats">
        <h2 id="cats" className="text-2xl sm:text-3xl">{h.categories}</h2>
        <ul className="mt-6 grid grid-cols-3 gap-3 sm:gap-5 lg:grid-cols-6">
          {CATEGORIES.map((c) => (
            <li key={c}>
              <Link to={`/shop?category=${c}`} className="group block">
                <div className="aspect-3/4 overflow-hidden bg-soft">
                  <Photo name={COVER[c]} sizes="(min-width: 1024px) 200px, 33vw" className="transition duration-500 group-hover:scale-105" />
                </div>
                <span className="mt-2 block text-[15px] font-semibold group-hover:underline">{t.cat[c]}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <Row id="fresh" title={h.fresh} link="/shop?only=new" more={h.allNew} products={PRODUCTS.filter((x) => x.isNew)} />

      <section className="mt-20 grid bg-[#e4e5e7] sm:grid-cols-2">
        <img src="/img/promo.webp" alt="" loading="lazy" className="h-72 w-full object-cover sm:h-[420px]" />
        <div className="flex flex-col justify-center px-6 py-10 sm:px-12">
          <h2 className="max-w-[16ch] text-3xl sm:text-4xl">{h.promoTitle}</h2>
          <p className="num mt-3 text-lg">{h.promoText} {price(from)}.</p>
          <Link to="/shop?category=accessories" className="btn-line mt-7 w-fit">{h.promoCta}</Link>
        </div>
      </section>

      <Row id="sale" title={h.sale} link="/shop?only=sale" more={h.allSale} products={PRODUCTS.filter((x) => x.oldPrice)} />
    </>
  )
}

function Row({ id, title, link, more, products }: { id: string; title: string; link: string; more: string; products: Product[] }) {
  return (
    <section className="wrap mt-20" aria-labelledby={id}>
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h2 id={id} className="text-2xl sm:text-3xl">{title}</h2>
        <Link to={link} className="inline-flex min-h-11 items-center gap-1.5 font-medium underline underline-offset-4 hover:text-coral-dark">
          {more}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
      <Grid products={products.slice(0, 4)} />
    </section>
  )
}
