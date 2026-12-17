import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { RestaurantCard } from '@/components/restaurant/RestaurantCard'
import { CUISINES, RESTAURANTS } from '@/data/mockData'

export default function RestaurantsPage() {
  const [search, setSearch] = useState('')
  const [selectedCuisine, setSelectedCuisine] = useState('All')

  const filteredRestaurants = useMemo(() => {
    const query = search.trim().toLowerCase()
    return RESTAURANTS.filter((r) => {
      const matchesCuisine =
        selectedCuisine === 'All' || r.cuisine === selectedCuisine
      const matchesSearch =
        !query ||
        r.name.toLowerCase().includes(query) ||
        r.cuisine.toLowerCase().includes(query)
      return matchesCuisine && matchesSearch
    })
  }, [search, selectedCuisine])

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1>All Restaurants</h1>
        <p className="text-muted-foreground">
          Browse by cuisine or search for your favorite spot
        </p>
      </div>

      {/* Search & Cuisine Filters */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search restaurants or cuisines..."
            className="pl-9"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CUISINES.map((cuisine) => (
            <button
              key={cuisine}
              type="button"
              onClick={() => setSelectedCuisine(cuisine)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors cursor-pointer ${
                selectedCuisine === cuisine
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-accent'
              }`}
            >
              {cuisine}
            </button>
          ))}
        </div>
      </div>

      {/* Results Grid */}
      {filteredRestaurants.length === 0 ? (
        <div className="rounded-2xl border border-border bg-card p-12 text-center">
          <h3>No restaurants found</h3>
          <p className="mt-1 text-muted-foreground">
            Try adjusting your search or selecting a different cuisine.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      )}
    </div>
  )
}
