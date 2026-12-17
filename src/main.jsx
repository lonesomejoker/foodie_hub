import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { persistor, store } from '@/store'
import { AppProvider } from '@/context/AppContext'
import MainRouter from '@/router/MainRouter'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <AppProvider>
          <MainRouter />
        </AppProvider>
      </PersistGate>
    </Provider>
  </StrictMode>
)
