import { createContext, useContext } from 'react'
import { useSelector } from 'react-redux'

const AppContext = createContext(undefined)

export function AppProvider({ children }) {
  const items = useSelector((state) => state.cart.items)
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <AppContext.Provider value={{ cartCount }}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useAppContext must be used within AppProvider')
  return context
}
