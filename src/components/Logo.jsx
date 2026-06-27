import { Link } from 'react-router-dom'

// Real brand logo. `light` swaps to the white version for dark backgrounds.
export default function Logo({ light = false, className = '' }) {
  return (
    <Link
      to="/"
      className={`group inline-flex items-center ${className}`}
      aria-label="International Catering — home"
    >
      <img
        src={light ? '/assets/brand/logo-white.png' : '/assets/brand/logo.png'}
        alt="International Catering"
        width="280"
        height="53"
        className="h-9 w-auto transition-transform duration-300 ease-out-expo group-hover:scale-[1.02] sm:h-10"
      />
    </Link>
  )
}
