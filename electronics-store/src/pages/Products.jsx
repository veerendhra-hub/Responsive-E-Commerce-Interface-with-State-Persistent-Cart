import { useMemo, useState } from 'react'
import { SearchAndFilter } from '../components/SearchAndFilter'
import { ProductGrid, filterProducts } from '../components/ProductGrid'
import { ProductGridSkeleton } from '../components/LoadingSkeleton'
import { useProducts } from '../hooks/useProducts'
import { Seo } from '../components/Seo'

export function Products({ navSearch, setNavSearch }) {
  const { data: products = [], isLoading, isError, error } = useProducts()
  const [category, setCategory] = useState('all')
  const [priceRange, setPriceRange] = useState('all')

  const filtered = useMemo(
    () => filterProducts(products, navSearch, category, priceRange),
    [products, navSearch, category, priceRange]
  )

  return (
    <>
      <Seo title="Products" description="Browse phones, laptops, audio, and more." path="/products" />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          All products
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Twelve demo SKUs with load-more pagination for larger catalogs.
        </p>

        <div className="mt-8">
          <SearchAndFilter
            search={navSearch}
            onSearchChange={setNavSearch}
            category={category}
            onCategoryChange={setCategory}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
          />
        </div>

        <div className="mt-10">
          {isError ? (
            <p className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
              {error?.message || 'Could not load products.'}
            </p>
          ) : isLoading ? (
            <ProductGridSkeleton count={6} />
          ) : (
            <ProductGrid products={filtered} showLoadMore />
          )}
        </div>
      </div>
    </>
  )
}
