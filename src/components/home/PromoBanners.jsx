import { Link } from 'react-router-dom'
import { ArrowRight, ShoppingBag, Tag } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function PromoBanners() {
  return (
    <section className="grid gap-6 md:grid-cols-2">
      <div className="relative flex items-center justify-between overflow-hidden rounded-3xl border border-green-200/70 bg-gradient-to-br from-[#edf8ec] via-[#e2f3e0] to-[#d5ecd3] p-4 sm:p-8 shadow-sm">
        <div className="relative z-10 max-w-[62%] space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-green-800">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-700/15 text-green-800">
              <Tag className="h-3.5 w-3.5" />
            </span>
            Limited Time Offer
          </div>
          <h3 className="font-sans text-xl font-bold leading-tight text-zinc-900 sm:text-[1.7rem]">
            Flat 30% OFF
            <br />
            On Your First Order!
          </h3>
          <p className="text-sm text-zinc-600">
            Use code <span className="font-bold text-zinc-800">TASTY30</span> at checkout
            and enjoy delicious rewards.
          </p>
          <div className="pt-1">
            <Link to="/restaurants">
              <Button className="gap-2 rounded-full bg-[#2e7d32] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#256628]">
                Order Now
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
        <div className="pointer-events-none absolute -right-6 bottom-0 top-0 my-auto flex items-center sm:right-2">
          <img
            src="/images/promo-salad.webp"
            alt="Healthy salad bowl"
            loading="lazy"
            decoding="async"
            className="h-40 w-40 object-contain drop-shadow-xl sm:h-52 sm:w-52"
          />
        </div>
      </div>

      <div className="relative flex items-center justify-between overflow-hidden rounded-3xl border border-orange-200/70 bg-gradient-to-br from-[#fff7ef] via-[#ffefe1] to-[#ffe4cc] p-4 sm:p-8 shadow-sm">
        <div className="relative z-10 max-w-[62%] space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-700">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-500/15 text-orange-600">
              <ShoppingBag className="h-3.5 w-3.5" />
            </span>
            Weekend Special
          </div>
          <h3 className="font-sans text-xl font-bold leading-tight text-[#d96314] sm:text-[1.7rem]">
            Family Combo
            <br />
            Meals
          </h3>
          <p className="text-sm text-zinc-600">
            Feed your family with our special combo deals.
          </p>
          <div className="pt-1">
            <Link to="/restaurants">
              <Button className="gap-2 rounded-full bg-[#f97316] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#ea580c]">
                Order Now
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
        <div className="pointer-events-none absolute -right-3 bottom-0 top-0 my-auto flex items-center sm:right-1">
          <img
            src="/images/hero-burger.webp"
            alt="Family combo burger meal"
            loading="lazy"
            decoding="async"
            className="h-40 w-40 object-contain drop-shadow-xl sm:h-56 sm:w-56"
          />
        </div>
      </div>
    </section>
  )
}
