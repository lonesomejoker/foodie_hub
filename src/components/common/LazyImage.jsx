import { useState } from 'react'
import { cn } from '@/lib/utils'

/** Lazy-loaded image with smooth fade-in and placeholder */
export function LazyImage({ src, alt, className, imgClassName }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className={cn('relative overflow-hidden bg-muted', className)}>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-secondary" aria-hidden="true" />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={cn(
          'h-full w-full object-cover transition-opacity duration-300',
          loaded ? 'opacity-100' : 'opacity-0',
          imgClassName
        )}
      />
    </div>
  )
}
