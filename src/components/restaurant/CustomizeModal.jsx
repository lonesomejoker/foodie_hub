import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { toast } from 'sonner'
import { Dialog } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { LazyImage } from '@/components/common/LazyImage'
import { useDispatch, useSelector } from 'react-redux'
import { addItem } from '@/store/cartSlice'

export function CustomizeModal({ item, onClose }) {
  const dispatch = useDispatch()
  const cartItems = useSelector((state) => state.cart.items)
  const [selected, setSelected] = useState([])
  const [quantity, setQuantity] = useState(1)
  const [instructions, setInstructions] = useState('')

  if (!item) return null

  const toggleOption = (option) => {
    setSelected((prev) =>
      prev.some((o) => o.id === option.id)
        ? prev.filter((o) => o.id !== option.id)
        : [...prev, option]
    )
  }

  const optionsTotal = selected.reduce((sum, o) => sum + o.price, 0)
  const total = (item.price + optionsTotal) * quantity

  const handleAdd = () => {
    const optionIds = selected
      .map((o) => o.id)
      .sort()
      .join(',')
    const key = `${item.id}__${optionIds}`

    if (cartItems.some((cartItem) => cartItem.key === key)) {
      toast.info('Item is already in the cart')
      return
    }

    dispatch(
      addItem({
        menuItem: item,
        quantity,
        selectedOptions: selected,
        specialInstructions: instructions.trim() || undefined,
      })
    )
    setSelected([])
    setQuantity(1)
    setInstructions('')
    onClose()
  }

  return (
    <Dialog open={!!item} onClose={onClose} title={item.name}>
      <div className="space-y-5">
        <LazyImage
          src={item.image}
          alt={item.name}
          className="h-48 w-full rounded-xl"
        />
        <p className="text-muted-foreground">{item.description}</p>

        {item.customizations && item.customizations.length > 0 && (
          <div className="space-y-2.5">
            <h6>Customize your dish</h6>
            <div className="space-y-2">
              {item.customizations.map((opt) => {
                const checked = selected.some((o) => o.id === opt.id)
                return (
                  <label
                    key={opt.id}
                    className={`flex items-center justify-between rounded-xl border p-3 cursor-pointer transition-colors ${
                      checked
                        ? 'border-primary bg-accent/60'
                        : 'border-border hover:bg-secondary/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleOption(opt)}
                        className="h-4 w-4 accent-primary"
                      />
                      <span className="text-sm font-medium">{opt.name}</span>
                    </div>
                    <span className="caption">+${opt.price.toFixed(2)}</span>
                  </label>
                )
              })}
            </div>
          </div>
        )}

        <div className="space-y-1.5">
          <h6>Special instructions (optional)</h6>
          <textarea
            rows={2}
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            placeholder="e.g., No onions, extra sauce on the side..."
            className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-border pt-4">
          <div className="flex items-center gap-3 rounded-xl border border-border px-3 py-1.5">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="p-1 hover:text-primary cursor-pointer"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="text-sm font-bold w-5 text-center">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Increase quantity"
              className="p-1 hover:text-primary cursor-pointer"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <Button size="lg" className="flex-1" onClick={handleAdd}>
            Add to Cart — ${total.toFixed(2)}
          </Button>
        </div>
      </div>
    </Dialog>
  )
}
