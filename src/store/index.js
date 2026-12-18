import { combineReducers, configureStore } from '@reduxjs/toolkit'
import {
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
  persistReducer,
  persistStore,
} from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import cartReducer from './cartSlice'
import userReducer from './userSlice'
import orderHistoryReducer from './orderHistorySlice'

const webStorage = storage.default || storage

const persistConfig = {
  key: 'foodiehub-root',
  storage: webStorage,
  whitelist: ['cart', 'user', 'orderHistory'],
}

const rootReducer = combineReducers({
  cart: cartReducer,
  user: userReducer,
  orderHistory: orderHistoryReducer,
})

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
})

export const persistor = persistStore(store)
