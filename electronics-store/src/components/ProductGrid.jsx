import { useEffect, useMemo, useState } from 'react'
import { ProductCard } from './ProductCard'
import { matchesPriceRange } from '../utils/format'

const PAGE_SIZE = 6

export function ProductGrid({ products, showLoadMore = true }) {
  const [visible, setVisible] = useState(PAGE_SIZE)
  const productIds = products.map((p) => p.id).join(',')

  useEffect(() => {
    setVisible(PAGE_SIZE)
  }, [productIds])

  const slice = useMemo(() => products.slice(0, visible), [products, visible])

  if (!products.length) {
    return (
      <p className="rounded-2xl border border-dashed border-slate-300 py-16 text-center text-slate-500 dark:border-slate-700 dark:text-slate-400">
        No products match your filters. Try adjusting search or category.
      </p>
    )
  }

  return (
    <div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {slice.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
      {showLoadMore && visible < products.length ? (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setVisible((v) => Math.min(v + PAGE_SIZE, products.length))}
            className="rounded-2xl border border-slate-200 bg-white px-8 py-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-brand-300 hover:text-brand-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-brand-600"
          >
            Load more ({products.length - visible} left)
          </button>
        </div>
      ) : null}
    </div>
  )
}

export function filterProducts(products, search, category, priceRangeId) {
  const q = search.trim().toLowerCase()
  return products.filter((p) => {
    const nameOk = !q || p.title.toLowerCase().includes(q)
    const catOk = category === 'all' || p.category === category
    const priceOk = matchesPriceRange(p.price, priceRangeId)
    return nameOk && catOk && priceOk
  })
}
