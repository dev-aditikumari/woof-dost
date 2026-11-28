import { Link, useLocation, useParams } from 'react-router-dom'
import OrderSummary from '../components/OrderSummary'
import { formatDateTime } from '../lib/format'
import { normalizeOrderNumber } from '../lib/order'
import { getLatestOrder, getOrderById } from '../lib/orders'
import {
  ArrowRightIcon,
  CheckIcon,
  PawIcon,
  SearchIcon,
  ShieldIcon,
} from '../components/Icons'

export default function Confirmation() {
  const { orderNumber } = useParams()
  const location = useLocation()
  const stateOrder = location.state?.order
  const storedOrder = orderNumber ? getOrderById(orderNumber) : getLatestOrder()

  const stateMatches =
    stateOrder && (!orderNumber || normalizeOrderNumber(stateOrder.id) === normalizeOrderNumber(orderNumber))
  const order = storedOrder || (stateMatches ? stateOrder : null)

  if (!order) {
    return (
      <section className="container-x py-14 sm:py-20">
        <div className="mx-auto max-w-2xl rounded-4xl border border-teal-100 bg-white p-8 text-center shadow-soft sm:p-12">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-teal-100 text-teal-700">
            <PawIcon className="h-8 w-8" />
          </span>
          <h1 className="mt-5 font-display text-3xl font-extrabold text-teal-950 sm:text-4xl">
            No order to show here yet
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-cocoa/70">
            Place a demo order from the shop and your confirmation will appear here. Orders are
            saved in this browser for the concept store.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/shop" className="btn-primary">
              Visit the shop
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            <Link to="/order-lookup" className="btn-secondary">
              <SearchIcon className="h-4 w-4" />
              Look up an order
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="container-x py-10 sm:py-14">
      <div className="mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-4xl bg-teal-950 p-7 text-cream shadow-soft sm:p-10">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-sun-300/20 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-teal-700/40 blur-2xl" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-teal-900 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-sun-300">
              <CheckIcon className="h-4 w-4" />
              {location.state?.justPlaced ? 'Order placed' : 'Order confirmed'}
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-cream sm:text-4xl">
              {location.state?.justPlaced
                ? 'Thank you — your demo order is in.'
                : 'Your Woof Dost demo order.'}
            </h1>
            <p className="mt-2 max-w-xl text-teal-200/90">
              This is a concept order saved on this device. Nothing was charged and nothing will
              be shipped.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <div className="rounded-2xl border border-teal-800 bg-teal-900/70 px-4 py-3">
                <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-teal-300">
                  Order number
                </p>
                <p className="mt-0.5 font-display text-xl font-extrabold text-sun-300">{order.id}</p>
              </div>
              {order.createdAt && (
                <div className="rounded-2xl border border-teal-800 bg-teal-900/70 px-4 py-3">
                  <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-teal-300">
                    Placed
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-cream">{formatDateTime(order.createdAt)}</p>
                </div>
              )}
              <div className="rounded-2xl border border-teal-800 bg-teal-900/70 px-4 py-3">
                <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-teal-300">
                  Status
                </p>
                <p className="mt-0.5 text-sm font-bold text-cream">Placed · demo</p>
              </div>
            </div>
          </div>
        </div>

        {order.source === 'local' && (
          <p className="mt-4 flex items-start gap-2 rounded-2xl border border-sun-200 bg-sun-50 p-4 text-xs font-semibold leading-relaxed text-cocoa/70">
            <ShieldIcon className="mt-0.5 h-4 w-4 shrink-0 text-sun-700" />
            The order service was unavailable, so this order was validated and saved on this
            device. The flow is complete and your order number is still valid in this browser.
          </p>
        )}

        <div className="mt-6">
          <OrderSummary order={order} />
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-3xl border border-teal-100 bg-white p-5 shadow-card sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-lg font-extrabold text-teal-950">
              Keep your order number
            </h2>
            <p className="mt-1 text-sm text-cocoa/70">
              You can find this order again with your email and order number on this browser.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/quiz" className="btn-secondary">
              <PawIcon className="h-4 w-4" />
              Plan my dog's day
            </Link>
            <Link to="/order-lookup" className="btn-secondary">
              <SearchIcon className="h-4 w-4" />
              Order lookup
            </Link>
            <Link to="/shop" className="btn-primary">
              Continue shopping
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <p className="mt-5 text-center text-xs font-semibold text-cocoa/50">
          Woof Dost is a concept product. Orders are stored only in this browser for the demo.
        </p>
      </div>
    </section>
  )
}
