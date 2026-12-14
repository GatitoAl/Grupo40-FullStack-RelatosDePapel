import { useCallback, useEffect, useMemo, useState } from 'react'
import CartContext from '@/context/cart/CartContext.js'

const STORAGE_KEY = 'relatos-de-papel-cart'

function getInitialItems(initialItems) {
  if (initialItems) return initialItems

  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY)) ?? []
  } catch {
    return []
  }
}

function CartProvider({ children, initialItems }) {
  const [items, setItems] = useState(() => getInitialItems(initialItems))
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const addItem = useCallback((book) => {
    setItems((currentItems) => {
      const existing = currentItems.find((item) => item.id === book.id)

      if (existing) {
        return currentItems.map((item) =>
          item.id === book.id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }

      const { id, title, author, price, coverTone } = book
      return [...currentItems, { id, title, author, price, coverTone, quantity: 1 }]
    })
  }, [])

  const setQuantity = useCallback((id, quantity) => {
    setItems((currentItems) =>
      quantity <= 0
        ? currentItems.filter((item) => item.id !== id)
        : currentItems.map((item) =>
            item.id === id ? { ...item, quantity } : item,
          ),
    )
  }, [])

  const removeItem = useCallback((id) => {
    setItems((currentItems) => currentItems.filter((item) => item.id !== id))
  }, [])

  const clearCart = useCallback(() => setItems([]), [])
  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])

  const value = useMemo(
    () => ({
      items,
      addItem,
      setQuantity,
      removeItem,
      clearCart,
      isOpen,
      openCart,
      closeCart,
      itemCount: items.reduce((total, item) => total + item.quantity, 0),
      subtotal: items.reduce(
        (total, item) => total + item.price * item.quantity,
        0,
      ),
    }),
    [addItem, clearCart, closeCart, isOpen, items, openCart, removeItem, setQuantity],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export default CartProvider
