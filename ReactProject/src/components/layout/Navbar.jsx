import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useState } from 'react'
import CartDrawer from '../Cart/CartDrawer'
export default function Navbar() {
const [isCartOpen, setIsCartOpen] = useState(false)
const { cartCount } = useCart()
 return (
  <>
  
<header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-[var(--brand-border)]">
  <div className="max-w-[1400px] mx-auto px-6 h-[72px] flex items-center justify-between">

    {/* LEFT: LOGO */}
    <Link
      to="/"
      className="text-3xl font-black text-[var(--brand-navy)] tracking-tight"
    >
      VINOVAULT
    </Link>

    {/* RIGHT SIDE: NAV + CART */}
    <div className="flex items-center gap-8">

      {/* NAVIGATION */}
      <nav className="flex items-center gap-8">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `font-semibold transition-colors ${
              isActive
                ? 'text-[var(--brand-gold)]'
                : 'text-[var(--brand-navy)] hover:text-[var(--brand-navy)]'
            }`
          }
        >
          Catalog
        </NavLink>

        <NavLink
          to="/b2b-orders"
          className={({ isActive }) =>
            `font-semibold transition-colors ${
              isActive
                ? 'text-[var(--brand-gold)]'
                : 'text-[var(--brand-navy)] hover:text-[var(--brand-navy)]'
            }`
          }
        >
          B2B Orders
        </NavLink>

        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `font-semibold transition-colors ${
              isActive
                ? 'text-[var(--brand-gold)]'
                : 'text-[var(--brand-navy)] hover:text-[var(--brand-navy)]'
            }`
          }
        >
          Profile
        </NavLink>
      </nav>

      {/* CART */}
      <button
        onClick={() => setIsCartOpen(true)}
        className="relative p-3 rounded-xl hover:bg-slate-100 transition-colors text-2xl"
      >
        🛒

        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-[var(--brand-burgundy)] text-white text-xs font-bold rounded-full flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </button>
    </div>
  </div>
</header>

    <CartDrawer
      isOpen={isCartOpen}
      onClose={() => setIsCartOpen(false)}
    />
  </>
)
}