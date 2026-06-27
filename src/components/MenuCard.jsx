import { Link } from 'react-router-dom'
import Img from './Img.jsx'
import Icon from './Icon.jsx'

// Menu category card used on Home and the Menu listing.
export default function MenuCard({ category }) {
  return (
    <Link
      to="/order/standard-buffet-package-menu-b"
      className="group card flex flex-col overflow-hidden hover:-translate-y-1.5 hover:shadow-lift"
    >
      <div className="relative">
        <Img
          src={category.image}
          alt={category.name}
          className="aspect-[16/10] w-full"
          imgClassName="transition-transform duration-[1.1s] ease-out-expo group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1 text-[0.66rem] font-semibold uppercase tracking-widest text-ink backdrop-blur">
          {category.count} menus
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[0.68rem] font-semibold uppercase tracking-widest text-brand-dark">
          {category.tagline}
        </p>
        <h3 className="mt-2 font-serif text-2xl font-semibold text-ink">{category.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{category.description}</p>
        <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4">
          <span className="text-sm font-semibold text-ink">{category.priceFrom}</span>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-brand-dark transition-transform duration-300 group-hover:translate-x-1">
            Order now <Icon name="arrowRight" className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  )
}
