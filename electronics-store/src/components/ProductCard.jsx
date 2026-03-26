import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { StarIcon } from '@heroicons/react/24/solid'
import { ShoppingCartIcon } from '@heroicons/react/24/outline'
import { formatPrice } from '../utils/format'
import { useCartStore } from '../store/cartStore'
import toast from 'react-hot-toast'

export function ProductCard({ product, index = 0 }) {
  const addItem = useCartStore((s) => s.addItem)

  function handleAdd(e) {
    e.preventDefault()
    e.stopPropagation()
    addItem(product, 1)
    toast.success(`${product.title} added to cart`)
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.04, duration: 0.35 }}
      className="group neu-card flex flex-col overflow-hidden rounded-2xl border border-slate-200/60 transition hover:border-brand-300/50 dark:border-slate-800 dark:hover:border-brand-600/40"
    >
      <Link to={`/product/${product.id}`} className="block flex-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950">
        <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
          <img
            src={product.image}
            alt={`${product.title} — ${product.category}`}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
            decoding="async"
          />
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-medium capitalize text-slate-800 shadow-sm backdrop-blur dark:bg-slate-900/90 dark:text-slate-200">
            {product.category}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-4">
          <h2 className="line-clamp-2 text-base font-semibold text-slate-900 dark:text-white">
            {product.title}
          </h2>
          <div className="mt-2 flex items-center gap-1 text-amber-500">
            <StarIcon className="h-4 w-4 shrink-0" aria-hidden />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {product.rating}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-500">
              ({product.reviewCount.toLocaleString()})
            </span>
          </div>
          <p className="mt-3 text-lg font-bold text-brand-600 dark:text-brand-400">
            {formatPrice(product.price)}
          </p>
        </div>
      </Link>
      <div className="p-4 pt-0">
        <button
          type="button"
          onClick={handleAdd}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
        >
          <ShoppingCartIcon className="h-5 w-5" aria-hidden />
          Add to Cart
        </button>
      </div>
    </motion.article>
  )
}
