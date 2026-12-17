import { useCallback, useEffect, useMemo, useState } from 'react'
import OrdersContext from '@/context/orders/OrdersContext.js'
import useAuth from '@/context/auth/useAuth.js'

const STORAGE_PREFIX = 'relatos-de-papel-orders'

function getStorageKey(userId) {
  return `${STORAGE_PREFIX}:${userId}`
}

function readOrders(userId) {
  if (!userId) return []

  try {
    const orders = JSON.parse(window.localStorage.getItem(getStorageKey(userId)))
    return Array.isArray(orders) ? orders : []
  } catch {
    return []
  }
}

function OrdersProvider({ children }) {
  const { user } = useAuth()
  const userId = user?.id ?? null
  const [storedOrders, setStoredOrders] = useState(() => ({
    userId,
    orders: readOrders(userId),
  }))
  const orders = storedOrders.userId === userId ? storedOrders.orders : readOrders(userId)

  useEffect(() => {
    if (userId && storedOrders.userId === userId) {
      window.localStorage.setItem(getStorageKey(userId), JSON.stringify(storedOrders.orders))
    }
  }, [storedOrders, userId])

  const createOrder = useCallback((items) => {
    if (!userId) throw new Error('An authenticated user is required to create an order')

    const orderItems = items.map((item) => ({
      id: item.id,
      title: item.title,
      author: item.author,
      price: item.price,
      quantity: item.quantity,
      coverId: item.coverId,
      coverTone: item.coverTone,
    }))
    const order = {
      id: `RDP-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
      userId,
      date: new Date().toISOString(),
      status: 'paid',
      items: orderItems,
      itemCount: orderItems.reduce((count, item) => count + item.quantity, 0),
      total: orderItems.reduce((total, item) => total + item.price * item.quantity, 0),
    }

    setStoredOrders((current) => {
      const currentOrders = current.userId === userId ? current.orders : readOrders(userId)
      return { userId, orders: [order, ...currentOrders] }
    })

    return order
  }, [userId])

  const getOrderById = useCallback(
    (orderId) => orders.find((order) => order.id === orderId),
    [orders],
  )

  const value = useMemo(
    () => ({ orders, createOrder, getOrderById }),
    [createOrder, getOrderById, orders],
  )

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>
}

export default OrdersProvider
