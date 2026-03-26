import { useMemo, useState } from 'react'
import { Hero } from '../components/Hero'
import { SearchAndFilter } from '../components/SearchAndFilter'
import { ProductGrid, filterProducts } from '../components/ProductGrid'
import { ProductGridSkeleton, HeroSkeleton } from '../components/LoadingSkeleton'
import { useProducts } from '../hooks/useProducts'
import { Seo } from '../components/Seo'

export function Home({ navSearch, setNavSearch }) {
  const { data: products = [], isLoading, isError, error } = useProducts()
  const [category, setCategory] = useState('all')
  const [priceRange, setPriceRange] = useState('all')

  const filtered = useMemo(
    () => filterProducts(products, navSearch, category, priceRange),
    [products, navSearch, category, priceRange]
  )

  return (
    <>
      <Seo title="Home" path="/" />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {isLoading ? <HeroSkeleton /> : <Hero />}

        <section className="mt-14" aria-labelledby="featured-heading">
          <div className="mb-8 flex flex-col gap-2">
            <h2
              id="featured-heading"
              className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white md:text-3xl"
            >
              Featured catalog
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Real-time search, category, and price filters — synced with the navbar search.
            </p>
          </div>

          <div className="mb-8">
            <SearchAndFilter
              search={navSearch}
              onSearchChange={setNavSearch}
              category={category}
              onCategoryChange={setCategory}
              priceRange={priceRange}
              onPriceRangeChange={setPriceRange}
            />
          </div>

          {isError ? (
            <p className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
              {error?.message || 'Could not load products.'}
            </p>
          ) : isLoading ? (
            <ProductGridSkeleton count={6} />
          ) : (
            <ProductGrid products={filtered} showLoadMore />
          )}
        </section>
      </div>
    </>
  )
}
