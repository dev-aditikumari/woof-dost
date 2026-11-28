import { useState } from 'react'
import { Link } from 'react-router-dom'
import OrderSummary from '../components/OrderSummary'
import { formatDateTime } from '../lib/format'
import { isValidEmail, isValidOrderNumber } from '../lib/order'
import { findOrder } from '../lib/orders'
import {
  ArrowRightIcon,
  CheckIcon,
  MailIcon,
  SearchIcon,
  ShieldIcon,
  XIcon,
} from '../components/Icons'

export default function OrderLookup() {
  const [form, setForm] = useState({ email: '', orderNumber: '' })
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)
  const [notFound, setNotFound] = useState('')
  const [searched, setSearched] = useState(false)
  const [searching, setSearching] = useState(false)

  function update(field, value) {
    const nextValue = field === 'orderNumber' ? value.toUpperCase() : value
    setForm((current) => ({ ...current, [field]: nextValue }))
    setResult(null)
    setNotFound('')
    setSearched(false)
    if (errors[field]) {
      setErrors((current) => {
        const next = { ...current }
        delete next[field]
        return next
      })
    }
  }

  function validate() {
    const next = {}
    if (!form.email.trim()) next.email = 'Please enter the email used for the order.'
    else if (!isValidEmail(form.email)) next.email = 'Enter a valid email address.'

    if (!form.orderNumber.trim()) next.orderNumber = 'Please enter your order number.'
    else if (!isValidOrderNumber(form.orderNumber)) next.orderNumber = 'Order numbers look like PC-123456.'

    return next
  }

  function handleSubmit(event) {
    event.preventDefault()
    const next = validate()
    if (Object.keys(next).length > 0) {
      setErrors(next)
      setResult(null)
      setNotFound('')
      setSearched(false)
      const first = ['email', 'orderNumber'].find((field) => next[field])
      if (first) window.setTimeout(() => document.getElementById(`lookup-${first}`)?.focus(), 30)
      return
    }

    setSearching(true)
    const order = findOrder({ email: form.email, orderNumber: form.orderNumber })
    setSearching(false)
    setErrors({})
    setSearched(true)
    if (order) {
      setResult(order)
      setNotFound('')
    } else {
      setResult(null)
      setNotFound('We could not find an order with that email and order number in this browser.')
    }
  }

  return (
    <section className="container-x py-10 sm:py-14">
      <nav className="text-xs font-bold uppercase tracking-[0.14em] text-teal-600" aria-label="Breadcrumb">
        <Link to="/" className="transition hover:text-teal-800">
          Home
        </Link>
        <span className="mx-2 text-teal-300">/</span>
        <span className="text-teal-800">Order lookup</span>
      </nav>

      <div className="mx-auto mt-4 max-w-4xl">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-4xl font-extrabold text-teal-950 sm:text-5xl">
              Order lookup
            </h1>
            <p className="mt-2 max-w-xl text-cocoa/70">
              Enter the email you used and your order number to see your demo order again.
            </p>
          </div>
          <Link to="/shop" className="btn-ghost">
            Back to shop
          </Link>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-7 rounded-3xl border border-teal-100 bg-white p-5 shadow-card sm:p-6"
        >
          <div className="grid gap-4 sm:grid-cols-[1.2fr_1fr]">
            <div>
              <label
                htmlFor="lookup-email"
                className="mb-1.5 block text-xs font-extrabold uppercase tracking-[0.12em] text-teal-700"
              >
                Email
              </label>
              <input
                id="lookup-email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(event) => update('email', event.target.value)}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'lookup-email-error' : undefined}
                className={`w-full rounded-2xl border-2 px-4 py-3 text-sm font-semibold text-cocoa placeholder:text-cocoa/35 transition ${
                  errors.email
                    ? 'border-orange-300 bg-orange-50/40 focus:border-orange-500'
                    : 'border-teal-200 bg-white focus:border-teal-500'
                }`}
              />
              {errors.email && (
                <p id="lookup-email-error" className="mt-1.5 flex items-start gap-1 text-xs font-bold text-orange-700">
                  <XIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="lookup-orderNumber"
                className="mb-1.5 block text-xs font-extrabold uppercase tracking-[0.12em] text-teal-700"
              >
                Order number
              </label>
              <input
                id="lookup-orderNumber"
                type="text"
                value={form.orderNumber}
                onChange={(event) => update('orderNumber', event.target.value)}
                placeholder="PC-123456"
                maxLength={9}
                aria-invalid={Boolean(errors.orderNumber)}
                aria-describedby={errors.orderNumber ? 'lookup-orderNumber-error' : undefined}
                className={`w-full rounded-2xl border-2 px-4 py-3 text-sm font-semibold uppercase tracking-wide text-cocoa placeholder:normal-case placeholder:text-cocoa/35 transition ${
                  errors.orderNumber
                    ? 'border-orange-300 bg-orange-50/40 focus:border-orange-500'
                    : 'border-teal-200 bg-white focus:border-teal-500'
                }`}
              />
              {errors.orderNumber && (
                <p
                  id="lookup-orderNumber-error"
                  className="mt-1.5 flex items-start gap-1 text-xs font-bold text-orange-700"
                >
                  <XIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  {errors.orderNumber}
                </p>
              )}
              <p className="mt-1.5 text-xs font-semibold text-cocoa/50">
                You can type the six digits without “PC-”.
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button type="submit" className="btn-primary" disabled={searching}>
              <SearchIcon className="h-4 w-4" />
              {searching ? 'Finding...' : 'Find my order'}
            </button>
            <p className="flex items-center gap-1.5 text-xs font-semibold text-cocoa/55">
              <ShieldIcon className="h-3.5 w-3.5 text-teal-600" />
              Orders are stored in this browser only.
            </p>
          </div>
        </form>

        {notFound && (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2 rounded-2xl border border-orange-200 bg-orange-50 p-4 text-sm font-bold text-orange-800"
          >
            <XIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              {notFound}{' '}
              <Link to="/shop" className="underline underline-offset-4">
                Place a demo order
              </Link>{' '}
              or check the email and order number again.
            </span>
          </div>
        )}

        {result && (
          <div className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-teal-100 bg-teal-50 p-5">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-teal-600 text-white">
                  <CheckIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-teal-600">
                    Order found
                  </p>
                  <p className="font-display text-xl font-extrabold text-teal-950">{result.id}</p>
                  {result.createdAt && (
                    <p className="text-xs font-semibold text-cocoa/60">
                      Placed {formatDateTime(result.createdAt)}
                    </p>
                  )}
                </div>
              </div>
              <Link to={`/confirmation/${result.id}`} className="btn-secondary">
                Open confirmation
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-5">
              <OrderSummary order={result} />
            </div>
          </div>
        )}

        {!searched && !result && !notFound && (
          <div className="mt-6 flex items-start gap-3 rounded-3xl border border-teal-100 bg-white p-5 text-sm text-cocoa/70 shadow-card">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-sun-100 text-sun-700">
              <MailIcon className="h-5 w-5" />
            </span>
            <p>
              Your order number is on the confirmation page. Because this is a concept store with
              no database, orders can only be found in the same browser where they were placed.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
