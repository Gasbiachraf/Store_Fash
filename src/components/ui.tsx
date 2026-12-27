import { Minus, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { MAX_QTY } from '../lib/cart'
import type { Product } from '../lib/products'
import { useStore } from '../lib/store'

export function Photo({ name, alt = '', sizes = '(min-width: 1024px) 25vw, 50vw', className = '', eager = false }: { name: string; alt?: string; sizes?: string; className?: string; eager?: boolean }) {
  return <img src={`/img/${name}-720.webp`} srcSet={`/img/${name}-400.webp 400w, /img/${name}-720.webp 720w`} sizes={sizes} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" className={`size-full object-cover ${className}`} />
}

export function Price({ product, className = '' }: { product: Product; className?: string }) {
  const { t, price } = useStore()
  return (
    <p className={`num flex items-baseline gap-2 ${className}`}>
      <span className={`font-semibold ${product.oldPrice ? 'text-coral-dark' : ''}`}>
        {product.oldPrice && <span className="sr-only">{t.product.now} </span>}
        {price(product.price)}
      </span>
      {product.oldPrice && (
        <s className="text-[0.85em] text-mute">
          <span className="sr-only">{t.product.before} </span>
          {price(product.oldPrice)}
        </s>
      )}
    </p>
  )
}

export function Badge({ product }: { product: Product }) {
  const { t } = useStore()
  if (!product.oldPrice && !product.isNew) return null
  return <span className="absolute start-0 top-3 bg-white px-2.5 py-1 text-sm font-semibold">{product.oldPrice ? `−${Math.round((1 - product.price / product.oldPrice) * 100)} %` : t.product.new}</span>
}

export function ProductCard({ product }: { product: Product }) {
  const { l } = useStore()
  const [first, second] = product.images
  return (
    <Link to={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-3/4 overflow-hidden bg-soft">
        <Photo name={first} />
        {second && <Photo name={second} className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100" />}
        <Badge product={product} />
      </div>
      <h3 className="mt-3 text-[15px] leading-snug group-hover:underline">{l(product.name)}</h3>
      <Price product={product} className="mt-1" />
    </Link>
  )
}

export function Grid({ products }: { products: Product[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
      {products.map((x) => (
        <li key={x.slug}>
          <ProductCard product={x} />
        </li>
      ))}
    </ul>
  )
}

export function Stepper({ value, onChange, min = 1, label }: { value: number; onChange: (n: number) => void; min?: number; label: string }) {
  const { t } = useStore()
  return (
    <div role="group" aria-label={label} className="inline-flex items-center border border-rule">
      <button type="button" aria-label={t.product.less} disabled={value <= min} onClick={() => onChange(value - 1)} className="grid size-11 place-items-center disabled:opacity-30">
        <Minus className="size-4" aria-hidden="true" />
      </button>
      <span aria-live="polite" className="num w-7 text-center font-semibold">{value}</span>
      <button type="button" aria-label={t.product.more} disabled={value >= MAX_QTY} onClick={() => onChange(value + 1)} className="grid size-11 place-items-center disabled:opacity-30">
        <Plus className="size-4" aria-hidden="true" />
      </button>
    </div>
  )
}
