import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Clock, MapPin, Star } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { LazyImage } from '@/components/common/LazyImage'
import { MenuItemCard } from '@/components/restaurant/MenuItemCard'
import { CustomizeModal } from '@/components/restaurant/CustomizeModal'
import { RESTAURANTS } from '@/data/mockData'

export default function RestaurantDetailPage() {
  const { id } = useParams()
  const restaurant = RESTAURANTS.find((r) => r.id === id)
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedItem, setSelectedItem] = useState(null)

  const categories = useMemo(() => {
    if (!restaurant) return []
    const unique = Array.from(new Set(restaurant.menu.map((m) => m.category)))
    return ['All', ...unique]
  }, [restaurant])

  const filteredMenu = useMemo(() => {
    if (!restaurant) return []
    if (activeCategory === 'All') return restaurant.menu
    return restaurant.menu.filter((m) => m.category === activeCategory)
  }, [restaurant, activeCategory])

  if (!restaurant) {
    return (
      <div className="py-16 text-center space-y-4">
        <h2>Restaurant not found</h2>
        <Link to="/restaurants">
          <Button>Back to Restaurants</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <Link
        to="/restaurants"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Restaurants
      </Link>

      <div className="overflow-hidden rounded-3xl border border-border bg-card">
        <LazyImage
          src={restaurant.image}
          alt={restaurant.name}
          className="h-60 sm:h-72 w-full"
        />
        <div className="p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <Badge variant="accent" className="mb-2">
                {restaurant.cuisine}
              </Badge>
              <h1>{restaurant.name}</h1>
            </div>
            <div className="flex items-center gap-1.5 rounded-xl bg-accent px-3 py-1.5 text-accent-foreground">
              <Star className="h-4 w-4 fill-current" />
              <span className="font-bold">{restaurant.rating}</span>
              <span className="caption">({restaurant.reviewCount} reviews)</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-5 text-muted-foreground pt-1">
            <span className="caption flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-primary" />
              {restaurant.deliveryTime}
            </span>
            <span className="caption flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-primary" />
              {restaurant.address}
            </span>
            <span className="caption">
              Min. order ${restaurant.minOrder} • ${restaurant.deliveryFee.toFixed(2)} delivery
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors cursor-pointer ${
              activeCategory === cat
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-secondary-foreground hover:bg-accent'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {filteredMenu.map((item) => (
          <MenuItemCard
            key={item.id}
            item={item}
            onSelect={(dish) => setSelectedItem(dish)}
          />
        ))}
      </div>

      <CustomizeModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  )
}
