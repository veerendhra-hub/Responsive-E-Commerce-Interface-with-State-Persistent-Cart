import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { PlusIcon, MinusIcon, TrashIcon } from '@heroicons/react/24/outline'
import { useCartStore } from '../store/cartStore'
import { useUIStore } from '../store/uiStore'
import { formatPrice } from '../utils/format'
import { Seo } from '../components/Seo'
import toast from 'react-hot-toast'

export function Cart() {
  const items = useCartStore((s) => s.items)
  const subtotal = useCartStore((s) => s.getSubtotal())
  const increment = useCartStore((s) => s.increment)
  const decrement = useCartStore((s) => s.decrement)
  const removeItem = useCartStore((s) => s.removeItem)
  const setCheckoutOpen = useUIStore((s) => s.setCheckoutOpen)
  const setCartOpen = useUIStore((s) => s.setCartOpen)

  return (
    <>
      <Seo title="Cart" path="/cart" />
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Shopping cart</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Quantities, images, and prices persist in{' '}
          <code className="rounded bg-slate-200 px-1 text-xs dark:bg-slate-800">localStorage</code>.
        </p>

        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 py-16 text-center dark:border-slate-700 dark:bg-slate-900/40"
          >
            <p className="text-slate-600 dark:text-slate-400">Your cart is empty.</p>
            <Link
              to="/products"
              className="mt-4 inline-block font-semibold text-brand-600 hover:underline dark:text-brand-400"
            >
              Continue shopping
            </Link>
          </motion.div>
        ) : (
          <ul className="mt-10 space-y-4">
            {items.map((item, i) => (
              <motion.li
                key={item.id}
                layout
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center"
              >
                <img
                  src={item.image}
                  alt={`${item.title} thumbnail`}
                  className="h-28 w-full rounded-xl object-cover sm:h-24 sm:w-24 sm:shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <h2 className="font-semibold text-slate-900 dark:text-white">{item.title}</h2>
                  <p className="mt-1 text-brand-600 dark:text-brand-400">{formatPrice(item.price)}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => decrement(item.id)}
                      className="rounded-lg border border-slate-200 p-1.5 dark:border-slate-700"
                      aria-label="Decrease quantity"
                    >
                      <MinusIcon className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => increment(item.id)}
                      className="rounded-lg border border-slate-200 p-1.5 dark:border-slate-700"
                      aria-label="Increase quantity"
                    >
                      <PlusIcon className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        removeItem(item.id)
                        toast.error('Removed from cart')
                      }}
                      className="ml-auto flex items-center gap-1 text-sm text-red-600 hover:underline dark:text-red-400"
                    >
                      <TrashIcon className="h-4 w-4" />
                      Remove
                    </button>
                  </div>
                </div>
                <div className="text-right sm:shrink-0">
                  <p className="text-sm text-slate-500 dark:text-slate-400">Line total</p>
                  <p className="text-lg font-bold text-slate-900 dark:text-white">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        )}

        {items.length > 0 ? (
          <div className="mt-10 flex flex-col items-stretch justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">Subtotal</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{formatPrice(subtotal)}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setCartOpen(true)
                setCheckoutOpen(true)
              }}
              className="rounded-2xl bg-brand-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 hover:bg-brand-700"
            >
              Open checkout
            </button>
          </div>
        ) : null}
      </div>
    </>
  )
}
