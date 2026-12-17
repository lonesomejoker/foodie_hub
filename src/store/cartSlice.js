import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  isOpen: false,
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action) {
      const { menuItem, quantity, selectedOptions, specialInstructions } = action.payload
      const optionIds = selectedOptions
        .map((o) => o.id)
        .sort()
        .join(',')
      const key = `${menuItem.id}__${optionIds}`
      const optionsTotal = selectedOptions.reduce((sum, o) => sum + o.price, 0)
      const unitPrice = menuItem.price + optionsTotal

      const existing = state.items.find((item) => item.key === key)
      if (existing) {
        return
      }

      state.items = [
        ...state.items,
        {
          key,
          menuItem,
          quantity,
          selectedOptions,
          specialInstructions,
          unitPrice,
        },
      ]
      state.isOpen = true
    },
    updateQuantity(state, action) {
      const { key, quantity } = action.payload
      if (quantity <= 0) {
        state.items = state.items.filter((item) => item.key !== key)
        return
      }
      const target = state.items.find((item) => item.key === key)
      if (target) target.quantity = quantity
    },
    removeItem(state, action) {
      state.items = state.items.filter((item) => item.key !== action.payload)
    },
    clearCart(state) {
      state.items = []
    },
    setCartOpen(state, action) {
      state.isOpen = action.payload
    },
  },
})

export const { addItem, updateQuantity, removeItem, clearCart, setCartOpen } =
  cartSlice.actions
export default cartSlice.reducer
