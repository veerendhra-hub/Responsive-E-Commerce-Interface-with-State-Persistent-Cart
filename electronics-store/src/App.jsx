import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { HelmetProvider } from 'react-helmet-async'
import { Toaster } from 'react-hot-toast'
import { AppLayout } from './components/Layout'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Home } from './pages/Home'
import { Products } from './pages/Products'
import { Cart } from './pages/Cart'
import { ProductDetail } from './pages/ProductDetail'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, refetchOnWindowFocus: false },
  },
})

export default function App() {
  const [navSearch, setNavSearch] = useState('')

  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <ErrorBoundary>
            <AppLayout navSearch={navSearch} setNavSearch={setNavSearch}>
              <Routes>
                <Route
                  path="/"
                  element={<Home navSearch={navSearch} setNavSearch={setNavSearch} />}
                />
                <Route
                  path="/products"
                  element={<Products navSearch={navSearch} setNavSearch={setNavSearch} />}
                />
                <Route path="/cart" element={<Cart />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </AppLayout>
            <Toaster
              position="bottom-center"
              toastOptions={{
                duration: 2800,
                className: '!bg-slate-900 !text-white dark:!bg-slate-100 dark:!text-slate-900',
              }}
            />
          </ErrorBoundary>
        </BrowserRouter>
      </QueryClientProvider>
    </HelmetProvider>
  )
}
