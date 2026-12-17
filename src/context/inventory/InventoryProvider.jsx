import { useCallback, useEffect, useMemo, useState } from 'react'
import InventoryContext from '@/context/inventory/InventoryContext.js'
import initialInventory from '@/context/inventory/initialInventory.js'

const STORAGE_KEY = 'relatos-de-papel-inventory'

function isInventory(value) {
  return value && typeof value === 'object' && !Array.isArray(value)
    && Object.values(value).every((stock) => Number.isSafeInteger(stock) && stock >= 0)
}

function getInitialInventory(providedInventory) {
  if (providedInventory) return { ...initialInventory, ...providedInventory }

  try {
    const storedInventory = JSON.parse(window.localStorage.getItem(STORAGE_KEY))
    if (isInventory(storedInventory)) return { ...initialInventory, ...storedInventory }
  } catch {
    return initialInventory
  }

  return initialInventory
}

function InventoryProvider({ children, initialStock }) {
  const [inventory, setInventory] = useState(() => getInitialInventory(initialStock))

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(inventory))
  }, [inventory])

  const getStock = useCallback((bookId) => inventory[bookId] ?? 0, [inventory])

  const purchase = useCallback((items) => {
    const requestedItems = new Map()
    items.forEach((item) => {
      const current = requestedItems.get(item.id)
      requestedItems.set(item.id, {
        id: item.id,
        title: item.title,
        quantity: (current?.quantity ?? 0) + item.quantity,
        isValid: (current?.isValid ?? true)
          && Number.isSafeInteger(item.quantity)
          && item.quantity > 0,
      })
    })
    const shortages = [...requestedItems.values()]
      .filter((item) => !item.isValid || (inventory[item.id] ?? 0) < item.quantity)
      .map((item) => ({
        id: item.id,
        title: item.title,
        requested: item.quantity,
        available: inventory[item.id] ?? 0,
      }))

    if (shortages.length > 0) return { success: false, shortages }

    const nextInventory = { ...inventory }
    requestedItems.forEach((item) => {
      nextInventory[item.id] -= item.quantity
    })
    setInventory(nextInventory)

    return { success: true, shortages: [] }
  }, [inventory])

  const value = useMemo(
    () => ({ getStock, purchase }),
    [getStock, purchase],
  )

  return <InventoryContext.Provider value={value}>{children}</InventoryContext.Provider>
}

export default InventoryProvider
