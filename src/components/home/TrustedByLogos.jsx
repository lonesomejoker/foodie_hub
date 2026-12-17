const LOGOS = [
  {
    name: 'zomato',
    className: 'font-sans text-lg font-extrabold italic tracking-tight text-zinc-500',
    content: 'zomato',
  },
  {
    name: 'SWIGGY',
    className: 'gap-1.5 text-sm font-semibold tracking-wider text-zinc-500',
    content: (
      <>
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
        </svg>
        SWIGGY
      </>
    ),
  },
  {
    name: 'Uber Eats',
    className: 'gap-1 text-base font-medium tracking-tight text-zinc-700',
    content: (
      <>
        Uber <span className="font-semibold text-emerald-600">Eats</span>
      </>
    ),
  },
  {
    name: 'DOORDASH',
    className: 'gap-1.5 text-xs font-bold tracking-widest text-zinc-500',
    content: (
      <>
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M21.5 9.2c-.7-1.4-2.1-2.2-3.7-2.2H3.5l1.8 3.2h11.8c.7 0 1.2.5 1.2 1.1 0 .6-.5 1.1-1.2 1.1H9.5l1.8 3.2h6.5c2.7 0 4.8-2.3 3.7-6.4z" />
        </svg>
        DOORDASH
      </>
    ),
  },
  {
    name: 'Google',
    className: 'text-lg font-medium tracking-tight text-zinc-500',
    content: 'Google',
  },
  {
    name: 'GRUBHUB',
    className: 'text-sm font-extrabold tracking-tight text-zinc-500',
    content: 'GRUBHUB',
  },
]

export function TrustedByLogos() {
  return (
    <section className="rounded-2xl border border-border/60 bg-white/80 px-6 py-8 shadow-xs">
      <div className="flex flex-col items-center gap-5 lg:flex-row lg:justify-between lg:gap-6">
        <span className="text-sm font-bold text-zinc-800">Trusted by Thousands</span>
        <div className="grid w-full grid-cols-2 items-center justify-items-center gap-4 sm:grid-cols-3 md:grid-cols-4 lg:flex lg:w-auto lg:flex-1 lg:flex-wrap lg:justify-around lg:gap-6">
          {LOGOS.map((logo) => (
            <span
              key={logo.name}
              className={`flex min-h-14 w-full items-center justify-center rounded-xl border border-border/60 px-4 py-4 lg:min-h-0 lg:w-auto lg:border-0 lg:p-0 ${logo.className}`}
            >
              {logo.content}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
