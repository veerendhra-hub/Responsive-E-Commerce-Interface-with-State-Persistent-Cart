import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { CartDrawer } from './CartDrawer'

export function AppLayout({ navSearch, setNavSearch, children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar searchValue={navSearch} onSearchChange={setNavSearch} />
      <main className="flex-1">{children}</main>
      <Footer />
      <CartDrawer />
    </div>
  )
}
