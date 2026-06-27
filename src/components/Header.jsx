import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo.jsx'
import Icon from './Icon.jsx'
import { nav, contact } from '../data/content.js'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // When not scrolled the bar floats over a dark hero → use light text + a top scrim.
  const light = !scrolled

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out-expo ${
        scrolled
          ? 'border-b border-ink/10 bg-cream/85 py-3 backdrop-blur-xl'
          : 'border-b border-transparent bg-gradient-to-b from-ink/55 via-ink/20 to-transparent py-5'
      }`}
    >
      <div className="container flex items-center justify-between gap-4">
        <Logo light={light} />

        <nav className="hidden items-center gap-9 lg:flex">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `link-underline text-sm font-medium tracking-wide transition-colors ${
                  isActive
                    ? light
                      ? 'text-brand-light'
                      : 'text-brand-dark'
                    : light
                      ? 'text-cream/85 hover:text-cream'
                      : 'text-ink/75 hover:text-ink'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={contact.phoneHref}
            className={`flex items-center gap-2 text-sm font-medium transition-colors ${
              light ? 'text-cream/85 hover:text-cream' : 'text-ink/75 hover:text-ink'
            }`}
          >
            <Icon name="phone" className={`h-4 w-4 ${light ? 'text-brand-light' : 'text-brand-dark'}`} />
            {contact.phone}
          </a>
          <NavLink
            to="/contact"
            className={`${light ? 'btn-ghost-light' : 'btn-dark'} px-6 py-3 text-[0.72rem]`}
          >
            Get a Quote
          </NavLink>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={`grid h-11 w-11 place-items-center rounded-full border transition-colors lg:hidden ${
            light && !open ? 'border-cream/30 text-cream' : 'border-ink/15 text-ink'
          }`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <Icon name={open ? 'close' : 'menu'} className="h-5 w-5" />
        </button>
      </div>

      {/* Mobile panel */}
      <div
        className={`fixed inset-x-0 top-0 z-40 origin-top bg-cream px-6 pb-10 pt-24 shadow-lift transition-all duration-500 ease-out-expo lg:hidden ${
          open ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-4 opacity-0'
        }`}
      >
        <nav className="flex flex-col divide-y divide-ink/10">
          {nav.map((item, i) => (
            <NavLink
              key={item.to}
              to={item.to}
              style={{ transitionDelay: open ? `${i * 45 + 80}ms` : '0ms' }}
              className={({ isActive }) =>
                `flex items-center justify-between py-4 font-serif text-2xl transition-colors ${
                  isActive ? 'text-brand-dark' : 'text-ink'
                }`
              }
            >
              {item.label}
              <Icon name="arrowUpRight" className="h-5 w-5 text-brand-dark/60" />
            </NavLink>
          ))}
        </nav>
        <div className="mt-8 flex flex-col gap-3">
          <a href={contact.phoneHref} className="btn-outline w-full">
            <Icon name="phone" className="h-4 w-4" /> {contact.phone}
          </a>
          <NavLink to="/contact" className="btn-primary w-full">
            Get a Quote
          </NavLink>
        </div>
      </div>
    </header>
  )
}
