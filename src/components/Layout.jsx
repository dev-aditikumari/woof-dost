import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import GitHubCorner from './GitHubCorner'
import ScrollToTop from './ScrollToTop'

const pageTitles = {
  '/': 'Woof Dost — A happier day for your dog',
  '/shop': 'Woof Dost — Shop',
  '/product': 'Woof Dost — Product',
  '/cart': 'Woof Dost — Cart',
  '/checkout': 'Woof Dost — Checkout',
  '/confirmation': 'Woof Dost — Order confirmed',
  '/order-lookup': 'Woof Dost — Look up order',
  '/quiz': 'Woof Dost — Plan my dog’s day',
  '/demo-lab': 'Woof Dost — Demo Lab',
  '/does-not-exist': 'Woof Dost — 404',
}

export default function Layout() {
  const { pathname } = useLocation()
  const pageTitle =
    pageTitles[pathname] ?? pageTitles[pathname.replace(/^\/confirmation\/[^/]+/, '/confirmation')] ?? pageTitles['/']

  useEffect(() => {
    document.title = pageTitle
  }, [pathname, pageTitle])

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-teal-600 focus:px-4 focus:py-2 focus:font-bold focus:text-white"
      >
        Skip to content
      </a>
      <ScrollToTop />
      <Header />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <GitHubCorner />
    </div>
  )
}
