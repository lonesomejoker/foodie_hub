import { Link } from 'react-router-dom'
import { Clock, Star } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { LazyImage } from '@/components/common/LazyImage'

export function RestaurantCard({ restaurant }) {
  return (
    <Link to={`/restaurants/${restaurant.id}`} className="group block">
      <Card className="overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
        <div className="relative h-48 w-full overflow-hidden">
          <LazyImage
            src={restaurant.image}
            alt={restaurant.name}
            className="h-full w-full transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3">
            <Badge variant="secondary" className="bg-card/90 backdrop-blur-xs">
              {restaurant.cuisine}
            </Badge>
          </div>
          {restaurant.featured && (
            <div className="absolute top-3 right-3">
              <Badge variant="default">Featured</Badge>
            </div>
          )}
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between gap-2">
            <h6 className="truncate">{restaurant.name}</h6>
            <div className="flex items-center gap-1 rounded-md bg-accent px-2 py-0.5 text-accent-foreground shrink-0">
              <Star className="h-3.5 w-3.5 fill-current" />
              <span className="text-xs font-bold">{restaurant.rating}</span>
            </div>
          </div>

          <div className="mt-2 flex items-center gap-4 text-muted-foreground">
            <span className="caption flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {restaurant.deliveryTime}
            </span>
            <span className="caption">
              ${restaurant.deliveryFee.toFixed(2)} delivery
            </span>
          </div>
        </div>
      </Card>
    </Link>
  )
}
