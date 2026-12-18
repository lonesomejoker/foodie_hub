import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
} from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, Autoplay, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import { Button } from '@/components/ui/button'
import { LazyImage } from '@/components/common/LazyImage'
import { MenuItemCard } from '@/components/restaurant/MenuItemCard'
import { CustomizeModal } from '@/components/restaurant/CustomizeModal'
import { PromoBanners } from '@/components/home/PromoBanners'
import { ServiceHighlights } from '@/components/home/ServiceHighlights'
import { TrustedByLogos } from '@/components/home/TrustedByLogos'
import { POPULAR_DISHES, RESTAURANTS } from '@/data/mockData'
import { HERO_SLIDES } from '../data/mockData'


export default function HomePage() {
  const [selectedDish, setSelectedDish] = useState(null)
  const [activeSlide, setActiveSlide] = useState(0)
  const swiperRef = useRef(null)
  const featuredSwiperRef = useRef(null)
  const featuredRestaurants = [...RESTAURANTS]
    .sort((a, b) => Number(b.featured) - Number(a.featured)) // Sort by featured first
    .slice(0, 6)

  const activeHeroTheme = HERO_SLIDES[activeSlide]?.theme ?? HERO_SLIDES[0].theme

  return (
    <div className="space-y-14">
      <div className="flex min-h-fit xl:min-h-[calc(100vh-6.5rem)] 2xl:min-h-fit flex-col justify-center gap-5">
        <section
          aria-roledescription="carousel"
          aria-label="Featured dishes"
          className={`relative overflow-hidden rounded-3xl border shadow-sm transition-colors duration-300 ${activeHeroTheme.sectionBorder}`}
        >
          <Swiper
            modules={[Navigation, Autoplay, A11y]}
            loop
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper
            }}
            onSlideChange={(swiper) => {
              setActiveSlide(swiper.realIndex)
            }}
            className="w-full"
          >
            {HERO_SLIDES.map((slide, index) => (
              <SwiperSlide
                key={slide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${HERO_SLIDES.length}`}
                className="flex! h-auto!"
              >
                <div className={`grid w-full items-center gap-8 p-7 sm:p-10 lg:grid-cols-2 lg:px-14 lg:py-11 ${slide.theme.gradient}`}>
                  <div className="space-y-4">
                    <p className={`text-xs font-bold uppercase tracking-wider ${slide.theme.eyebrow}`}>
                      {slide.eyebrow}
                    </p>
                    <h1 className="font-sans text-3xl font-extrabold leading-[1.12] tracking-tight text-zinc-900 sm:text-4xl lg:text-[2.85rem]">
                      {slide.titleLine1}
                      <br />
                      <span className={slide.theme.accentText}>{slide.titleLine2}</span>
                    </h1>
                    <p className="max-w-md text-sm leading-relaxed text-zinc-600 sm:text-base">
                      {slide.description}
                    </p>
                    <div className="flex  items-center gap-2 sm:gap-3 pt-1">
                      <Link to="/restaurants">
                        <Button className={`h-11 gap-2.5 rounded-xl px-4 sm:px-5 text-sm font-semibold text-white shadow-sm ${slide.theme.button}`}>
                          Order Now
                          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white/60">
                            <ArrowRight className="h-3 w-3" />
                          </span>
                        </Button>
                      </Link>
                      <Link to="/restaurants">
                        <Button
                          variant="outline"
                          className="h-11 gap-2.5 rounded-xl border-zinc-200/80 bg-white px-4 sm:px-5 text-sm font-semibold text-zinc-900 shadow-sm hover:bg-zinc-50"
                        >
                          Explore Menu
                          <span className={`flex h-5 w-5 items-center justify-center rounded-full text-white ${slide.theme.playBadge}`}>
                            <Play className="ml-0.5 h-2.5 w-2.5 fill-current" />
                          </span>
                        </Button>
                      </Link>
                    </div>
                  </div>

                  <div className="relative flex items-center justify-center pb-6 lg:pb-0">
                    <img
                      src={slide.image}
                      alt={slide.imageAlt}
                      width={420}
                      height={330}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      fetchPriority={index === 0 ? 'high' : 'low'}
                      decoding={index === 0 ? 'sync' : 'async'}
                      className="h-56 w-full max-w-[420px] object-contain lg:object-cover drop-shadow-2xl sm:h-64 lg:h-[330px]"
                    />
                    <div className="absolute bottom-1 left-2 rounded-2xl border border-white/80 bg-white/95 p-3 shadow-lg backdrop-blur-sm sm:bottom-3 sm:left-4 sm:p-3.5">
                      <p className="text-sm font-bold text-zinc-900">
                        {slide.cardTitle}
                      </p>
                      <p className="mt-0.5 text-xs text-zinc-500">
                        {slide.cardSubtitle}
                      </p>
                      <p className={`mt-1 text-sm font-bold ${slide.theme.price}`}>
                        {slide.cardPrice}
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Bottom-right slider controls */}
          <div className="absolute bottom-3 right-4 z-10 flex items-center gap-2.5 sm:bottom-4 sm:right-6">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous slide"
              className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-zinc-700 shadow-md transition-colors hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 ${activeHeroTheme.ring}`}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-1.5" role="group" aria-label="Slide pagination">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = activeSlide === idx
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => swiperRef.current?.slideToLoop(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`h-2 cursor-pointer rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 ${activeHeroTheme.ring} ${
                      isActive
                        ? `w-4 ${activeHeroTheme.dot}`
                        : 'w-2 bg-white/90 hover:bg-white'
                    }`}
                  />
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next slide"
              className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-zinc-700 shadow-md transition-colors hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 ${activeHeroTheme.ring}`}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </section>

        <ServiceHighlights />
      </div>

      <section
        aria-roledescription="carousel"
        aria-label="Featured restaurants"
        className="space-y-6"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2>Featured Restaurants</h2>
            <p className="text-muted-foreground">
              Hand-picked local favorites with the fastest delivery
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/restaurants"
              className="caption text-emerald-700 hover:underline"
            >
              View All
            </Link>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => featuredSwiperRef.current?.slidePrev()}
                aria-label="Previous featured restaurants"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => featuredSwiperRef.current?.slideNext()}
                aria-label="Next featured restaurants"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <Swiper
          modules={[Navigation, A11y]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          onSwiper={(swiper) => {
            featuredSwiperRef.current = swiper
          }}
          className="w-full"
        >
          {featuredRestaurants.map((restaurant, index) => (
            <SwiperSlide
              key={restaurant.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${featuredRestaurants.length}`}
            >
              <Link
                to={`/restaurants/${restaurant.id}`}
                className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
              >
                <article>
                  <div className="relative h-52 w-full overflow-hidden rounded-lg">
                    <LazyImage
                      src={restaurant.image}
                      alt={restaurant.name}
                      className="h-full w-full"
                      imgClassName="transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                    <span className="caption absolute top-3 left-3 rounded bg-black/75 px-2.5 py-0.5 uppercase tracking-wider text-white">
                      {restaurant.cuisine}
                    </span>
                    {restaurant.discount && (
                      <span className="caption absolute top-3 right-3 rounded bg-[#e53935] px-2 py-0.5 text-white">
                        {restaurant.discount}
                      </span>
                    )}
                    <div className="absolute inset-x-3 bottom-3">
                      <h6 className="truncate text-white">{restaurant.name}</h6>
                      <p className="caption truncate text-white/85">
                        {restaurant.address}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="caption rounded border border-emerald-600/50 px-2.5 py-0.5 text-emerald-700">
                      Now Open
                    </span>
                    <div className="flex items-center gap-2.5">
                      <div className="text-right">
                        <p className="caption italic text-foreground">Superb</p>
                        <p className="caption">
                          {restaurant.reviewCount} Reviews
                        </p>
                      </div>
                      <div className="flex h-8 min-w-8 items-center justify-center rounded bg-zinc-100 px-1.5">
                        <span className="caption text-foreground">
                          {restaurant.rating.toFixed(1)}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <PromoBanners />

      <section className="space-y-6">
        <div className="space-y-1">
            <h2>Popular Dishes Near You</h2>
          <p className="text-muted-foreground">
            Most-loved dishes ready to order from top local restaurants
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {POPULAR_DISHES.map((dish) => (
            <MenuItemCard
              key={dish.id}
              item={dish}
              onSelect={(item) => setSelectedDish(item)}
            />
          ))}
        </div>
      </section>
      <TrustedByLogos />
      <CustomizeModal
        item={selectedDish}
        onClose={() => setSelectedDish(null)}
      />
    </div>
  )
}
