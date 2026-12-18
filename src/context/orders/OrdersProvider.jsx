import { useCallback, useEffect, useMemo, useState } from 'react'
import OrdersContext from '@/context/orders/OrdersContext.js'
import useAuth from '@/context/auth/useAuth.js'
import { mockUser } from '@/mocks/account.js'
import demoOrders from '@/mocks/demoOrders.js'

const STORAGE_PREFIX = 'relatos-de-papel-orders'

function getStorageKey(userId) {
  return `${STORAGE_PREFIX}:${userId}`
}

function sortOrdersByDate(orders) {
  return [...orders].sort((first, second) =>
    new Date(second.date).getTime() - new Date(first.date).getTime())
}

function readOrders(userId) {
  if (!userId) return []

  try {
    const orders = JSON.parse(window.localStorage.getItem(getStorageKey(userId)))
    return Array.isArray(orders) ? sortOrdersByDate(orders) : []
  } catch {
    return []
  }
}

function getOrders(userId) {
  const orders = readOrders(userId)
  if (userId !== mockUser.id) return orders

  const storedOrderIds = new Set(orders.map((order) => order.id))
  return sortOrdersByDate([
    ...orders,
    ...demoOrders.filter((order) => !storedOrderIds.has(order.id)),
  ])
}

function OrdersProvider({ children }) {
  const { user } = useAuth()
  const userId = user?.id ?? null
  const [storedOrders, setStoredOrders] = useState(() => ({
    userId,
    orders: getOrders(userId),
  }))
  const orders = storedOrders.userId === userId ? storedOrders.orders : getOrders(userId)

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
      const currentOrders = current.userId === userId ? current.orders : getOrders(userId)
      return { userId, orders: sortOrdersByDate([order, ...currentOrders]) }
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
