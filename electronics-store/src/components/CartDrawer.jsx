import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  XMarkIcon,
  PlusIcon,
  MinusIcon,
  TrashIcon,
} from '@heroicons/react/24/outline'
import { useCartStore } from '../store/cartStore'
import { useUIStore } from '../store/uiStore'
import { formatPrice } from '../utils/format'
import { CheckoutForm } from './CheckoutForm'
import toast from 'react-hot-toast'

export function CartDrawer() {
  const cartOpen = useUIStore((s) => s.cartOpen)
  const checkoutOpen = useUIStore((s) => s.checkoutOpen)
  const setCartOpen = useUIStore((s) => s.setCartOpen)
  const setCheckoutOpen = useUIStore((s) => s.setCheckoutOpen)
  const items = useCartStore((s) => s.items)
  const subtotal = useCartStore((s) => s.getSubtotal())
  const increment = useCartStore((s) => s.increment)
  const decrement = useCartStore((s) => s.decrement)
  const removeItem = useCartStore((s) => s.removeItem)

  function closeAll() {
    setCartOpen(false)
    setCheckoutOpen(false)
  }

  return (
    <AnimatePresence>
      {cartOpen ? (
        <Fragment>
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm"
            aria-label="Close cart overlay"
            onClick={closeAll}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-slate-200/80 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-4 dark:border-slate-800">
              <h2 id="cart-title" className="text-lg font-semibold text-slate-900 dark:text-white">
                Your cart
              </h2>
              <button
                type="button"
                onClick={closeAll}
                className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Close cart"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            <div className="flex flex-1 flex-col overflow-hidden">
              {!checkoutOpen ? (
                <>
                  <ul className="flex-1 overflow-y-auto px-4 py-4">
                    {items.length === 0 ? (
                      <li className="py-12 text-center text-slate-500 dark:text-slate-400">
                        Your cart is empty.
                        <Link
                          to="/products"
                          onClick={() => setCartOpen(false)}
                          className="mt-4 block font-medium text-brand-600 hover:underline"
                        >
                          Browse products
                        </Link>
                      </li>
                    ) : (
                      items.map((item) => (
                        <li
                          key={item.id}
                          className="mb-4 flex gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-900/60"
                        >
                          <img
                            src={item.image}
                            alt=""
                            className="h-20 w-20 shrink-0 rounded-xl object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="font-medium text-slate-900 dark:text-white line-clamp-2">
                              {item.title}
                            </p>
                            <p className="mt-1 text-sm font-semibold text-brand-600 dark:text-brand-400">
                              {formatPrice(item.price)}
                            </p>
                            <div className="mt-2 flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  decrement(item.id)
                                  toast('Updated cart', { icon: '🛒' })
                                }}
                                className="rounded-lg border border-slate-200 p-1 dark:border-slate-700"
                                aria-label="Decrease quantity"
                              >
                                <MinusIcon className="h-4 w-4" />
                              </button>
                              <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() => increment(item.id)}
                                className="rounded-lg border border-slate-200 p-1 dark:border-slate-700"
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
                                className="ml-auto rounded-lg p-1 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
                                aria-label={`Remove ${item.title}`}
                              >
                                <TrashIcon className="h-5 w-5" />
                              </button>
                            </div>
                          </div>
                        </li>
                      ))
                    )}
                  </ul>
                  <div className="border-t border-slate-200 bg-white/90 p-4 dark:border-slate-800 dark:bg-slate-950/90">
                    <div className="mb-4 flex items-center justify-between text-sm">
                      <span className="text-slate-600 dark:text-slate-400">Subtotal</span>
                      <span className="text-lg font-bold text-slate-900 dark:text-white">
                        {formatPrice(subtotal)}
                      </span>
                    </div>
                    <button
                      type="button"
                      disabled={items.length === 0}
                      onClick={() => setCheckoutOpen(true)}
                      className="mb-2 w-full rounded-2xl bg-brand-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Checkout
                    </button>
                    <Link
                      to="/cart"
                      onClick={() => setCartOpen(false)}
                      className="block w-full rounded-2xl border border-slate-200 py-3 text-center text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
                    >
                      View full cart page
                    </Link>
                  </div>
                </>
              ) : (
                <div className="flex-1 overflow-y-auto px-4 py-4">
                  <button
                    type="button"
                    onClick={() => setCheckoutOpen(false)}
                    className="mb-4 text-sm font-medium text-brand-600 hover:underline"
                  >
                    ← Back to cart
                  </button>
                  <CheckoutForm onClose={closeAll} />
                </div>
              )}
            </div>
          </motion.aside>
        </Fragment>
      ) : null}
    </AnimatePresence>
  )
}
