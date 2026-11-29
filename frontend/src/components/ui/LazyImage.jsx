import { useState } from 'react'
import { cn } from '../../utils/cn'
import { optimizeCloudinaryUrl } from '../../utils/cloudinary'

export default function LazyImage({ src, alt, gradient, aspectRatio = '4/3', className = '', maxWidth = 900 }) {
  const [loaded, setLoaded] = useState(false)
  const optimizedSrc = optimizeCloudinaryUrl(src, maxWidth)

  if (!src && gradient) {
    return (
      <div
        className={cn('relative overflow-hidden rounded-card', className)}
        style={{ aspectRatio }}
      >
        <div className={cn('absolute inset-0 bg-gradient-to-br', gradient)} />
        <div className="absolute inset-0 grid-pattern opacity-30" />
      </div>
    )
  }

  return (
    <div className={cn('relative overflow-hidden rounded-card bg-[#F1F4F2]', className)} style={{ aspectRatio }}>
      {!loaded && <div className="absolute inset-0 animate-pulse bg-[#E5EAE7]" />}
      <img
        src={optimizedSrc}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={cn(
          'h-full w-full object-cover transition-opacity duration-500',
          loaded ? 'opacity-100' : 'opacity-0',
        )}
      />
    </div>
  )
}
