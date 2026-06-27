import { useState } from 'react'

// Image with graceful fallback: if the remote (Unsplash) image fails,
// it degrades to a tasteful warm gradient instead of a broken icon.
export default function Img({ src, alt = '', className = '', imgClassName = '', ...rest }) {
  const [failed, setFailed] = useState(false)

  // If the consumer positions the wrapper (e.g. `absolute inset-0` for a full-bleed
  // overlay), respect that; otherwise default to `relative` so the fallback layer and
  // image position against this wrapper. Avoids a position-utility clash with Tailwind.
  const hasPosition = /(^|\s)(absolute|fixed|relative|sticky)(\s|$)/.test(className)

  return (
    <div className={`overflow-hidden bg-linen ${hasPosition ? '' : 'relative'} ${className}`}>
      {failed ? (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-sand via-linen to-brand-soft">
          <span className="font-serif text-3xl italic text-brand-dark/60">INTL</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
          {...rest}
        />
      )}
    </div>
  )
}
