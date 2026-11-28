import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { ArrowRightIcon, BoxIcon, PawIcon, SearchIcon, XIcon } from '../components/Icons'
import { categories, products } from '../data/products'

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
]

export default function Shop() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('featured')

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase()
    const list = products.filter((product) => {
      const matchesCategory = category === 'All' || product.category === category
      const matchesQuery =
        !search ||
        product.name.toLowerCase().includes(search) ||
        product.description.toLowerCase().includes(search) ||
        product.category.toLowerCase().includes(search)
      return matchesCategory && matchesQuery
    })

    if (sort === 'price-asc') return [...list].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') return [...list].sort((a, b) => b.price - a.price)
    return list
  }, [category, query, sort])

  const hasFilters = category !== 'All' || query.trim() !== ''

  function resetFilters() {
    setCategory('All')
    setQuery('')
    setSort('featured')
  }

  return (
    <>
      <section className="relative overflow-hidden border-b border-teal-100 bg-teal-50/60">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-sun-200/60 blur-3xl" />
        <div className="container-x relative py-12 sm:py-16">
          <nav className="text-xs font-bold uppercase tracking-[0.14em] text-teal-600" aria-label="Breadcrumb">
            <Link to="/" className="transition hover:text-teal-800">
              Home
            </Link>
            <span className="mx-2 text-teal-300">/</span>
            <span className="text-teal-800">Shop</span>
          </nav>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight text-teal-950 sm:text-5xl">
            Everything for a fuller, happier day.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-cocoa/70">
            Start with a bundle, then add stations, puzzle modules and trays as your dog grows
            confident. Every piece is designed to work together.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-xs font-bold text-teal-800">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5">
              <PawIcon className="h-3.5 w-3.5" /> Concept store
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5">
              <BoxIcon className="h-3.5 w-3.5" /> No payment taken
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5">
              <SearchIcon className="h-3.5 w-3.5" /> {products.length} products
            </span>
          </div>
        </div>
      </section>

      <section className="container-x py-10 sm:py-12">
        <div className="rounded-3xl border border-teal-100 bg-white p-4 shadow-card sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={category === item}
                  className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                    category === item
                      ? 'bg-teal-600 text-white shadow-sm'
                      : 'bg-teal-50 text-teal-700 hover:bg-teal-100'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <label className="relative block">
                <span className="sr-only">Search products</span>
                <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-teal-500" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search the shop"
                  className="w-full rounded-full border border-teal-200 bg-cream py-2.5 pl-9 pr-4 text-sm font-semibold text-cocoa placeholder:text-cocoa/40 focus:border-teal-500 sm:w-56"
                />
              </label>
              <label className="flex items-center gap-2 text-sm font-bold text-cocoa/70">
                <span className="sr-only">Sort products</span>
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  className="w-full rounded-full border border-teal-200 bg-cream px-4 py-2.5 text-sm font-semibold text-cocoa focus:border-teal-500 sm:w-auto"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3">
          <p className="text-sm font-bold text-cocoa/60">
            Showing <span className="text-teal-800">{filtered.length}</span> of {products.length}{' '}
            products
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-teal-600 transition hover:text-teal-800"
            >
              <XIcon className="h-3.5 w-3.5" />
              Clear filters
            </button>
          )}
        </div>

        {filtered.length > 0 ? (
          <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-5 flex flex-col items-center rounded-3xl border border-dashed border-teal-300 bg-white p-12 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-teal-100 text-teal-700">
              <SearchIcon className="h-7 w-7" />
            </span>
            <h2 className="mt-4 font-display text-2xl font-extrabold text-teal-950">
              No treats found here
            </h2>
            <p className="mt-2 max-w-md text-sm text-cocoa/70">
              Try a different search or clear the filters to see the whole shop.
            </p>
            <button type="button" onClick={resetFilters} className="btn-primary mt-5">
              Show all products
            </button>
          </div>
        )}

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl bg-sun-100 p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-xl font-extrabold text-teal-950">
              Not sure which bundle fits?
            </h2>
            <p className="mt-1 text-sm font-semibold text-cocoa/70">
              Answer a few questions about your dog and we’ll suggest a starting point.
            </p>
          </div>
          <Link to="/quiz" className="btn-primary shrink-0">
            Plan my dog’s day
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
