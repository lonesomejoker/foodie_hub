import { CheckCircle2, ChefHat, Bike, PackageCheck } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useDispatch, useSelector } from 'react-redux'
import { advanceOrderStatus } from '@/store/orderHistorySlice'

const STEPS = [
  { key: 'confirmed', label: 'Confirmed', icon: CheckCircle2 },
  { key: 'preparing', label: 'Preparing', icon: ChefHat },
  { key: 'on_the_way', label: 'On the Way', icon: Bike },
  { key: 'delivered', label: 'Delivered', icon: PackageCheck },
]

export default function OrderTrackingPage() {
  const dispatch = useDispatch()
  const orders = useSelector((state) => state.orderHistory.orders)
  const activeOrder = orders[0]

  if (!activeOrder) {
    return (
      <div className="py-16 text-center space-y-3">
        <h2>No active orders</h2>
        <p className="text-muted-foreground">
          Place an order to track its live delivery progress here.
        </p>
      </div>
    )
  }

  const currentStepIndex = STEPS.findIndex((s) => s.key === activeOrder.status)

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1>Track Your Order</h1>
          <p className="text-muted-foreground">
            Order #{activeOrder.id} • {activeOrder.restaurantName}
          </p>
        </div>
        <Badge variant="accent" className="px-3 py-1 text-sm">
          ETA: {activeOrder.estimatedDelivery}
        </Badge>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <h3>Delivery Progress</h3>
            {activeOrder.status !== 'delivered' && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => dispatch(advanceOrderStatus(activeOrder.id))}
              >
                Simulate Next Step
              </Button>
            )}
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {STEPS.map((step, index) => {
                const Icon = step.icon
                const isCompleted = index <= currentStepIndex
                return (
                  <div
                    key={step.key}
                    className={`flex items-center gap-3 rounded-xl border p-4 transition-colors ${
                      isCompleted
                        ? 'border-primary bg-accent/60 text-foreground'
                        : 'border-border text-muted-foreground'
                    }`}
                  >
                    <Icon
                      className={`h-6 w-6 shrink-0 ${
                        isCompleted ? 'text-primary' : 'text-muted-foreground'
                      }`}
                    />
                    <div>
                      <h6>{step.label}</h6>
                      <p className="caption">
                        {index < currentStepIndex
                          ? 'Completed'
                          : index === currentStepIndex
                          ? 'In Progress'
                          : 'Pending'}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1">
          <CardHeader>
            <h3>Order Details</h3>
          </CardHeader>
          <CardContent className="space-y-3">
            {activeOrder.items.map((item, idx) => (
              <div key={idx} className="flex justify-between text-sm">
                <span>
                  {item.quantity}× {item.name}
                </span>
                <span className="font-semibold">${item.price.toFixed(2)}</span>
              </div>
            ))}
            <div className="flex justify-between border-t border-border pt-3">
              <h6>Total Paid</h6>
              <h6>${activeOrder.total.toFixed(2)}</h6>
            </div>
            <p className="caption pt-1">Delivering to: {activeOrder.address}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
