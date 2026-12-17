import { IoFastFood } from 'react-icons/io5'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-border bg-card mt-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <IoFastFood className="h-5 w-5 text-primary" />
          <span className="font-display text-base font-bold">FoodieHub</span>
        </div>
        <p className="caption">
          © {CURRENT_YEAR} FoodieHub. Freshly prepared & delivered fast.
        </p>
      </div>
    </footer>
  )
}
