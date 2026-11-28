import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo'
import { CartIcon, CloseIcon, MenuIcon } from './Icons'
import { useCart } from '../context/CartContext'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/shop', label: 'Shop' },
  { to: '/product', label: 'Woof Dost' },
  { to: '/quiz', label: 'Plan My Dog’s Day' },
  { to: '/demo-lab', label: 'Demo Lab' },
]

export default function Header() {
  const { count } = useCart()
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    function handler(event) {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-teal-100/80 bg-cream/90 backdrop-blur-md">
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-bold transition ${
                  isActive
                    ? 'bg-teal-100 text-teal-800'
                    : 'text-cocoa/75 hover:bg-teal-50 hover:text-teal-800'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/cart"
            className="relative grid h-11 w-11 place-items-center rounded-full border-2 border-teal-600 bg-white text-teal-700 transition hover:-translate-y-0.5 hover:bg-teal-50"
            aria-label={`Cart, ${count} ${count === 1 ? 'item' : 'items'}`}
          >
            <CartIcon className="h-5 w-5" />
            <span
              className={`absolute -right-1.5 -top-1.5 grid h-6 min-w-6 place-items-center rounded-full px-1 text-xs font-extrabold shadow-sm transition ${
                count > 0 ? 'bg-sun-300 text-teal-950' : 'bg-teal-100 text-teal-700'
              }`}
            >
              {count}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="grid h-11 w-11 place-items-center rounded-full border-2 border-teal-600 bg-white text-teal-700 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain border-t border-teal-100 bg-cream lg:hidden"
        >
          <nav className="container-x flex flex-col gap-1 py-4" aria-label="Mobile navigation">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-3 text-base font-bold transition ${
                    isActive ? 'bg-teal-100 text-teal-800' : 'text-cocoa/80 hover:bg-teal-50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
