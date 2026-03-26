import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MagnifyingGlassPlusIcon } from '@heroicons/react/24/outline'

export function ProductImageZoom({ src, alt }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:border-slate-800 dark:bg-slate-900"
        aria-label={`Zoom ${alt}`}
      >
        <img src={src} alt={alt} className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-xs font-medium text-slate-800 shadow backdrop-blur dark:bg-slate-900/90 dark:text-slate-200">
          <MagnifyingGlassPlusIcon className="h-4 w-4" aria-hidden />
          Zoom
        </span>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Image zoom"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
            onClick={() => setOpen(false)}
          >
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', damping: 26 }}
              src={src}
              alt={alt}
              className="max-h-[90vh] max-w-full rounded-2xl object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              type="button"
              className="absolute right-4 top-4 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur hover:bg-white/20"
              onClick={() => setOpen(false)}
            >
              Close
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
