import { Link } from 'react-router-dom'
import { ArrowRightIcon, PawIcon, SearchIcon } from '../components/Icons'

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[60vh] items-center py-16">
      <div className="mx-auto max-w-2xl text-center">
        <div className="relative mx-auto grid h-32 w-32 place-items-center">
          <span className="absolute inset-0 rounded-full bg-sun-200/70" />
          <span className="absolute inset-4 rounded-full bg-teal-100" />
          <PawIcon className="relative h-14 w-14 animate-wag text-teal-600" />
        </div>
        <p className="mt-6 font-display text-6xl font-extrabold text-teal-200 sm:text-7xl">404</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-teal-950 sm:text-4xl">
          This page wandered off to sniff something
        </h1>
        <p className="mx-auto mt-3 max-w-md text-cocoa/70">
          We could not find the page you were looking for. Let us lead you back to somewhere
          friendlier.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary">
            Back home
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          <Link to="/shop" className="btn-secondary">
            <SearchIcon className="h-4 w-4" />
            Browse the shop
          </Link>
        </div>
      </div>
    </section>
  )
}
