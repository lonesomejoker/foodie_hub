import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { IoFastFood, IoCartOutline, IoMenu, IoPersonOutline } from 'react-icons/io5'
import { MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Drawer } from '@/components/ui/drawer'
import { useDispatch, useSelector } from 'react-redux'
import { setCartOpen } from '@/store/cartSlice'
import { useAppContext } from '@/context/AppContext'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/restaurants', label: 'Restaurants' },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const dispatch = useDispatch()
  const items = useSelector((state) => state.cart.items)
  const { user } = useAppContext()

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand & Delivery Address */}
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2 text-primary">
            <IoFastFood className="h-7 w-7" />
            <span className="font-display text-xl font-bold tracking-tight text-foreground">
              Foodie<span className="text-primary">Hub</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5">
            <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
            <span className="caption truncate max-w-[200px] text-foreground">
              {user.defaultAddress}
            </span>
          </div>
        </div>

        {/* Right Side: Navigation & Actions */}
        <div className="flex items-center gap-2">
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 mr-2">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <Link to="/profile" className="inline-flex">
            <Button variant="ghost" size="icon" aria-label="Customer profile">
              <IoPersonOutline className="h-5 w-5" />
            </Button>
          </Link>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => dispatch(setCartOpen(true))}
            aria-label="Open cart"
            className="relative h-9 w-9 p-0 sm:h-8 sm:w-auto sm:gap-2 sm:rounded-full sm:bg-primary sm:px-4 sm:text-primary-foreground sm:shadow-sm sm:hover:bg-primary/90 sm:hover:text-primary-foreground"
          >
            <IoCartOutline className="h-5 w-5 sm:h-4 sm:w-4" />
            <span className="hidden sm:inline">Cart</span>
            {totalCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground sm:static sm:ml-0.5 sm:h-5 sm:min-w-5 sm:bg-white sm:px-1.5 sm:text-xs sm:text-primary">
                {totalCount}
              </span>
            )}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <IoMenu className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        title="Menu"
      >
        <div className="flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `rounded-xl px-4 py-3 text-sm font-semibold ${
                  isActive
                    ? 'bg-accent text-accent-foreground'
                    : 'text-foreground hover:bg-secondary'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </Drawer>
    </header>
  )
}
