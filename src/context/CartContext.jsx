import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getProduct, products } from '../data/products'

const STORAGE_KEY = 'woofdost-cart'

const CartContext = createContext(null)

function readCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((item) => item && getProduct(item.id) && Number(item.qty) > 0)
      .map((item) => ({ id: item.id, qty: Math.min(99, Math.floor(Number(item.qty))) }))
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readCart)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Storage may be unavailable; the cart still works for this visit.
    }
  }, [items])

  function addItem(id, qty = 1) {
    const amount = Math.max(1, Math.floor(Number(qty) || 1))
    setItems((current) => {
      const existing = current.find((item) => item.id === id)
      if (existing) {
        return current.map((item) =>
          item.id === id ? { ...item, qty: Math.min(99, item.qty + amount) } : item,
        )
      }
      return [...current, { id, qty: Math.min(99, amount) }]
    })
  }

  function setQty(id, qty) {
    const amount = Math.floor(Number(qty) || 0)
    if (amount <= 0) {
      removeItem(id)
      return
    }
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, qty: Math.min(99, amount) } : item)),
    )
  }

  function removeItem(id) {
    setItems((current) => current.filter((item) => item.id !== id))
  }

  function clearCart() {
    setItems([])
  }

  const detailed = useMemo(
    () =>
      items
        .map((item) => {
          const product = products.find((entry) => entry.id === item.id)
          return product ? { ...item, product, lineTotal: product.price * item.qty } : null
        })
        .filter(Boolean),
    [items],
  )

  const count = items.reduce((total, item) => total + item.qty, 0)
  const subtotal = detailed.reduce((total, item) => total + item.lineTotal, 0)

  const value = {
    items,
    detailed,
    count,
    subtotal,
    addItem,
    setQty,
    removeItem,
    clearCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside a CartProvider')
  return context
}
