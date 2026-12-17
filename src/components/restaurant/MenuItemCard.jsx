import { Plus } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { LazyImage } from '@/components/common/LazyImage'

export function MenuItemCard({ item, onSelect }) {
  return (
    <Card className="flex h-full flex-col overflow-hidden bg-gray-50 p-2 hover:shadow-md transition-shadow">
      <LazyImage
        src={item.image}
        alt={item.name}
        className="aspect-[4/3] w-full shrink-0 rounded-xl"
      />
      <div className="flex flex-1 flex-col justify-between pt-3 px-2">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h6>{item.name}</h6>
            {item.isVeg && (
              <Badge variant="accent" className="shrink-0">
                Veg
              </Badge>
            )}
          </div>
          <p className="mt-1 text-muted-foreground line-clamp-2 text-sm">
            {item.description}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <h6>${item.price.toFixed(2)}</h6>
          <Button size="sm" onClick={() => onSelect(item)} className="gap-1.5">
            <Plus className="h-4 w-4" />
            Add
          </Button>
        </div>
      </div>
    </Card>
  )
}
