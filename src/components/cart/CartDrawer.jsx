import { useNavigate } from 'react-router-dom'
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { Drawer } from '@/components/ui/drawer'
import { Button } from '@/components/ui/button'
import { LazyImage } from '@/components/common/LazyImage'
import { useDispatch, useSelector } from 'react-redux'
import { removeItem, setCartOpen, updateQuantity } from '@/store/cartSlice'

export function CartDrawer() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { items, isOpen } = useSelector((state) => state.cart)

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  )
  const deliveryFee = items.length > 0 ? 2.99 : 0
  const total = subtotal + deliveryFee

  const handleCheckout = () => {
    dispatch(setCartOpen(false))
    navigate('/checkout')
  }

  return (
    <Drawer
      open={isOpen}
      onClose={() => dispatch(setCartOpen(false))}
      title="Your Cart"
    >
      {items.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center text-center py-12">
          <div className="mb-4 rounded-full bg-accent p-4 text-primary">
            <ShoppingBag className="h-8 w-8" />
          </div>
          <h3>Your cart is empty</h3>
          <p className="mt-1 text-muted-foreground max-w-xs">
            Explore our top restaurants and add delicious dishes to get started.
          </p>
          <Button
            className="mt-6"
            onClick={() => {
              dispatch(setCartOpen(false))
              navigate('/restaurants')
            }}
          >
            Browse Restaurants
          </Button>
        </div>
      ) : (
        <div className="flex h-full flex-col justify-between gap-6">
          {/* Cart Items */}
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.key}
                className="flex gap-3 rounded-xl border border-border p-3"
              >
                <LazyImage
                  src={item.menuItem.image}
                  alt={item.menuItem.name}
                  className="h-16 w-16 shrink-0 rounded-lg"
                />
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h6>{item.menuItem.name}</h6>
                      <p className="caption">{item.menuItem.restaurantName}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => dispatch(removeItem(item.key))}
                      aria-label={`Remove ${item.menuItem.name}`}
                      className="text-muted-foreground hover:text-destructive cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {item.selectedOptions.length > 0 && (
                    <p className="caption mt-1">
                      + {item.selectedOptions.map((o) => o.name).join(', ')}
                    </p>
                  )}

                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center gap-2 rounded-lg border border-border px-1.5 py-0.5">
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(
                            updateQuantity({
                              key: item.key,
                              quantity: item.quantity - 1,
                            })
                          )
                        }
                        aria-label="Decrease quantity"
                        className="p-1 hover:text-primary cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="text-xs font-semibold w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(
                            updateQuantity({
                              key: item.key,
                              quantity: item.quantity + 1,
                            })
                          )
                        }
                        aria-label="Increase quantity"
                        className="p-1 hover:text-primary cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <h6>${(item.unitPrice * item.quantity).toFixed(2)}</h6>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary & Checkout */}
          <div className="border-t border-border pt-4 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-semibold">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Delivery Fee</span>
              <span className="font-semibold">${deliveryFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between border-t border-border pt-3">
              <h6>Total</h6>
              <h6>${total.toFixed(2)}</h6>
            </div>
            <Button size="lg" className="w-full" onClick={handleCheckout}>
              Proceed to Checkout
            </Button>
          </div>
        </div>
      )}
    </Drawer>
  )
}
