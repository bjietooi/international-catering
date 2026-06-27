import { useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import { Section, SectionHeading } from '../components/Section.jsx'
import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import Icon from '../components/Icon.jsx'
import ArticleCard from '../components/ArticleCard.jsx'
import CTASection from '../components/CTASection.jsx'
import { images, articles, articleCategories } from '../data/content.js'

export default function Articles() {
  const featured = articles.find((a) => a.featured) || articles[0]
  const rest = articles.filter((a) => a !== featured)

  const [selectedCategory, setSelectedCategory] = useState('All')
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const filtered =
    selectedCategory === 'All'
      ? rest
      : rest.filter((a) => a.category === selectedCategory)

  function handleSubscribe(e) {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <>
      <PageHero
        eyebrow="The Journal"
        title="Stories from our kitchen"
        intro="Hard-won advice on menus, dietary planning, food safety and Halal — gathered over twenty-five years of catering Singapore's celebrations."
        image={images.ingredients}
        crumb="Journal"
      />

      {/* ============== FEATURED ARTICLE ============== */}
      <Section tone="cream">
        <div className="flex flex-col items-end justify-between gap-6 sm:flex-row">
          <SectionHeading
            eyebrow="Editor's pick"
            title="This month's read"
            intro="The story our team thinks every host should bookmark before their next event."
          />
        </div>
        <Reveal className="mt-12">
          <ArticleCard article={featured} featured />
        </Reveal>
      </Section>

      {/* ============== FILTER + GRID ============== */}
      <Section tone="white">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="All articles"
            title="Browse the journal"
            intro="Filter by topic to find tips on planning, dietary needs, Halal certification and more."
          />
        </div>

        {/* Category pills */}
        <Reveal className="mt-10 flex flex-wrap gap-3">
          {articleCategories.map((cat) => {
            const active = selectedCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={active}
                className={`rounded-full px-5 py-2.5 text-[0.78rem] font-medium uppercase tracking-[0.14em] transition-all duration-300 ease-out-expo ${
                  active
                    ? 'bg-ink text-cream shadow-soft'
                    : 'border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-cream'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </Reveal>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((a, i) => (
              <Reveal key={a.slug} delay={(i % 3) * 90}>
                <ArticleCard article={a} />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="mt-16 flex flex-col items-center gap-4 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-brand/15 text-brand-dark">
              <Icon name="utensils" className="h-6 w-6" />
            </span>
            <p className="font-serif text-2xl italic text-ink">
              No stories in this topic just yet.
            </p>
            <p className="max-w-sm text-muted">
              We're always cooking up something new — try another category or check back soon.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="mt-1 text-xs font-semibold uppercase tracking-widest text-brand-dark link-underline"
            >
              View all articles
            </button>
          </Reveal>
        )}
      </Section>

      {/* ============== NEWSLETTER ============== */}
      <section className="relative overflow-hidden bg-ink py-24 text-cream sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-grain opacity-[0.05]" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-brand-line" />

        <div className="container relative">
          <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-brand/15 text-brand-light">
              <Icon name="mail" className="h-6 w-6" />
            </span>
            <span className="mt-6 eyebrow eyebrow-center text-brand-light">
              Stay in the loop
            </span>
            <h2 className="mt-5 font-serif text-4xl font-semibold leading-[1.05] sm:text-5xl">
              Catering know-how, in your inbox
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-cream/70">
              A thoughtful note now and then — seasonal menus, planning tips and the
              occasional behind-the-scenes story. No spam, ever.
            </p>

            {subscribed ? (
              <div className="mt-9 flex items-center gap-3 rounded-full border border-brand/40 bg-brand/10 px-7 py-4 text-cream">
                <Icon name="check" className="h-5 w-5 text-brand-light" />
                <span className="font-medium">
                  Thank you — you're on the list. Watch your inbox.
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-9 flex w-full max-w-md flex-col gap-3 sm:flex-row"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <div className="relative flex-1">
                  <span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-cream/40">
                    <Icon name="mail" className="h-5 w-5" />
                  </span>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-full border border-cream/20 bg-cream/[0.06] py-3.5 pl-12 pr-5 text-cream placeholder:text-cream/40 transition-colors duration-300 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
                  />
                </div>
                <Button type="submit" variant="primary" arrow>
                  Subscribe
                </Button>
              </form>
            )}

            <p className="mt-5 text-xs uppercase tracking-widest text-cream/40">
              Halal · Food Safety · Planning · Weddings
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============== CTA ============== */}
      <CTASection />
    </>
  )
}
