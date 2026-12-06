import { useState } from 'react'

const COVER_GRADIENTS = {
  blue: 'from-blue-600 to-indigo-700',
  emerald: 'from-emerald-600 to-teal-700',
  amber: 'from-amber-500 to-orange-600',
  indigo: 'from-indigo-600 to-violet-700',
}

export const CoverImage = ({
  image,
  fallbackAlt = '',
  coverTheme = 'blue',
  className = '',
  imgClassName = '',
  lazy = true,
  children,
}) => {
  const [loaded, setLoaded] = useState(false)
  const [errored, setErrored] = useState(false)

  const gradient = COVER_GRADIENTS[coverTheme] || COVER_GRADIENTS.blue
  const hasImage = Boolean(image?.src) && !errored

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${gradient} ${className}`}
    >
      {hasImage && !loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-slate-200/40"
        />
      )}

      {hasImage && (
        <img
          src={image.src}
          srcSet={image.srcSet}
          sizes={image.sizes}
          width={image.width}
          height={image.height}
          alt={image.alt || fallbackAlt}
          loading={lazy ? 'lazy' : undefined}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}

      {children}
    </div>
  )
}

export default CoverImage

