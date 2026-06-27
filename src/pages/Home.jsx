import { Link } from 'react-router-dom'
import { Section, SectionHeading } from '../components/Section.jsx'
import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import Icon from '../components/Icon.jsx'
import Img from '../components/Img.jsx'
import StatCounter from '../components/StatCounter.jsx'
import HeroSlideshow from '../components/HeroSlideshow.jsx'
import MenuCard from '../components/MenuCard.jsx'
import ArticleCard from '../components/ArticleCard.jsx'
import CTASection from '../components/CTASection.jsx'
import {
  company,
  images,
  heroSlides,
  stats,
  certifications,
  promises,
  services,
  menuCategories,
  process,
  testimonials,
  clients,
  certBadges,
  articles,
} from '../data/content.js'

export default function Home() {
  return (
    <>
      {/* ============== HERO ============== */}
      <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink text-cream">
        <HeroSlideshow images={heroSlides} />
        <div className="absolute inset-0 bg-hero-fade" />
        <div className="absolute inset-0 bg-grain opacity-[0.06] mix-blend-overlay" />

        <div className="container relative pb-16 pt-32 sm:pb-20">
          <div className="max-w-5xl">
            <span className="eyebrow animate-fade-in text-brand-light">
              {company.tagline} · Since {company.established}
            </span>
            <h1 className="mt-6 animate-fade-up font-serif text-6xl font-semibold leading-[0.96] tracking-tight text-shadow-soft sm:text-7xl lg:text-8xl xl:text-[7.2rem] 2xl:text-[8.2rem]">
              Made for Every
              <span className="block italic text-brand-light">Occasion</span>
            </h1>
            <p
              className="mt-7 max-w-xl animate-fade-up text-lg leading-relaxed text-cream/80"
              style={{ animationDelay: '120ms' }}
            >
              Halal-certified buffet & event catering in Singapore, crafted with 25 years of heart.
              From ballroom weddings to corporate seminars — great food, thoughtfully served.
            </p>
            <div
              className="mt-9 flex animate-fade-up flex-col gap-3 sm:flex-row"
              style={{ animationDelay: '220ms' }}
            >
              <Button to="/menu" variant="primary" arrow>
                Explore Our Menus
              </Button>
              <Button to="/contact" variant="ghostLight">
                Contact Us Today
              </Button>
            </div>
          </div>

          {/* Floating credential chips */}
          <div
            className="mt-14 flex animate-fade-up flex-wrap items-center gap-x-8 gap-y-4 border-t border-cream/15 pt-7"
            style={{ animationDelay: '320ms' }}
          >
            {certifications.slice(0, 3).map((c) => (
              <div key={c.name} className="flex items-center gap-2.5">
                <Icon name="check" className="h-4 w-4 text-brand-light" />
                <span className="text-sm font-medium text-cream/80">{c.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll cue */}
        <div className="absolute bottom-7 right-6 hidden items-center gap-3 text-xs uppercase tracking-widest text-cream/55 lg:flex">
          <span className="rotate-90 origin-right">Scroll</span>
          <span className="h-12 w-px animate-pulse bg-gradient-to-b from-brand-light to-transparent" />
        </div>
      </section>

      {/* ============== CERTIFICATIONS BAND ============== */}
      <section className="border-b border-ink/10 bg-cream py-14 sm:py-16">
        <div className="container">
          <Reveal className="flex flex-col items-center gap-9 text-center">
            <div className="flex flex-col items-center gap-2.5">
              <span className="eyebrow eyebrow-center">Certified & Accredited</span>
              <p className="max-w-md text-sm text-muted">
                Every dish is prepared in a fully Halal, internationally certified kitchen.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-9">
              {certBadges.map((b) => (
                <img
                  key={b.name}
                  src={b.src}
                  alt={b.name}
                  title={b.name}
                  className="h-24 w-auto object-contain sm:h-28 lg:h-32"
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============== INTRO / ABOUT TEASER ============== */}
      <Section tone="cream">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="relative overflow-hidden rounded-[1.5rem] shadow-lift">
              <Img
                src={images.chef}
                alt="A member of our service team welcoming guests"
                className="aspect-[4/5] w-full"
                imgClassName="object-cover object-[34%_25%]"
              />
            </div>
            <div className="absolute -bottom-8 -right-4 w-60 rounded-2xl bg-ink p-6 text-cream shadow-lift sm:-right-8">
              <p className="font-serif text-5xl font-semibold text-brand-light">
                <StatCounter value={25} suffix="+" />
              </p>
              <p className="mt-1 text-sm text-cream/70">Years crafting memorable events across Singapore</p>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="Welcome to International Catering"
              title="Two decades of honest food & warm hospitality"
              intro="Founded in 2000 by Ms. Jessie Tan, we’ve grown from a small kitchen into one of Singapore’s trusted Halal caterers — serving ministries, hospitals, schools, weddings and families alike."
            />
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {promises.map((p, i) => (
                <Reveal
                  key={p.title}
                  delay={i * 80}
                  className="flex gap-4 rounded-xl border border-ink/10 bg-white/60 p-5"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand/15 text-brand-dark">
                    <Icon name={p.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-ink">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="mt-8">
              <Button to="/about" variant="outline" arrow>
                Our Story
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* ============== SERVICES ============== */}
      <Section tone="linen">
        <div className="flex flex-col items-end justify-between gap-6 sm:flex-row">
          <SectionHeading
            eyebrow="What we cater"
            title="Occasions we love to serve"
            intro="Whatever you’re celebrating, we have a format and a menu to match — beautifully delivered and impeccably served."
          />
          <Reveal className="hidden sm:block">
            <Button to="/menu" variant="outline" arrow>
              See all menus
            </Button>
          </Reveal>
        </div>

        <div className="mt-14 grid auto-rows-[260px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[230px]">
          {services.map((s, i) => {
            const span =
              ['lg:col-span-2 lg:row-span-2', 'lg:col-span-2', '', '', 'lg:col-span-2', 'lg:col-span-2'][i] || ''
            return (
              <Reveal key={s.slug} delay={(i % 3) * 80} className={span}>
                <Link
                  to="/menu"
                  className="group relative block h-full w-full overflow-hidden rounded-2xl shadow-soft"
                >
                  <Img
                    src={s.image}
                    alt={s.title}
                    className="absolute inset-0 h-full w-full"
                    imgClassName="object-cover transition-transform duration-[1.3s] ease-out-expo group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                  <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-cream/15 text-cream backdrop-blur transition-colors duration-300 group-hover:bg-brand">
                    <Icon name="arrowUpRight" className="h-4 w-4" />
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="text-[0.66rem] font-semibold uppercase tracking-widest text-brand-light">
                      {s.short}
                    </p>
                    <h3 className={`mt-1.5 font-serif font-semibold text-cream ${i === 0 ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'}`}>
                      {s.title}
                    </h3>
                    <p className="mt-2 max-h-0 max-w-md overflow-hidden text-sm leading-relaxed text-cream/0 transition-all duration-500 ease-out-expo group-hover:max-h-24 group-hover:text-cream/85">
                      {s.text}
                    </p>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </Section>

      {/* ============== MENUS PREVIEW ============== */}
      <Section tone="cream" id="menus">
        <SectionHeading
          align="center"
          eyebrow="Our menus"
          title="Curated spreads for every taste & budget"
          intro="From our signature Deluxe Buffet to elegant canapés — every menu can be customised to your occasion."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {menuCategories.slice(0, 6).map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 90}>
              <MenuCard category={c} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 flex justify-center">
          <Button to="/menu" variant="dark" arrow>
            Explore all menus
          </Button>
        </Reveal>
      </Section>

      {/* ============== STATS BAND ============== */}
      <section className="relative overflow-hidden bg-charcoal py-20 text-cream sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-grain opacity-[0.05]" />
        <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-brand-line" />
        <div className="container relative">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal
                key={s.label}
                delay={i * 90}
                className="text-center sm:border-r sm:border-cream/10 sm:last:border-r-0"
              >
                <p className="font-serif text-6xl font-semibold text-brand-light lg:text-7xl">
                  <StatCounter value={s.value} suffix={s.suffix} compact={s.compact} />
                </p>
                <p className="mt-2 text-sm uppercase tracking-widest text-cream/60">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============== PROCESS ============== */}
      <Section tone="cream">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="How it works"
              title="From first call to last bite — handled"
              intro="We’ve refined our process over thousands of events so yours runs effortlessly."
            />
            <Reveal className="mt-8">
              <Button to="/contact" variant="primary" arrow>
                Start planning
              </Button>
            </Reveal>
          </div>
          <div className="flex flex-col">
            {process.map((step, i) => (
              <Reveal
                key={step.step}
                delay={i * 80}
                className="group flex gap-6 border-t border-ink/10 py-7 first:border-t-0 first:pt-0"
              >
                <span className="font-serif text-4xl font-semibold text-brand/40 transition-colors group-hover:text-brand">
                  {step.step}
                </span>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-ink">{step.title}</h3>
                  <p className="mt-2 max-w-md text-muted">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* ============== TESTIMONIALS ============== */}
      <Section tone="ink">
        <div className="pointer-events-none absolute right-8 top-12 hidden lg:block">
          <Icon name="quote" className="h-32 w-32 text-brand/15" strokeWidth={1} />
        </div>
        <SectionHeading
          light
          eyebrow="Kind words"
          title="Loved by hosts across Singapore"
          intro="Ten thousand events and counting — here’s what a few of our clients had to say."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 100}
              className="flex flex-col rounded-2xl border border-cream/10 bg-cream/[0.04] p-8 backdrop-blur"
            >
              <div className="flex gap-1 text-brand-light">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Icon key={s} name="star" className="h-4 w-4" strokeWidth={0} fill="currentColor" />
                ))}
              </div>
              <p className="mt-5 flex-1 font-serif text-xl italic leading-relaxed text-cream/90">
                “{t.quote}”
              </p>
              <div className="mt-6 border-t border-cream/10 pt-4">
                <p className="font-semibold text-cream">{t.name}</p>
                <p className="text-sm text-cream/55">{t.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ============== TRUSTED CLIENTS ============== */}
      <Section tone="linen">
        <SectionHeading
          align="center"
          eyebrow="Our clients"
          title="Trusted by Singapore’s institutions"
          intro="From ministries and hospitals to schools and the Istana, organisations across Singapore count on us to feed their people well."
        />
        <Reveal className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-3 lg:grid-cols-6">
          {clients.map((c) => (
            <div
              key={c.name}
              className="group flex items-center justify-center bg-linen px-5 py-7 transition-colors duration-300 hover:bg-white sm:py-8"
            >
              <img
                src={c.logo}
                alt={c.name}
                title={c.name}
                className="h-12 w-auto max-w-[130px] object-contain opacity-80 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0 sm:h-14"
              />
            </div>
          ))}
        </Reveal>
      </Section>

      {/* ============== JOURNAL ============== */}
      <Section tone="cream">
        <div className="flex flex-col items-end justify-between gap-6 sm:flex-row">
          <SectionHeading
            eyebrow="From the journal"
            title="Tips, stories & catering know-how"
            intro="Planning an event? Our team shares hard-won advice on menus, dietary needs and food safety."
          />
          <Reveal className="hidden sm:block">
            <Button to="/articles" variant="outline" arrow>
              Read the journal
            </Button>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {articles.slice(0, 3).map((a, i) => (
            <Reveal key={a.slug} delay={i * 90}>
              <ArticleCard article={a} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ============== CTA ============== */}
      <CTASection />
    </>
  )
}
