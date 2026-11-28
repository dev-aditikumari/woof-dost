import { Link } from 'react-router-dom'
import SmartImage from '../components/SmartImage'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../lib/format'
import {
  ArrowRightIcon,
  CartIcon,
  CheckIcon,
  MinusIcon,
  PawIcon,
  PlusIcon,
  ShieldIcon,
  TrashIcon,
} from '../components/Icons'

export default function Cart() {
  const { detailed, subtotal, count, setQty, removeItem, clearCart } = useCart()

  return (
    <section className="container-x py-10 sm:py-14">
      <nav className="text-xs font-bold uppercase tracking-[0.14em] text-teal-600" aria-label="Breadcrumb">
        <Link to="/" className="transition hover:text-teal-800">
          Home
        </Link>
        <span className="mx-2 text-teal-300">/</span>
        <span className="text-teal-800">Cart</span>
      </nav>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-4xl font-extrabold text-teal-950 sm:text-5xl">Your cart</h1>
          <p className="mt-2 text-cocoa/70">
            {count === 0
              ? 'A good day starts with a little planning.'
              : `${count} ${count === 1 ? 'item' : 'items'} ready for a happier day.`}
          </p>
        </div>
        <Link to="/shop" className="btn-ghost">
          Continue shopping
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>

      {detailed.length === 0 ? (
        <div className="mt-8 flex flex-col items-center rounded-4xl border border-dashed border-teal-300 bg-white p-12 text-center shadow-card">
          <span className="grid h-16 w-16 place-items-center rounded-3xl bg-teal-100 text-teal-700">
            <CartIcon className="h-8 w-8" />
          </span>
          <h2 className="mt-5 font-display text-2xl font-extrabold text-teal-950">
            Your cart is feeling light
          </h2>
          <p className="mt-2 max-w-md text-sm text-cocoa/70">
            Add a bundle, an extra station or a puzzle pack and it will wait here for you.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/shop" className="btn-primary">
              Browse the shop
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link to="/product" className="btn-secondary">
              Meet Woof Dost
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-4">
            {detailed.map(({ product, qty, lineTotal }) => (
              <article
                key={product.id}
                className="flex flex-col gap-4 rounded-3xl border border-teal-100 bg-white p-4 shadow-card sm:flex-row sm:items-center"
              >
                <Link to="/product" className="shrink-0" aria-label={`View ${product.name}`}>
                  <SmartImage
                    src={product.image}
                    alt={product.name}
                    label={product.name}
                    className="h-24 w-full rounded-2xl sm:w-24"
                  />
                </Link>

                <div className="min-w-0 flex-1">
                  <Link
                    to="/product"
                    className="font-display text-lg font-extrabold text-teal-900 transition hover:text-teal-700"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-0.5 text-xs font-bold uppercase tracking-[0.12em] text-teal-600">
                    {product.category}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-cocoa/60">
                    {formatPrice(product.price)} each
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
                  <div className="inline-flex items-center gap-1 rounded-full border border-teal-200 bg-cream p-1">
                    <button
                      type="button"
                      onClick={() => setQty(product.id, qty - 1)}
                      className="grid h-8 w-8 place-items-center rounded-full text-teal-700 transition hover:bg-teal-100"
                      aria-label={`Decrease quantity of ${product.name}`}
                    >
                      <MinusIcon className="h-4 w-4" />
                    </button>
                    <span className="min-w-7 text-center text-sm font-extrabold text-teal-950">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty(product.id, qty + 1)}
                      className="grid h-8 w-8 place-items-center rounded-full text-teal-700 transition hover:bg-teal-100"
                      aria-label={`Increase quantity of ${product.name}`}
                    >
                      <PlusIcon className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-display text-lg font-extrabold text-teal-950">
                      {formatPrice(lineTotal)}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem(product.id)}
                      className="grid h-9 w-9 place-items-center rounded-full text-cocoa/40 transition hover:bg-orange-50 hover:text-orange-700"
                      aria-label={`Remove ${product.name} from cart`}
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}

            <button
              type="button"
              onClick={clearCart}
              className="text-xs font-extrabold uppercase tracking-[0.12em] text-cocoa/50 transition hover:text-orange-700"
            >
              Empty cart
            </button>
          </div>

          <aside className="h-fit rounded-3xl border border-teal-100 bg-white p-6 shadow-card lg:sticky lg:top-24">
            <h2 className="font-display text-xl font-extrabold text-teal-950">Order summary</h2>
            <dl className="mt-4 space-y-3 text-sm font-semibold">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-cocoa/65">Subtotal</dt>
                <dd className="text-teal-950">{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-cocoa/65">Delivery</dt>
                <dd className="text-teal-700">Free (concept)</dd>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-teal-100 pt-3 text-base">
                <dt className="font-display font-extrabold text-teal-950">Total</dt>
                <dd className="font-display font-extrabold text-teal-950">{formatPrice(subtotal)}</dd>
              </div>
            </dl>

            <Link to="/checkout" className="btn-primary mt-6 w-full">
              Go to checkout
              <ArrowRightIcon className="h-4 w-4" />
            </Link>

            <div className="mt-4 space-y-2 text-xs font-semibold text-cocoa/60">
              <p className="flex items-center gap-1.5">
                <CheckIcon className="h-3.5 w-3.5 text-teal-600" />
                Cart saves automatically on this device
              </p>
              <p className="flex items-center gap-1.5">
                <ShieldIcon className="h-3.5 w-3.5 text-teal-600" />
                Concept store — no payment is taken
              </p>
            </div>
          </aside>
        </div>
      )}

      {detailed.length > 0 && (
        <div className="mt-8 flex items-center gap-3 rounded-2xl bg-sun-100 p-4 text-sm font-semibold text-cocoa/75">
          <PawIcon className="h-5 w-5 shrink-0 text-teal-700" />
          Not sure you have the right mix? The Day Plan quiz can suggest a bundle for your dog.
          <Link
            to="/quiz"
            className="ml-auto hidden shrink-0 font-extrabold text-teal-800 underline-offset-4 hover:underline sm:inline"
          >
            Take the quiz
          </Link>
        </div>
      )}
    </section>
  )
}
