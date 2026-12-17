import { useCallback, useEffect, useMemo, useState } from 'react'
import CartContext from '@/context/cart/CartContext.js'
import useInventory from '@/context/inventory/useInventory.js'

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
  const { getStock } = useInventory()
  const [items, setItems] = useState(() => getInitialItems(initialItems))
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const addItem = useCallback((book, quantity = 1) => {
    const existing = items.find((item) => item.id === book.id)
    const currentQuantity = existing?.quantity ?? 0
    const availableStock = getStock(book.id)

    if (!Number.isSafeInteger(quantity) || quantity < 1 || currentQuantity + quantity > availableStock) {
      return { success: false, availableStock }
    }

    if (existing) {
      setItems((currentItems) =>
        currentItems.map((item) =>
          item.id === book.id ? { ...item, quantity: item.quantity + quantity } : item,
        ),
      )
    } else {
      const { id, title, author, price, coverTone, coverId } = book
      setItems((currentItems) => [
        ...currentItems,
        { id, title, author, price, coverTone, coverId, quantity },
      ])
    }

    return { success: true, availableStock: availableStock - currentQuantity - quantity }
  }, [getStock, items])

  const setQuantity = useCallback((id, quantity) => {
    if (!Number.isSafeInteger(quantity)) return false
    if (quantity > getStock(id)) return false

    setItems((currentItems) =>
      quantity <= 0
        ? currentItems.filter((item) => item.id !== id)
        : currentItems.map((item) =>
            item.id === id ? { ...item, quantity } : item,
          ),
    )
    return true
  }, [getStock])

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
      getStock,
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
    [addItem, clearCart, closeCart, getStock, isOpen, items, openCart, removeItem, setQuantity],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export default CartProvider
