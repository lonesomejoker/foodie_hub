import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CreditCard, MapPin, ShieldCheck } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useDispatch, useSelector } from 'react-redux'
import { clearCart } from '@/store/cartSlice'
import { addOrder } from '@/store/orderHistorySlice'

const checkoutSchema = z.object({
  address: z.string().min(5, 'Please enter a valid delivery address'),
  phone: z.string().min(7, 'Please enter a valid phone number'),
  paymentMethod: z.enum(['card', 'cash', 'wallet']),
  notes: z.string().optional(),
})

export default function CheckoutPage() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const items = useSelector((state) => state.cart.items)
  const user = useSelector((state) => state.user)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      address: user.defaultAddress,
      phone: user.phone,
      paymentMethod: 'card',
      notes: '',
    },
  })

  const paymentMethod = watch('paymentMethod')
  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0)
  const deliveryFee = items.length > 0 ? 2.99 : 0
  const total = subtotal + deliveryFee

  const onSubmit = (data) => {
    if (items.length === 0) return
    dispatch(
      addOrder({
        restaurantName: items[0].menuItem.restaurantName,
        items: items.map((i) => ({
          name: i.menuItem.name,
          quantity: i.quantity,
          price: i.unitPrice * i.quantity,
        })),
        total,
        estimatedDelivery: '25-35 mins',
        address: data.address,
      })
    )
    dispatch(clearCart())
    navigate('/orders')
  }

  if (items.length === 0) {
    return (
      <div className="py-16 text-center space-y-4">
        <h2>Your cart is empty</h2>
        <p className="text-muted-foreground">
          Add some dishes before proceeding to checkout.
        </p>
        <Button onClick={() => navigate('/restaurants')}>
          Browse Restaurants
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <h1>Checkout</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid gap-8 lg:grid-cols-3"
      >
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                <h3>Delivery Details</h3>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <h6>Delivery Address</h6>
                <Input {...register('address')} placeholder="Street, Apt, City" />
                {errors.address && (
                  <p className="caption text-destructive">{errors.address.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <h6>Contact Phone</h6>
                <Input {...register('phone')} placeholder="+1 (555) 000-0000" />
                {errors.phone && (
                  <p className="caption text-destructive">{errors.phone.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <h6>Delivery Instructions (optional)</h6>
                <Input
                  {...register('notes')}
                  placeholder="Gate code, leave at door, etc."
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-primary" />
                <h3>Payment Method</h3>
              </div>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-3">
              {[
                { value: 'card', label: 'Credit / Debit Card' },
                { value: 'wallet', label: 'Digital Wallet' },
                { value: 'cash', label: 'Cash on Delivery' },
              ].map((option) => (
                <label
                  key={option.value}
                  className={`flex items-center gap-2.5 rounded-xl border p-3.5 cursor-pointer transition-colors ${
                    paymentMethod === option.value
                      ? 'border-primary bg-accent/60'
                      : 'border-border hover:bg-secondary/50'
                  }`}
                >
                  <input
                    type="radio"
                    value={option.value}
                    {...register('paymentMethod')}
                    className="accent-primary"
                  />
                  <span className="text-sm font-semibold">{option.label}</span>
                </label>
              ))}
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="sticky top-24">
            <CardHeader>
              <h3>Order Summary</h3>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2.5 border-b border-border pb-4">
                {items.map((item) => (
                  <div key={item.key} className="flex justify-between text-sm">
                    <span>
                      {item.quantity}× {item.menuItem.name}
                    </span>
                    <span className="font-semibold">
                      ${(item.unitPrice * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Delivery Fee</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-t border-border pt-3">
                  <h6>Total</h6>
                  <h6>${total.toFixed(2)}</h6>
                </div>
              </div>

              <Button type="submit" size="lg" className="w-full gap-2">
                <ShieldCheck className="h-4 w-4" />
                Place Order
              </Button>
            </CardContent>
          </Card>
        </div>
      </form>
    </div>
  )
}
