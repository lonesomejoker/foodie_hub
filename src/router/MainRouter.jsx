import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ClientLayout } from '@/components/layout/ClientLayout'

// Lazy-loaded pages for optimal bundle splitting
const HomePage = lazy(() => import('@/pages/HomePage'))
const RestaurantsPage = lazy(() => import('@/pages/RestaurantsPage'))
const RestaurantDetailPage = lazy(() => import('@/pages/RestaurantDetailPage'))
const CheckoutPage = lazy(() => import('@/pages/CheckoutPage'))
const OrderTrackingPage = lazy(() => import('@/pages/OrderTrackingPage'))
const ProfilePage = lazy(() => import('@/pages/ProfilePage'))

function PageFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
    </div>
  )
}

export default function MainRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<ClientLayout />}>
            <Route index element={<HomePage />} />
            <Route path="restaurants" element={<RestaurantsPage />} />
            <Route path="restaurants/:id" element={<RestaurantDetailPage />} />
            <Route path="checkout" element={<CheckoutPage />} />
            <Route path="orders" element={<OrderTrackingPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
