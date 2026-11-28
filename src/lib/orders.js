import { generateOrderNumber, normalizeOrderNumber } from './order.js'

const STORAGE_KEY = 'woofdost-orders'
const MAX_ORDERS = 50

export function getOrders() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((order) => order && typeof order === 'object' && order.id && Array.isArray(order.items))
  } catch {
    return []
  }
}

export function saveOrder(order) {
  try {
    const orders = getOrders()
    const next = [order, ...orders.filter((entry) => entry.id !== order.id)].slice(0, MAX_ORDERS)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    return true
  } catch {
    return false
  }
}

export function getOrderById(orderNumber) {
  const wanted = normalizeOrderNumber(orderNumber)
  return getOrders().find((order) => normalizeOrderNumber(order.id) === wanted) || null
}

export function findOrder({ email, orderNumber }) {
  const wantedEmail = String(email ?? '').trim().toLowerCase()
  const wantedNumber = normalizeOrderNumber(orderNumber)
  return (
    getOrders().find(
      (order) =>
        String(order.customer?.email ?? '').trim().toLowerCase() === wantedEmail &&
        normalizeOrderNumber(order.id) === wantedNumber,
    ) || null
  )
}

export function getLatestOrder() {
  return getOrders()[0] || null
}

export function nextOrderNumber() {
  const existing = new Set(getOrders().map((order) => normalizeOrderNumber(order.id)))
  let candidate = generateOrderNumber()
  let attempts = 0
  while (existing.has(candidate) && attempts < 30) {
    candidate = generateOrderNumber()
    attempts += 1
  }
  return candidate
}
