import { createContext, useCallback, useContext, useMemo, useState } from 'react'

// In-memory demo cart (no localStorage, no checkout). Items are keyed by name.
const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState([]) // [{ name, price, qty }]
  const [isOpen, setIsOpen] = useState(false)

  const addItem = useCallback((item) => {
    setItems((prev) => {
      const i = prev.findIndex((p) => p.name === item.name)
      if (i >= 0) {
        const next = [...prev]
        next[i] = { ...next[i], qty: next[i].qty + 1 }
        return next
      }
      return [...prev, { name: item.name, price: Number(item.price) || 0, qty: 1 }]
    })
  }, [])

  // delta of +1 / -1; removes the line when qty hits 0
  const changeQty = useCallback((name, delta) => {
    setItems((prev) =>
      prev.flatMap((p) => {
        if (p.name !== name) return [p]
        const qty = p.qty + delta
        return qty <= 0 ? [] : [{ ...p, qty }]
      }),
    )
  }, [])

  const removeItem = useCallback((name) => {
    setItems((prev) => prev.filter((p) => p.name !== name))
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])

  const count = useMemo(() => items.reduce((s, p) => s + p.qty, 0), [items])
  const total = useMemo(() => items.reduce((s, p) => s + p.qty * p.price, 0), [items])

  const value = useMemo(
    () => ({
      items,
      addItem,
      changeQty,
      removeItem,
      clearCart,
      isOpen,
      openCart,
      closeCart,
      count,
      total,
    }),
    [items, addItem, changeQty, removeItem, clearCart, isOpen, openCart, closeCart, count, total],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  return useContext(CartContext)
}
