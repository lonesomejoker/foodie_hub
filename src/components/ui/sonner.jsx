import { Toaster as SonnerToaster } from 'sonner'

/** Shadcn-styled toast notification provider */
export function Toaster(props) {
  return (
    <SonnerToaster
      position="bottom-right"
      richColors
      toastOptions={{
        classNames: {
          toast: 'rounded-xl border border-border bg-card text-foreground shadow-lg font-sans',
        },
      }}
      {...props}
    />
  )
}
