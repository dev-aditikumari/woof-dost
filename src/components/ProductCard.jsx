import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import SmartImage from './SmartImage'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../lib/format'
import { ArrowRightIcon, CheckIcon, PlusIcon } from './Icons'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function handleAdd() {
    addItem(product.id, 1)
    setAdded(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setAdded(false), 1600)
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-teal-100 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft">
      <Link to="/product" className="relative block" aria-label={`View ${product.name}`}>
        <SmartImage
          src={product.image}
          alt={product.name}
          label={product.name}
          className="aspect-[4/3] w-full"
          imgClassName="transition duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-sun-300 px-3 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-teal-950 shadow-sm">
            {product.badge}
          </span>
        )}
        <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-teal-700 backdrop-blur">
          {product.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-extrabold text-teal-900">
          <Link to="/product" className="transition hover:text-teal-700">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-cocoa/70">{product.description}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {product.highlights.map((highlight) => (
            <li
              key={highlight}
              className="rounded-full bg-teal-50 px-2.5 py-1 text-[0.7rem] font-bold text-teal-700"
            >
              {highlight}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="font-display text-xl font-extrabold text-teal-900">
            {formatPrice(product.price)}
          </span>
          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-extrabold transition ${
              added
                ? 'bg-teal-100 text-teal-800'
                : 'bg-teal-600 text-white hover:-translate-y-0.5 hover:bg-teal-700'
            }`}
          >
            {added ? <CheckIcon className="h-4 w-4" /> : <PlusIcon className="h-4 w-4" />}
            {added ? 'Added' : 'Add to cart'}
          </button>
        </div>

        <Link
          to="/product"
          className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-[0.12em] text-teal-600 transition hover:text-teal-800"
        >
          View details <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  )
}
