import Reveal from './Reveal.jsx'

// Section shell with consistent vertical rhythm and a centered container.
// `tone` sets the background; `id` enables anchor links.
const tones = {
  cream: 'bg-cream',
  white: 'bg-white',
  linen: 'bg-linen',
  ink: 'bg-ink text-cream',
  charcoal: 'bg-charcoal text-cream',
}

export function Section({ children, tone = 'cream', id, className = '', container = true }) {
  return (
    <section id={id} className={`relative py-20 sm:py-24 lg:py-28 ${tones[tone] || tones.cream} ${className}`}>
      {container ? <div className="container">{children}</div> : children}
    </section>
  )
}

// Eyebrow + heading + optional intro, with consistent styling.
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  light = false,
  className = '',
  titleClassName = '',
}) {
  const centered = align === 'center'
  return (
    <Reveal
      className={`flex flex-col gap-5 ${centered ? 'items-center text-center' : 'items-start'} ${
        centered ? 'mx-auto max-w-2xl' : 'max-w-2xl'
      } ${className}`}
    >
      {eyebrow && (
        <span className={`eyebrow ${centered ? 'eyebrow-center' : ''} ${light ? 'text-brand-light' : ''}`}>
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-serif text-4xl font-semibold leading-[1.04] tracking-tight sm:text-5xl lg:text-[3.4rem] ${
          light ? 'text-cream' : 'text-ink'
        } ${titleClassName}`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`text-lg leading-relaxed ${light ? 'text-cream/70' : 'text-muted'}`}>{intro}</p>
      )}
    </Reveal>
  )
}
