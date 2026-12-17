import { Headphones, RefreshCw, ShieldCheck, Truck } from 'lucide-react'

const SERVICE_HIGHLIGHTS = [
  {
    icon: Truck,
    title: 'Free Delivery',
    description: 'On orders over $20',
  },
  {
    icon: RefreshCw,
    title: 'Easy Returns',
    description: '7-day return policy',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Payment',
    description: '100% secure checkout',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: "We're here to help",
  },
]

export function ServiceHighlights() {
  return (
    <section className="grid gap-4 grid-cols-2 lg:grid-cols-4">
      {SERVICE_HIGHLIGHTS.map((item) => {
        const Icon = item.icon
        return (
          <div
            key={item.title}
            className="flex flex-col sm:flex-row items-center gap-3.5 rounded-2xl border border-orange-100/70 bg-[#fff5eb] px-4 py-3.5"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#f97316] shadow-xs">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-zinc-900 text-center sm:text-left">{item.title}</p>
              <p className="text-xs text-zinc-500 text-center sm:text-left">{item.description}</p>
            </div>
          </div>
        )
      })}
    </section>
  )
}

