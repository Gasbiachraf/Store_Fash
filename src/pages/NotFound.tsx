import { Link } from 'react-router-dom'
import { useStore, useTitle } from '../lib/store'

export function NotFound() {
  const { t } = useStore()
  useTitle(t.notFound.title)
  return (
    <div className="wrap py-28 text-center">
      <h1 className="text-4xl">{t.notFound.title}</h1>
      <p className="mt-3 text-lg">{t.notFound.text}</p>
      <Link to="/shop" className="btn mt-8">{t.home.cta}</Link>
    </div>
  )
}
