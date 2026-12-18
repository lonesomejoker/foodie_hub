import { createSlice } from '@reduxjs/toolkit'
import { INITIAL_ORDERS } from '@/data/mockData'

const initialState = {
  orders: INITIAL_ORDERS,
}

const formatOrderDate = (timestamp) =>
  new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(timestamp)

const orderHistorySlice = createSlice({
  name: 'orderHistory',
  initialState,
  reducers: {
    addOrder(state, action) {
      const order = {
        ...action.payload,
        id: action.payload.id || `FH-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: action.payload.createdAt || formatOrderDate(Date.now()),
        status: action.payload.status || 'confirmed',
      }
      state.orders.unshift(order)
    },
    advanceOrderStatus(state, action) {
      const statusFlow = ['confirmed', 'preparing', 'on_the_way', 'delivered']
      const order = state.orders.find((item) => item.id === action.payload)
      if (!order) return

      const currentIndex = statusFlow.indexOf(order.status)
      if (currentIndex !== -1 && currentIndex < statusFlow.length - 1) {
        order.status = statusFlow[currentIndex + 1]
      }
    },
    clearOrderHistory(state) {
      state.orders = []
    },
  },
})

export const { addOrder, advanceOrderStatus, clearOrderHistory } =
  orderHistorySlice.actions
export default orderHistorySlice.reducer
