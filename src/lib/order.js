import { products } from '../data/products.js'

export const PAYMENT_METHODS = [
  {
    value: 'cod',
    label: 'Cash on delivery',
    short: 'Pay when it arrives',
    note: 'Demo only — no real delivery or payment.',
  },
  {
    value: 'upi',
    label: 'UPI',
    short: 'Demo UPI payment',
    note: 'Demo only — no UPI ID is collected and nothing is charged.',
  },
  {
    value: 'card',
    label: 'Card',
    short: 'Demo card payment',
    note: 'Demo only — no card details are collected and nothing is charged.',
  },
]

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^\d{10}$/
const PINCODE_RE = /^\d{6}$/
const ORDER_NUMBER_RE = /^PC-\d{6}$/

export function normalizeCustomer(customer = {}) {
  return {
    name: String(customer.name ?? '').trim(),
    email: String(customer.email ?? '').trim().toLowerCase(),
    phone: String(customer.phone ?? '').replace(/\D/g, ''),
    address: String(customer.address ?? '').trim(),
    city: String(customer.city ?? '').trim(),
    state: String(customer.state ?? '').trim(),
    pincode: String(customer.pincode ?? '').replace(/\D/g, ''),
  }
}

export function isValidEmail(value) {
  return EMAIL_RE.test(String(value ?? '').trim())
}

export function normalizeOrderNumber(value) {
  const raw = String(value ?? '').trim().toUpperCase()
  return /^\d{6}$/.test(raw) ? `PC-${raw}` : raw
}

export function isValidOrderNumber(value) {
  return ORDER_NUMBER_RE.test(normalizeOrderNumber(value))
}

export function paymentLabel(value) {
  return PAYMENT_METHODS.find((method) => method.value === value)?.label ?? value
}

export function validateCustomer(customer = {}) {
  const clean = normalizeCustomer(customer)
  const errors = {}

  if (!clean.name) errors.name = 'Please enter your name.'
  else if (clean.name.length < 2) errors.name = 'Name must be at least 2 characters.'
  else if (clean.name.length > 80) errors.name = 'Name must be 80 characters or fewer.'

  if (!clean.email) errors.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(clean.email)) errors.email = 'Enter a valid email address.'
  else if (clean.email.length > 120) errors.email = 'Email must be 120 characters or fewer.'

  if (!clean.phone) errors.phone = 'Please enter your phone number.'
  else if (!PHONE_RE.test(clean.phone)) errors.phone = 'Enter a 10-digit phone number.'

  if (!clean.address) errors.address = 'Please enter your delivery address.'
  else if (clean.address.length < 5) errors.address = 'Address must be at least 5 characters.'
  else if (clean.address.length > 300) errors.address = 'Address must be 300 characters or fewer.'

  if (!clean.city) errors.city = 'Please enter your city.'
  else if (clean.city.length < 2) errors.city = 'City must be at least 2 characters.'
  else if (clean.city.length > 60) errors.city = 'City must be 60 characters or fewer.'

  if (!clean.state) errors.state = 'Please enter your state.'
  else if (clean.state.length < 2) errors.state = 'State must be at least 2 characters.'
  else if (clean.state.length > 60) errors.state = 'State must be 60 characters or fewer.'

  if (!clean.pincode) errors.pincode = 'Please enter your pincode.'
  else if (!PINCODE_RE.test(clean.pincode)) errors.pincode = 'Enter a 6-digit pincode.'

  return { customer: clean, errors }
}

export function validatePayment(method) {
  if (!PAYMENT_METHODS.some((option) => option.value === method)) {
    return 'Choose a payment option.'
  }
  return ''
}

export function validateItems(items) {
  const errors = {}
  if (!Array.isArray(items) || items.length === 0) {
    return { items: [], errors: { items: 'Your cart is empty.' } }
  }
  if (items.length > 50) {
    return { items: [], errors: { items: 'There are too many different items in this order.' } }
  }

  const cleanItems = []
  for (const raw of items) {
    if (!raw || typeof raw !== 'object') {
      errors.items = 'One of the cart items is not valid.'
      continue
    }
    const id = String(raw.id ?? '')
    const qty = Number(raw.qty)
    const product = products.find((entry) => entry.id === id)
    if (!product) {
      errors.items = 'One of the items is no longer available.'
      continue
    }
    if (!Number.isInteger(qty) || qty < 1 || qty > 99) {
      errors.items = 'Each quantity must be a whole number between 1 and 99.'
      continue
    }
    cleanItems.push({ id, qty })
  }

  if (cleanItems.length === 0 && !errors.items) {
    errors.items = 'Your cart is empty.'
  }

  return { items: cleanItems, errors }
}

export function generateOrderNumber() {
  return `PC-${Math.floor(100000 + Math.random() * 900000)}`
}

export function buildOrder({ customer, payment, items, orderNumber, createdAt } = {}) {
  const { customer: cleanCustomer, errors: customerErrors } = validateCustomer(customer)
  const { items: cleanItems, errors: itemErrors } = validateItems(items)
  const paymentError = validatePayment(payment)

  const errors = { ...customerErrors, ...itemErrors }
  if (paymentError) errors.payment = paymentError
  if (Object.keys(errors).length > 0) return { ok: false, errors }

  const lineItems = cleanItems.map(({ id, qty }) => {
    const product = products.find((entry) => entry.id === id)
    const lineTotal = product.price * qty
    return {
      id,
      name: product.name,
      price: product.price,
      qty,
      lineTotal,
      image: product.image,
    }
  })

  const subtotal = lineItems.reduce((sum, item) => sum + item.lineTotal, 0)
  const id = isValidOrderNumber(orderNumber) ? normalizeOrderNumber(orderNumber) : generateOrderNumber()

  return {
    ok: true,
    order: {
      id,
      orderNumber: id,
      customer: cleanCustomer,
      items: lineItems,
      subtotal,
      delivery: 0,
      total: subtotal,
      payment,
      status: 'placed',
      createdAt: createdAt || new Date().toISOString(),
    },
  }
}
