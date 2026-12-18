import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Check, History, MapPin, Truck, User } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { useDispatch, useSelector } from 'react-redux'
import { updateUser } from '@/store/userSlice'
import { clearOrderHistory } from '@/store/orderHistorySlice'

const profileSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(7, 'Valid phone number is required'),
  defaultAddress: z.string().min(5, 'Address is required'),
})

export default function ProfilePage() {
  const dispatch = useDispatch()
  const user = useSelector((state) => state.user)
  const orders = useSelector((state) => state.orderHistory.orders)
  const [saved, setSaved] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user.name,
      email: user.email,
      phone: user.phone,
      defaultAddress: user.defaultAddress,
    },
  })

  const onSubmit = (data) => {
    dispatch(updateUser(data))
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1>My Profile</h1>
        <Link to="/orders">
          <Button variant="outline" className="gap-2">
            <Truck className="h-4 w-4" />
            Track Order
          </Button>
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              <h3>Account Information</h3>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-1.5">
                <h6>Full Name</h6>
                <Input {...register('name')} placeholder="Enter your full name" />
                {errors.name && (
                  <p className="caption text-destructive">{errors.name.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <h6>Email Address</h6>
                <Input
                  {...register('email')}
                  type="email"
                  placeholder="Enter your email address"
                />
                {errors.email && (
                  <p className="caption text-destructive">{errors.email.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <h6>Phone Number</h6>
                <Input {...register('phone')} placeholder="Enter your phone number" />
                {errors.phone && (
                  <p className="caption text-destructive">{errors.phone.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <h6>Default Delivery Address</h6>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    {...register('defaultAddress')}
                    className="pl-9"
                    placeholder="Enter your default delivery address"
                  />
                </div>
                {errors.defaultAddress && (
                  <p className="caption text-destructive">
                    {errors.defaultAddress.message}
                  </p>
                )}
              </div>

              <Button type="submit" className="gap-2">
                {saved && <Check className="h-4 w-4" />}
                {saved ? 'Saved!' : 'Save Changes'}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <History className="h-5 w-5 text-primary" />
                <h3>Order History</h3>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={orders.length === 0}
                onClick={() => dispatch(clearOrderHistory())}
              >
                Clear History
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {orders.length === 0 ? (
              <p className="py-8 text-center text-muted-foreground">
                No orders at the moment
              </p>
            ) : (
              orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-xl border border-border p-4 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <h6>{order.restaurantName}</h6>
                    <Badge
                      variant={
                        order.status === 'delivered' ? 'secondary' : 'accent'
                      }
                    >
                      {order.status.replace('_', ' ')}
                    </Badge>
                  </div>
                  <p className="caption">
                    Order #{order.id} • {order.createdAt}
                  </p>
                  <div className="flex justify-between pt-1 text-sm">
                    <span className="text-muted-foreground">
                      {order.items
                        .map((i) => `${i.quantity}× ${i.name}`)
                        .join(', ')}
                    </span>
                    <span className="font-semibold">
                      ${order.total.toFixed(2)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
