import { useRef, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import SmartImage from '../components/SmartImage'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../lib/format'
import {
  buildOrder,
  normalizeCustomer,
  PAYMENT_METHODS,
  validateCustomer,
  validatePayment,
} from '../lib/order'
import { nextOrderNumber, saveOrder } from '../lib/orders'
import {
  ArrowRightIcon,
  CheckIcon,
  PawIcon,
  ShieldIcon,
  XIcon,
} from '../components/Icons'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  pincode: '',
  payment: 'cod',
}

function inputClass(error) {
  return `w-full rounded-2xl border-2 px-4 py-3 text-sm font-semibold text-cocoa placeholder:text-cocoa/35 transition ${
    error
      ? 'border-orange-300 bg-orange-50/40 focus:border-orange-500'
      : 'border-teal-200 bg-white focus:border-teal-500'
  }`
}

function Field({ id, label, error, hint, className = '', children }) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-extrabold uppercase tracking-[0.12em] text-teal-700"
      >
        {label}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs font-semibold text-cocoa/50">{hint}</p>}
      {error && (
        <p
          id={`${id}-error`}
          className="mt-1.5 flex items-start gap-1 text-xs font-bold text-orange-700"
        >
          <XIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  )
}

export default function Checkout() {
  const { detailed, subtotal, count, clearCart } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const submittingRef = useRef(false)
  const orderPlacedRef = useRef(false)

  if (detailed.length === 0 && !orderPlacedRef.current) {
    return <Navigate to="/cart" replace />
  }

  function update(field, value) {
    let nextValue = value
    if (field === 'phone') nextValue = value.replace(/\D/g, '').slice(0, 10)
    if (field === 'pincode') nextValue = value.replace(/\D/g, '').slice(0, 6)
    setForm((current) => ({ ...current, [field]: nextValue }))
    setSubmitError('')
    if (errors[field]) {
      setErrors((current) => {
        const next = { ...current }
        delete next[field]
        return next
      })
    }
  }

  function validateAll() {
    const { errors: customerErrors } = validateCustomer(form)
    const next = { ...customerErrors }
    const paymentError = validatePayment(form.payment)
    if (paymentError) next.payment = paymentError
    return next
  }

  function validateField(field) {
    if (field === 'payment') return validatePayment(form.payment)
    const { errors: customerErrors } = validateCustomer(form)
    return customerErrors[field] || ''
  }

  function handleBlur(field) {
    const message = validateField(field)
    setErrors((current) => {
      const next = { ...current }
      if (message) next[field] = message
      else delete next[field]
      return next
    })
  }

  function focusFirstError(nextErrors) {
    const order = ['name', 'email', 'phone', 'address', 'city', 'state', 'pincode', 'payment']
    const first = order.find((field) => nextErrors[field])
    if (first) {
      window.setTimeout(() => document.getElementById(`field-${first}`)?.focus(), 30)
    }
  }

  function stopSubmitting() {
    submittingRef.current = false
    setSubmitting(false)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (submittingRef.current) return

    const nextErrors = validateAll()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setSubmitError('Please check the highlighted fields and try again.')
      focusFirstError(nextErrors)
      return
    }

    submittingRef.current = true
    setSubmitting(true)
    setErrors({})
    setSubmitError('')

    const customer = normalizeCustomer(form)
    const payload = {
      customer,
      payment: form.payment,
      items: detailed.map(({ product, qty }) => ({ id: product.id, qty })),
    }

    let order = null
    let usedFallback = false

    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), 8000)
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      })

      let data = null
      try {
        data = await response.json()
      } catch {
        data = null
      }

      if (response.status === 400 && data && data.errors) {
        setErrors(data.errors)
        setSubmitError(
          data.errors.items || data.errors.form || 'Please check the highlighted fields and try again.',
        )
        focusFirstError(data.errors)
        stopSubmitting()
        return
      }

      if (response.ok && data && data.ok && data.order) {
        order = data.order
      }
    } catch {
      order = null
    } finally {
      window.clearTimeout(timer)
    }

    if (!order) {
      usedFallback = true
      const local = buildOrder({
        customer,
        payment: form.payment,
        items: payload.items,
        orderNumber: nextOrderNumber(),
      })
      if (local.ok) order = local.order
    }

    if (!order) {
      setSubmitError('We could not place your order. Please check your details and try again.')
      stopSubmitting()
      return
    }

    const finalOrder = {
      ...order,
      createdAt: order.createdAt || new Date().toISOString(),
      source: usedFallback ? 'local' : 'server',
    }

    saveOrder(finalOrder)
    orderPlacedRef.current = true
    clearCart()
    navigate(`/confirmation/${finalOrder.id}`, { replace: true, state: { justPlaced: true } })
  }

  return (
    <section className="container-x py-10 sm:py-14">
      <nav
        className="text-xs font-bold uppercase tracking-[0.14em] text-teal-600"
        aria-label="Breadcrumb"
      >
        <Link to="/" className="transition hover:text-teal-800">
          Home
        </Link>
        <span className="mx-2 text-teal-300">/</span>
        <Link to="/cart" className="transition hover:text-teal-800">
          Cart
        </Link>
        <span className="mx-2 text-teal-300">/</span>
        <span className="text-teal-800">Checkout</span>
      </nav>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-4xl font-extrabold text-teal-950 sm:text-5xl">
            Checkout
          </h1>
          <p className="mt-2 max-w-xl text-cocoa/70">
            A few details and your dog’s day is on its way. This is a demo checkout — no real
            payment is taken.
          </p>
        </div>
        <Link to="/cart" className="btn-ghost">
          Back to cart
        </Link>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.45fr_1fr]">
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {submitError && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-2xl border border-orange-200 bg-orange-50 p-4 text-sm font-bold text-orange-800"
            >
              <XIcon className="mt-0.5 h-4 w-4 shrink-0" />
              {submitError}
            </div>
          )}

          <fieldset className="rounded-3xl border border-teal-100 bg-white p-5 shadow-card sm:p-6">
            <legend className="px-1 font-display text-xl font-extrabold text-teal-950">
              Contact details
            </legend>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field id="field-name" label="Full name" error={errors.name} className="sm:col-span-2">
                <input
                  id="field-name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(event) => update('name', event.target.value)}
                  onBlur={() => handleBlur('name')}
                  placeholder="Aditi Kumar"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'field-name-error' : undefined}
                  className={inputClass(errors.name)}
                />
              </Field>

              <Field id="field-email" label="Email" error={errors.email}>
                <input
                  id="field-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) => update('email', event.target.value)}
                  onBlur={() => handleBlur('email')}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'field-email-error' : undefined}
                  className={inputClass(errors.email)}
                />
              </Field>

              <Field
                id="field-phone"
                label="Phone"
                error={errors.phone}
                hint="10 digits, numbers only."
              >
                <input
                  id="field-phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  maxLength={10}
                  value={form.phone}
                  onChange={(event) => update('phone', event.target.value)}
                  onBlur={() => handleBlur('phone')}
                  placeholder="9876543210"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'field-phone-error' : undefined}
                  className={inputClass(errors.phone)}
                />
              </Field>
            </div>
          </fieldset>

          <fieldset className="rounded-3xl border border-teal-100 bg-white p-5 shadow-card sm:p-6">
            <legend className="px-1 font-display text-xl font-extrabold text-teal-950">
              Delivery address
            </legend>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field
                id="field-address"
                label="Address"
                error={errors.address}
                className="sm:col-span-2"
              >
                <textarea
                  id="field-address"
                  rows={3}
                  autoComplete="street-address"
                  value={form.address}
                  onChange={(event) => update('address', event.target.value)}
                  onBlur={() => handleBlur('address')}
                  placeholder="House number, street, area"
                  aria-invalid={Boolean(errors.address)}
                  aria-describedby={errors.address ? 'field-address-error' : undefined}
                  className={`${inputClass(errors.address)} resize-y`}
                />
              </Field>

              <Field id="field-city" label="City" error={errors.city}>
                <input
                  id="field-city"
                  type="text"
                  autoComplete="address-level2"
                  value={form.city}
                  onChange={(event) => update('city', event.target.value)}
                  onBlur={() => handleBlur('city')}
                  placeholder="Bengaluru"
                  aria-invalid={Boolean(errors.city)}
                  aria-describedby={errors.city ? 'field-city-error' : undefined}
                  className={inputClass(errors.city)}
                />
              </Field>

              <Field id="field-state" label="State" error={errors.state}>
                <input
                  id="field-state"
                  type="text"
                  autoComplete="address-level1"
                  value={form.state}
                  onChange={(event) => update('state', event.target.value)}
                  onBlur={() => handleBlur('state')}
                  placeholder="Karnataka"
                  aria-invalid={Boolean(errors.state)}
                  aria-describedby={errors.state ? 'field-state-error' : undefined}
                  className={inputClass(errors.state)}
                />
              </Field>

              <Field
                id="field-pincode"
                label="Pincode"
                error={errors.pincode}
                hint="6 digits."
              >
                <input
                  id="field-pincode"
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={6}
                  value={form.pincode}
                  onChange={(event) => update('pincode', event.target.value)}
                  onBlur={() => handleBlur('pincode')}
                  placeholder="560001"
                  aria-invalid={Boolean(errors.pincode)}
                  aria-describedby={errors.pincode ? 'field-pincode-error' : undefined}
                  className={inputClass(errors.pincode)}
                />
              </Field>
            </div>
          </fieldset>

          <fieldset className="rounded-3xl border border-teal-100 bg-white p-5 shadow-card sm:p-6">
            <legend className="px-1 font-display text-xl font-extrabold text-teal-950">
              Payment
            </legend>
            <p className="mt-1 text-sm font-semibold text-cocoa/60">
              Choose a demo payment method. No real charge is made and no payment details are
              collected.
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {PAYMENT_METHODS.map((method) => {
                const selected = form.payment === method.value
                return (
                  <label
                    key={method.value}
                    className={`cursor-pointer rounded-2xl border-2 p-4 transition focus-within:ring-4 focus-within:ring-sun-300/70 ${
                      selected
                        ? 'border-teal-600 bg-teal-50'
                        : 'border-teal-100 bg-white hover:border-teal-300'
                    }`}
                  >
                    <input
                      id={method.value === 'cod' ? 'field-payment' : undefined}
                      type="radio"
                      name="payment"
                      value={method.value}
                      checked={selected}
                      onChange={() => update('payment', method.value)}
                      className="sr-only"
                    />
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-extrabold text-teal-950">
                        {method.label}
                      </span>
                      <span
                        className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 ${
                          selected
                            ? 'border-teal-600 bg-teal-600 text-white'
                            : 'border-teal-300 bg-white'
                        }`}
                      >
                        {selected && <CheckIcon className="h-3 w-3" />}
                      </span>
                    </span>
                    <span className="mt-1 block text-xs font-semibold text-cocoa/60">
                      {method.short}
                    </span>
                    <span className="mt-2 inline-block rounded-full bg-sun-100 px-2 py-0.5 text-[0.6rem] font-extrabold uppercase tracking-[0.08em] text-sun-800">
                      Demo
                    </span>
                  </label>
                )
              })}
            </div>

            {errors.payment && (
              <p className="mt-3 flex items-start gap-1 text-xs font-bold text-orange-700">
                <XIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                {errors.payment}
              </p>
            )}

            <p className="mt-4 flex items-start gap-2 rounded-2xl bg-cream p-3 text-xs font-semibold leading-relaxed text-cocoa/65">
              <ShieldIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
              Demo payment only. Woof Dost is a concept product — no money is taken, no card or
              UPI details are collected, and nothing will be shipped.
            </p>
          </fieldset>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="submit"
              disabled={submitting}
              aria-busy={submitting}
              className="btn-primary w-full sm:w-auto"
            >
              {submitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Placing demo order…
                </>
              ) : (
                <>
                  <PawIcon className="h-4 w-4" />
                  Place demo order · {formatPrice(subtotal)}
                </>
              )}
            </button>
            <Link to="/cart" className="btn-ghost justify-center">
              Back to cart
            </Link>
          </div>
          <p className="text-xs font-semibold text-cocoa/50">
            Your order number will look like PC-123456. Orders are saved in this browser for the
            demo.
          </p>
        </form>

        <aside className="h-fit lg:sticky lg:top-24">
          <div className="rounded-3xl border border-teal-100 bg-white p-5 shadow-card sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-xl font-extrabold text-teal-950">Order summary</h2>
              <span className="rounded-full bg-teal-100 px-2.5 py-1 text-xs font-extrabold text-teal-700">
                {count} {count === 1 ? 'item' : 'items'}
              </span>
            </div>

            <ul className="mt-4 space-y-4">
              {detailed.map(({ product, qty, lineTotal }) => (
                <li key={product.id} className="flex items-center gap-3">
                  <SmartImage
                    src={product.image}
                    alt={product.name}
                    label={product.name}
                    className="h-14 w-14 shrink-0 rounded-xl"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-sm font-extrabold leading-tight text-teal-900">
                      {product.name}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-cocoa/60">Qty {qty}</p>
                  </div>
                  <span className="font-display text-sm font-extrabold text-teal-950">
                    {formatPrice(lineTotal)}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-5 space-y-2 border-t border-teal-100 pt-4 text-sm font-semibold">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-cocoa/65">Subtotal</dt>
                <dd className="text-teal-950">{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-cocoa/65">Delivery</dt>
                <dd className="text-teal-700">Free (concept)</dd>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-teal-100 pt-2 text-base">
                <dt className="font-display font-extrabold text-teal-950">Total</dt>
                <dd className="font-display font-extrabold text-teal-950">{formatPrice(subtotal)}</dd>
              </div>
            </dl>

            <div className="mt-4 space-y-2 rounded-2xl bg-cream p-3 text-xs font-semibold text-cocoa/60">
              <p className="flex items-center gap-1.5">
                <CheckIcon className="h-3.5 w-3.5 text-teal-600" />
                Server checks prices again before placing the order
              </p>
              <p className="flex items-center gap-1.5">
                <ShieldIcon className="h-3.5 w-3.5 text-teal-600" />
                Demo checkout — no real payment
              </p>
            </div>
          </div>

          <Link
            to="/quiz"
            className="mt-4 flex items-center justify-between gap-2 rounded-2xl bg-sun-100 p-4 text-sm font-bold text-cocoa/75 transition hover:bg-sun-200"
          >
            Want a bundle recommendation?
            <ArrowRightIcon className="h-4 w-4 shrink-0 text-teal-700" />
          </Link>
        </aside>
      </div>
    </section>
  )
}
