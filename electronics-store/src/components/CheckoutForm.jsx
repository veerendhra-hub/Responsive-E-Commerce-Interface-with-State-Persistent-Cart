import { useState } from 'react'
import { motion } from 'framer-motion'
import { CreditCardIcon, LockClosedIcon } from '@heroicons/react/24/outline'
import { useCartStore } from '../store/cartStore'
import { formatPrice } from '../utils/format'
import toast from 'react-hot-toast'

export function CheckoutForm({ onClose }) {
  const items = useCartStore((s) => s.items)
  const subtotal = useCartStore((s) => s.getSubtotal())
  const clearCart = useCartStore((s) => s.clearCart)
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    toast.success('Demo order placed — no charge')
    clearCart()
    setTimeout(() => {
      onClose()
      setSubmitted(false)
    }, 1200)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="rounded-xl border border-amber-200/80 bg-amber-50/90 p-4 dark:border-amber-900/50 dark:bg-amber-950/40">
        <div className="flex items-start gap-2">
          <LockClosedIcon className="h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400" />
          <p className="text-sm text-amber-900 dark:text-amber-100">
            <strong>Stripe placeholder:</strong> This is a mock checkout. Integrate{' '}
            <code className="rounded bg-amber-200/60 px-1 text-xs dark:bg-amber-900/60">
              @stripe/stripe-js
            </code>{' '}
            and your backend to process real payments.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="co-email" className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
            Email
          </label>
          <input
            id="co-email"
            type="email"
            required
            placeholder="you@example.com"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </div>
        <div>
          <label htmlFor="co-name" className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
            Cardholder name
          </label>
          <input
            id="co-name"
            required
            placeholder="Name on card"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="co-card" className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
              Card number
            </label>
            <div className="relative">
              <CreditCardIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                id="co-card"
                inputMode="numeric"
                autoComplete="cc-number"
                placeholder="4242 4242 4242 4242"
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label htmlFor="co-exp" className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                Expiry
              </label>
              <input
                id="co-exp"
                placeholder="MM/YY"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label htmlFor="co-cvc" className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                CVC
              </label>
              <input
                id="co-cvc"
                placeholder="123"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 pt-4 dark:border-slate-700">
          <span className="text-sm text-slate-600 dark:text-slate-400">
            {items.length} line item{items.length !== 1 ? 's' : ''}
          </span>
          <span className="text-lg font-bold text-slate-900 dark:text-white">
            {formatPrice(subtotal)}
          </span>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-700 dark:border-slate-600 dark:text-slate-200"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitted || items.length === 0}
            className="flex-1 rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-700 disabled:opacity-50"
          >
            {submitted ? 'Processing…' : 'Pay with Stripe (demo)'}
          </button>
        </div>
      </form>
    </motion.div>
  )
}
