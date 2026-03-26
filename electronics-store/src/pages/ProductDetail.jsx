import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { StarIcon } from '@heroicons/react/24/solid'
import { ArrowLeftIcon, ShoppingCartIcon } from '@heroicons/react/24/outline'
import { useProduct, useProducts } from '../hooks/useProducts'
import { ProductCard } from '../components/ProductCard'
import { ProductImageZoom } from '../components/ProductImageZoom'
import { formatPrice } from '../utils/format'
import { useCartStore } from '../store/cartStore'
import { Seo } from '../components/Seo'
import toast from 'react-hot-toast'

export function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: product, isLoading, isError, error } = useProduct(id)
  const { data: allProducts = [] } = useProducts()
  const addItem = useCartStore((s) => s.addItem)
  const [qty, setQty] = useState(1)

  const related = useMemo(() => {
    if (!product) return []
    return allProducts.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3)
  }, [allProducts, product])

  function handleAdd() {
    if (!product) return
    addItem(product, qty)
    toast.success(`${qty}× ${product.title} added`)
  }

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Seo title="Loading…" />
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="aspect-square animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
          <div className="space-y-4">
            <div className="h-6 w-24 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-10 w-4/5 max-w-md animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-4 w-40 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-8 w-32 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-24 w-full animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800" />
          </div>
        </div>
      </div>
    )
  }

  if (isError || !product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6">
        <Seo title="Not found" />
        <p className="text-lg text-red-600 dark:text-red-400">{error?.message || 'Product not found.'}</p>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mt-6 text-brand-600 hover:underline dark:text-brand-400"
        >
          Go back
        </button>
      </div>
    )
  }

  return (
    <>
      <Seo title={product.title} description={product.description} path={`/product/${product.id}`} />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400"
        >
          <ArrowLeftIcon className="h-4 w-4" aria-hidden />
          Back
        </button>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <ProductImageZoom src={product.image} alt={`${product.title} product photo`} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="flex flex-col"
          >
            <span className="text-sm font-medium uppercase tracking-wide text-brand-600 dark:text-brand-400">
              {product.category}
            </span>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl">
              {product.title}
            </h1>
            <div className="mt-4 flex items-center gap-2">
              <div className="flex text-amber-500">
                <StarIcon className="h-5 w-5" aria-hidden />
                <span className="ml-1 font-semibold text-slate-800 dark:text-slate-200">
                  {product.rating}
                </span>
              </div>
              <span className="text-slate-500 dark:text-slate-400">
                ({product.reviewCount.toLocaleString()} reviews)
              </span>
            </div>
            <p className="mt-6 text-3xl font-bold text-brand-600 dark:text-brand-400">
              {formatPrice(product.price)}
            </p>
            <p className="mt-6 leading-relaxed text-slate-600 dark:text-slate-300">{product.description}</p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <label htmlFor="qty" className="sr-only">
                Quantity
              </label>
              <div className="flex items-center rounded-xl border border-slate-200 dark:border-slate-700">
                <button
                  type="button"
                  className="px-4 py-3 text-lg"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <input
                  id="qty"
                  type="number"
                  min={1}
                  max={99}
                  value={qty}
                  onChange={(e) =>
                    setQty(Math.min(99, Math.max(1, parseInt(e.target.value, 10) || 1)))
                  }
                  className="w-14 border-x border-slate-200 bg-transparent py-3 text-center text-sm font-medium dark:border-slate-700"
                />
                <button
                  type="button"
                  className="px-4 py-3 text-lg"
                  onClick={() => setQty((q) => Math.min(99, q + 1))}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-brand-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-700 min-w-[200px]"
              >
                <ShoppingCartIcon className="h-5 w-5" aria-hidden />
                Add to cart
              </button>
            </div>
          </motion.div>
        </div>

        {related.length > 0 ? (
          <section className="mt-20 border-t border-slate-200 pt-14 dark:border-slate-800">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Related products</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </section>
        ) : null}

        <p className="mt-10 text-center text-sm text-slate-500 dark:text-slate-500">
          <Link to="/products" className="font-medium text-brand-600 hover:underline dark:text-brand-400">
            View all products
          </Link>
        </p>
      </div>
    </>
  )
}
