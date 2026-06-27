import { Section, SectionHeading } from '../components/Section.jsx'
import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import Icon from '../components/Icon.jsx'
import Img from '../components/Img.jsx'
import StatCounter from '../components/StatCounter.jsx'
import CTASection from '../components/CTASection.jsx'
import { company, images, stats, certifications } from '../data/content.js'

// ---- Brand values (mission from content.js; vision & values consistent with brand) ----
const values = [
  {
    icon: 'sparkle',
    title: 'Our Mission',
    text: company.mission,
  },
  {
    icon: 'shield',
    title: 'Our Vision',
    text: 'To be Singapore’s most trusted Halal caterer — the name families and institutions reach for when a moment truly matters.',
  },
  {
    icon: 'leaf',
    title: 'Our Values',
    text: 'Honesty in every quote, freshness in every dish, and warmth in every interaction — we treat your guests as our own.',
  },
]

// ---- Milestones (founded 2000; 25+ years to present) ----
const milestones = [
  {
    year: '2000',
    title: 'A kitchen, a promise',
    text: 'Ms. Jessie Tan opens a small kitchen with a simple belief — honest food, warmly served, at a price within reach.',
  },
  {
    year: '2006',
    title: 'MUIS Halal certified',
    text: 'Our kitchen and full supply chain earn MUIS Halal certification, opening our doors to every community in Singapore.',
  },
  {
    year: '2014',
    title: 'ISO 22000 achieved',
    text: 'A formal food-safety management system is certified end to end, raising the bar on hygiene and consistency.',
  },
  {
    year: '2020',
    title: '10,000+ events served',
    text: 'From ministries and hospitals to weddings and birthdays, we cross ten thousand celebrations catered.',
  },
  {
    year: 'Today',
    title: 'Serving across Singapore',
    text: 'Twenty-five years on, our crew delivers hot, beautifully presented spreads island-wide — every single day.',
  },
]

export default function About() {
  return (
    <>
      {/* ============== HERO ============== */}
      <PageHero
        eyebrow="Our Story"
        title="Cooked with heart, served with care"
        intro="For 25 years, International Catering has brought Halal-certified food and warm hospitality to Singapore’s tables — from ministry functions to family celebrations."
        image={images.chef}
        crumb="About"
      />

      {/* ============== STORY SPLIT ============== */}
      <Section tone="cream">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="relative overflow-hidden rounded-[1.5rem] shadow-lift">
              <Img
                src={images.service}
                alt="International Catering crew presenting a buffet spread"
                className="aspect-[4/5] w-full"
              />
            </div>
            <div className="absolute -bottom-8 -left-4 w-60 rounded-2xl bg-ink p-6 text-cream shadow-lift sm:-left-8">
              <p className="font-serif text-4xl font-semibold text-brand-light">{company.yearsLabel}</p>
              <p className="mt-1 text-sm text-cream/70">of cooking with heart, since {company.established}</p>
            </div>
            <div className="absolute -right-5 top-8 hidden rotate-[4deg] rounded-xl bg-cream px-5 py-3 shadow-soft sm:block">
              <p className="font-serif text-lg italic text-brand-dark">“Served with care”</p>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              eyebrow={`Since ${company.established}`}
              title="A small kitchen with a generous heart"
              intro="It began in 2000, when Ms. Jessie Tan started cooking for a handful of clients out of a modest kitchen — driven by the simple conviction that good food should bring people together."
            />
            <div className="mt-7 space-y-5 text-muted">
              <Reveal as="p" className="leading-relaxed">
                Word travelled the way it always does with honest cooking — by mouth, and by the empty
                trays left at the end of every event. A small kitchen grew into one of Singapore’s
                trusted Halal caterers, serving ministries, hospitals, schools, weddings and families
                alike, year after year.
              </Reveal>
              <Reveal as="p" delay={80} className="leading-relaxed">
                We never lost sight of where we started. {company.mission} That promise shapes every
                menu we design — customised around your occasion and your budget, so quality and
                affordability are never at odds.
              </Reveal>
              <Reveal as="p" delay={160} className="leading-relaxed">
                Today our crew sets up, serves and clears at thousands of gatherings a year — but the
                goal is unchanged: to create memorable events, and to send every guest home a little
                happier than they arrived.
              </Reveal>
            </div>
            <Reveal className="mt-8" delay={220}>
              <Button to="/menu" variant="outline" arrow>
                Explore our menus
              </Button>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* ============== MISSION / VISION / VALUES ============== */}
      <Section tone="linen">
        <SectionHeading
          align="center"
          eyebrow="What guides us"
          title="The heart behind the kitchen"
          intro="Three simple commitments shape how we cook, how we serve, and how we treat the people at every table."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {values.map((v, i) => (
            <Reveal
              key={v.title}
              delay={i * 90}
              className="card flex h-full flex-col p-8 hover:-translate-y-1 hover:shadow-lift"
            >
              <span className="grid h-14 w-14 place-items-center rounded-full bg-brand/15 text-brand-dark">
                <Icon name={v.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-6 font-serif text-2xl font-semibold text-ink">{v.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ============== TIMELINE / MILESTONES ============== */}
      <Section tone="white">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Our journey"
              title="Twenty-five years, one promise"
              intro="From a single kitchen to an island-wide caterer — the milestones that built the trust we carry today."
            />
            <Reveal className="mt-8">
              <Button to="/contact" variant="primary" arrow>
                Start planning with us
              </Button>
            </Reveal>
          </div>

          <ol className="relative">
            <span className="absolute left-[0.6rem] top-2 bottom-2 w-px bg-gradient-to-b from-brand via-brand/40 to-transparent sm:left-[0.7rem]" />
            {milestones.map((m, i) => (
              <Reveal
                as="li"
                key={m.year}
                delay={i * 80}
                className="relative grid grid-cols-[auto_1fr] gap-x-6 pb-10 last:pb-0"
              >
                <span className="relative z-10 mt-1.5 grid h-[1.35rem] w-[1.35rem] place-items-center rounded-full bg-brand/20 ring-4 ring-white sm:h-[1.5rem] sm:w-[1.5rem]">
                  <span className="h-2 w-2 rounded-full bg-brand" />
                </span>
                <div>
                  <span className="font-serif text-3xl font-semibold text-brand-dark">{m.year}</span>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-ink">{m.title}</h3>
                  <p className="mt-2 max-w-lg leading-relaxed text-muted">{m.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      {/* ============== FOUNDER SPOTLIGHT ============== */}
      <Section tone="ink">
        <div className="pointer-events-none absolute right-8 top-10 hidden lg:block">
          <Icon name="quote" className="h-32 w-32 text-brand/15" strokeWidth={1} />
        </div>
        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="relative">
            <div className="relative overflow-hidden rounded-[1.5rem] shadow-lift">
              <Img
                src={images.founder}
                alt={`${company.founder}, ${company.founderRole}`}
                className="aspect-[4/5] w-full"
              />
            </div>
            <div className="pointer-events-none absolute -bottom-px left-1/2 h-px w-2/3 -translate-x-1/2 bg-brand-line" />
          </Reveal>

          <Reveal delay={120}>
            <span className="eyebrow text-brand-light">The founder</span>
            <Icon name="quote" className="mt-7 h-10 w-10 text-brand-light" strokeWidth={1.3} />
            <blockquote className="mt-5 font-serif text-3xl font-medium italic leading-[1.25] text-cream sm:text-4xl">
              I have always believed that great catering is care made visible — in the freshness of a
              dish, the warmth of the crew, and the small details no one is asked to notice. We taste,
              we plate, we serve as if every event were our own.
            </blockquote>
            <div className="mt-8 flex items-center gap-4">
              <span className="h-px w-10 bg-brand" />
              <div>
                <p className="font-semibold text-cream">{company.founder}</p>
                <p className="text-sm text-cream/60">{company.founderRole}</p>
              </div>
            </div>
          </Reveal>
        </div>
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

      {/* ============== CERTIFICATIONS STRIP ============== */}
      <Section tone="cream">
        <SectionHeading
          align="center"
          eyebrow="Trust, certified"
          title="Standards your guests can taste"
          intro="Every dish leaves our kitchen backed by certifications that keep food safe, Halal and consistent — event after event."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((c, i) => (
            <Reveal
              key={c.name}
              delay={(i % 4) * 80}
              className="flex h-full flex-col rounded-2xl border border-ink/10 bg-white/60 p-7 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-brand/40 hover:shadow-soft"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full bg-brand/15 text-brand-dark">
                <Icon name="shield" className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-serif text-xl font-semibold text-ink">{c.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.detail}</p>
              <span className="mt-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand-dark">
                <Icon name="check" className="h-4 w-4" /> Verified
              </span>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ============== CTA ============== */}
      <CTASection />
    </>
  )
}
