import SmartImage from './SmartImage'
import { formatPrice } from '../lib/format'
import { paymentLabel } from '../lib/order'
import { getProduct } from '../data/products'
import { CheckIcon, MailIcon, PawIcon, ShieldIcon } from './Icons'

export default function OrderSummary({ order }) {
  const items = Array.isArray(order.items) ? order.items : []
  const subtotal =
    typeof order.subtotal === 'number'
      ? order.subtotal
      : items.reduce((sum, item) => sum + (Number(item.lineTotal) || 0), 0)
  const delivery = typeof order.delivery === 'number' ? order.delivery : 0
  const total = typeof order.total === 'number' ? order.total : subtotal + delivery
  const customer = order.customer || {}

  return (
    <div className="space-y-5">
      <section className="rounded-3xl border border-teal-100 bg-white p-5 shadow-card sm:p-6">
        <h2 className="font-display text-xl font-extrabold text-teal-950">
          Your items
        </h2>
        <ul className="mt-4 divide-y divide-teal-100">
          {items.map((item, index) => {
            const product = getProduct(item.id)
            const lineTotal = Number(item.lineTotal) || Number(item.price) * Number(item.qty) || 0
            return (
              <li key={`${item.id}-${index}`} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                <SmartImage
                  src={product?.image || item.image}
                  alt={item.name || product?.name || 'Woof Dost item'}
                  label={item.name || product?.name || 'Woof Dost'}
                  className="h-16 w-16 shrink-0 rounded-2xl"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-sm font-extrabold text-teal-900">
                    {item.name || product?.name || 'Woof Dost item'}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-cocoa/60">
                    {formatPrice(Number(item.price) || 0)} × {item.qty}
                  </p>
                </div>
                <span className="font-display text-sm font-extrabold text-teal-950">
                  {formatPrice(lineTotal)}
                </span>
              </li>
            )
          })}
        </ul>

        <dl className="mt-5 space-y-2 border-t border-teal-100 pt-4 text-sm font-semibold">
          <div className="flex items-center justify-between gap-3">
            <dt className="text-cocoa/65">Subtotal</dt>
            <dd className="text-teal-950">{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-cocoa/65">Delivery</dt>
            <dd className="text-teal-700">{delivery === 0 ? 'Free (concept)' : formatPrice(delivery)}</dd>
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-teal-100 pt-2 text-base">
            <dt className="font-display font-extrabold text-teal-950">Total</dt>
            <dd className="font-display font-extrabold text-teal-950">{formatPrice(total)}</dd>
          </div>
        </dl>
      </section>

      <div className="grid gap-5 sm:grid-cols-2">
        <section className="rounded-3xl border border-teal-100 bg-white p-5 shadow-card">
          <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-teal-950">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-teal-100 text-teal-700">
              <PawIcon className="h-4 w-4" />
            </span>
            Delivery address
          </h2>
          <address className="mt-3 space-y-0.5 text-sm not-italic leading-relaxed text-cocoa/75">
            <p className="font-bold text-teal-900">{customer.name}</p>
            <p>{customer.address}</p>
            <p>
              {customer.city}, {customer.state} — {customer.pincode}
            </p>
            <p className="flex items-center gap-1.5 pt-1 text-xs font-semibold text-cocoa/60">
              <MailIcon className="h-3.5 w-3.5" />
              {customer.email}
            </p>
            <p className="text-xs font-semibold text-cocoa/60">{customer.phone}</p>
          </address>
        </section>

        <section className="rounded-3xl border border-teal-100 bg-white p-5 shadow-card">
          <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-teal-950">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-sun-200 text-teal-950">
              <ShieldIcon className="h-4 w-4" />
            </span>
            Payment
          </h2>
          <p className="mt-3 font-display text-base font-extrabold text-teal-900">
            {paymentLabel(order.payment)}
          </p>
          <p className="mt-1 flex items-start gap-1.5 text-xs font-semibold leading-relaxed text-cocoa/60">
            <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600" />
            Demo payment only — no real charge was made.
          </p>
          <p className="mt-3 rounded-xl bg-cream px-3 py-2 text-[0.7rem] font-semibold leading-relaxed text-cocoa/60">
            Woof Dost is a concept product. This order is a demonstration and will not be shipped.
          </p>
        </section>
      </div>
    </div>
  )
}
