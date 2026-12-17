import { createContext, useContext, useState } from 'react'
import { DEFAULT_USER, INITIAL_ORDERS } from '@/data/mockData'

const AppContext = createContext(undefined)

const STATUS_FLOW = ['confirmed', 'preparing', 'on_the_way', 'delivered']

export function AppProvider({ children }) {
  const [user, setUser] = useState(DEFAULT_USER)
  const [orders, setOrders] = useState(INITIAL_ORDERS)

  const updateUser = (updates) => {
    setUser((prev) => ({ ...prev, ...updates }))
  }

  const placeOrder = (orderInput) => {
    const newOrder = {
      ...orderInput,
      id: `FH-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: 'Just now',
      status: 'confirmed',
    }
    setOrders((prev) => [newOrder, ...prev])
    return newOrder
  }

  const advanceOrderStatus = (orderId) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== orderId) return order
        const idx = STATUS_FLOW.indexOf(order.status)
        if (idx === -1 || idx === STATUS_FLOW.length - 1) return order
        return { ...order, status: STATUS_FLOW[idx + 1] }
      })
    )
  }

  return (
    <AppContext.Provider
      value={{ user, updateUser, orders, placeOrder, advanceOrderStatus }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useAppContext must be used within AppProvider')
  return ctx
}
