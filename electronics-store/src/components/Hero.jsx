import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'

const slides = [
  {
    id: 1,
    title: 'New Aurora Phone Pro',
    subtitle: '5G flagship with all-day power',
    cta: 'Shop phones',
    to: '/products',
    gradient: 'from-brand-700 via-brand-600 to-sky-500',
    image:
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200&q=80',
  },
  {
    id: 2,
    title: 'PulseBook for creators',
    subtitle: 'Ultralight. Unstoppable.',
    cta: 'View laptops',
    to: '/products',
    gradient: 'from-slate-800 via-brand-800 to-brand-600',
    image:
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1200&q=80',
  },
  {
    id: 3,
    title: 'Immersive audio sale',
    subtitle: 'Up to 20% off VoltPods & more',
    cta: 'Explore audio',
    to: '/products',
    gradient: 'from-indigo-800 via-brand-700 to-cyan-600',
    image:
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=1200&q=80',
  },
]

const INTERVAL = 5500

export function Hero() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL)
    return () => clearInterval(t)
  }, [])

  const slide = slides[index]

  return (
    <section className="relative overflow-hidden rounded-3xl shadow-glass" aria-label="Promotions">
      <div
        className={`absolute inset-0 bg-gradient-to-br opacity-90 ${slide.gradient}`}
        aria-hidden
      />
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          className="relative grid min-h-[min(420px,55vh)] grid-cols-1 items-center gap-6 p-8 md:grid-cols-2 md:p-12 lg:p-14"
        >
          <div className="relative z-10 max-w-xl">
            <p className="text-sm font-medium uppercase tracking-widest text-white/80">
              Limited offers
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-white drop-shadow-sm md:text-4xl lg:text-5xl">
              {slide.title}
            </h1>
            <p className="mt-3 text-lg text-white/90">{slide.subtitle}</p>
            <Link
              to={slide.to}
              className="mt-8 inline-flex items-center rounded-2xl bg-white/15 px-6 py-3 text-sm font-semibold text-white shadow-lg backdrop-blur-md transition hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {slide.cta}
            </Link>
          </div>
          <div className="relative z-10 flex justify-center md:justify-end">
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-2 shadow-2xl backdrop-blur-md"
            >
              <img
                src={slide.image}
                alt=""
                className="aspect-square w-full rounded-xl object-cover"
              />
              <span className="sr-only">{slide.title} promotional image</span>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${
              i === index ? 'w-8 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}
        className="absolute left-3 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-white/15 p-2 text-white backdrop-blur-md transition hover:bg-white/25 md:block"
        aria-label="Previous slide"
      >
        <ChevronLeftIcon className="h-6 w-6" />
      </button>
      <button
        type="button"
        onClick={() => setIndex((i) => (i + 1) % slides.length)}
        className="absolute right-3 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-white/15 p-2 text-white backdrop-blur-md transition hover:bg-white/25 md:block"
        aria-label="Next slide"
      >
        <ChevronRightIcon className="h-6 w-6" />
      </button>
    </section>
  )
}
