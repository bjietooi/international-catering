import PageHero from '../components/PageHero.jsx'
import { Section, SectionHeading } from '../components/Section.jsx'
import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import Icon from '../components/Icon.jsx'
import Img from '../components/Img.jsx'
import CTASection from '../components/CTASection.jsx'
import SgFlag from '../components/SgFlag.jsx'
import { images, menuCategories, certifications } from '../data/content.js'

// Background tones rotate for vertical rhythm, mirroring Home.jsx.
const toneCycle = ['cream', 'linen', 'white']

export default function Menu() {
  // Limited-time offers always lead, wherever they sit in the data.
  const cats = [...menuCategories].sort((a, b) => (b.lto ? 1 : 0) - (a.lto ? 1 : 0))
  return (
    <>
      {/* ============== PAGE HERO ============== */}
      <PageHero
        eyebrow="Our Menus"
        title="A menu for every occasion"
        intro="Every menu is fully MUIS Halal certified and freshly cooked the same day — and every one can be tailored to your headcount, dietary needs and budget."
        image={images.buffet}
        crumb="Menus"
      />

      {/* ============== INTRO + STICKY CATEGORY NAV ============== */}
      <Section tone="cream" className="!pb-12 lg:!pb-14">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow eyebrow-center">Twenty-eight curated menus</span>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            From our signature Deluxe Buffet to delicate canapés and traditional kuih, choose a
            starting point below — then we’ll shape it around your occasion. Jump straight to a
            category, or browse the full collection.
          </p>
        </Reveal>

        {/* Sticky pill nav */}
        <div className="sticky top-20 z-30 mt-10 -mx-5 px-5 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
          <Reveal className="rounded-full border border-ink/10 bg-cream/85 p-2 shadow-soft backdrop-blur-md">
            <div className="flex flex-wrap items-center justify-center gap-2">
              {cats.map((cat) =>
                cat.lto ? (
                  /* Limited-time pill, always first: round Singapore-flag medallion on a
                     brand-red gradient pill. The outer wrapper paints a flowing gradient
                     stroke and a soft red glow; a glare glides across occasionally. */
                  <a
                    key={cat.slug}
                    href={`#${cat.slug}`}
                    className="group relative rounded-full bg-[linear-gradient(100deg,#6B1714,#EF3340_28%,#F4B9B1_50%,#EF3340_72%,#6B1714)] bg-[length:220%_100%] p-[1.5px] shadow-[0_0_20px_-4px_rgba(239,51,64,0.65),0_12px_30px_-14px_rgba(107,23,20,0.6)] transition-all duration-300 ease-out-expo animate-border-flow hover:-translate-y-0.5 hover:brightness-110"
                  >
                    <span className="relative flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-b from-brand to-brand-dark py-1 pl-1 pr-4 text-[0.78rem] font-semibold text-white">
                      <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full shadow-sm ring-1 ring-white/50">
                        <SgFlag
                          variant="badge"
                          wave={false}
                          sheen={false}
                          flutter={false}
                          className="absolute inset-0"
                        />
                      </span>
                      <span className="uppercase tracking-wide">{cat.name}</span>
                      {/* Occasional glare sweep */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-glint bg-gradient-to-r from-transparent via-white/60 to-transparent"
                      />
                    </span>
                  </a>
                ) : (
                  <a
                    key={cat.slug}
                    href={`#${cat.slug}`}
                    className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-4 py-2 text-[0.78rem] font-medium text-ink transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-brand hover:bg-brand/10 hover:text-brand-dark"
                  >
                    {cat.name}
                    <span className="text-[0.66rem] font-semibold uppercase tracking-widest text-brand-dark/70">
                      {cat.count}
                    </span>
                  </a>
                ),
              )}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ============== DETAILED CATEGORY SECTIONS ============== */}
      {cats.map((cat, i) => {
        const tone = toneCycle[i % toneCycle.length]
        const imageRight = i % 2 === 1
        return (
          <Section key={cat.slug} tone={tone} id={cat.slug} className="scroll-mt-28">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              {/* ---- Image ---- */}
              <Reveal
                className={`relative ${imageRight ? 'lg:order-2' : 'lg:order-1'}`}
              >
                <div className="relative overflow-hidden rounded-[1.5rem] shadow-lift">
                  <Img
                    src={cat.image}
                    alt={cat.name}
                    className="aspect-[4/5] w-full sm:aspect-[5/5]"
                    imgClassName="transition-transform duration-[1.4s] ease-out-expo hover:scale-105"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-cream/90 px-3.5 py-1.5 text-[0.66rem] font-semibold uppercase tracking-widest text-ink backdrop-blur">
                    {cat.count} {cat.count === 1 ? 'menu' : 'menus'}
                  </span>
                  {cat.lto && (
                    <span className="absolute right-5 top-5 h-9 w-14 overflow-hidden rounded-md shadow-lift ring-1 ring-white/60">
                      <SgFlag variant="flag" className="absolute inset-0" />
                    </span>
                  )}
                </div>
                {/* Floating price card */}
                <div className="absolute -bottom-6 left-5 flex items-center gap-4 rounded-2xl bg-ink px-6 py-4 text-cream shadow-lift sm:-left-6">
                  <Icon name="utensils" className="h-7 w-7 text-brand-light" strokeWidth={1.4} />
                  <div>
                    <p className="font-serif text-2xl font-semibold leading-none text-brand-light">
                      {cat.priceFrom}
                    </p>
                    <p className="mt-1 text-xs text-cream/60">{cat.pax}</p>
                  </div>
                </div>
              </Reveal>

              {/* ---- Content ---- */}
              <div className={imageRight ? 'lg:order-1' : 'lg:order-2'}>
                <Reveal>
                  <span
                    className={`eyebrow ${tone === 'ink' || tone === 'charcoal' ? 'text-brand-light' : ''}`}
                  >
                    {cat.tagline}
                  </span>
                  <h2 className="mt-5 font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl">
                    {cat.heading || cat.name}
                  </h2>

                  {/* Detail chips */}
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {cat.lto && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3.5 py-1.5 text-xs font-semibold text-cream shadow-brand">
                        <Icon name="sparkle" className="h-3.5 w-3.5" /> Limited time only
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/40 bg-brand/10 px-3.5 py-1.5 text-xs font-semibold text-brand-dark">
                      <Icon name="tag" className="h-3.5 w-3.5" /> {cat.priceFrom}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white/60 px-3.5 py-1.5 text-xs font-semibold text-ink">
                      <Icon name="utensils" className="h-3.5 w-3.5 text-brand-dark" /> {cat.pax}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white/60 px-3.5 py-1.5 text-xs font-semibold text-ink">
                      <Icon name="shield" className="h-3.5 w-3.5 text-brand-dark" /> Halal Certified
                    </span>
                  </div>

                  <p className="mt-6 text-lg leading-relaxed text-muted">{cat.description}</p>
                </Reveal>

                {/* ---- Sample menu ---- */}
                <Reveal delay={120} className="mt-8 rounded-2xl border border-ink/10 bg-white/70 p-6 shadow-soft sm:p-8">
                  <div className="flex items-center gap-3">
                    <Icon name="sparkle" className="h-5 w-5 shrink-0 text-brand-dark" />
                    <p className="text-[0.7rem] font-semibold uppercase tracking-widest text-brand-dark">
                      {cat.sampleMenu.title}
                    </p>
                  </div>
                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    {cat.sampleMenu.sections.map((group) => (
                      <div key={group.group}>
                        <p className="text-xs font-semibold uppercase tracking-widest text-brand-dark">
                          {group.group}
                        </p>
                        <ul className="mt-3 space-y-2">
                          {group.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 border-b border-ink/[0.06] pb-2 text-sm text-ink/85 last:border-b-0"
                            >
                              <Icon
                                name="check"
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <p className="mt-6 border-t border-ink/10 pt-5 text-xs italic text-muted">
                    Representative selection — mix dishes across menus or swap in your favourites.
                  </p>
                </Reveal>

                <Reveal delay={200} className="mt-8 flex flex-wrap gap-3">
                  <Button to="/order/standard-buffet-package-menu-b" variant="primary" arrow>
                    Order this menu
                  </Button>
                  <Button to="/contact" variant="outline">
                    Enquire
                  </Button>
                </Reveal>
              </div>
            </div>
          </Section>
        )
      })}

      {/* ============== CUSTOM MENU CALLOUT ============== */}
      <Section tone="ink">
        <div className="pointer-events-none absolute right-8 top-10 hidden lg:block">
          <Icon name="sparkle" className="h-28 w-28 text-brand/15" strokeWidth={1} />
        </div>
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionHeading
              light
              eyebrow="Made just for you"
              title="Custom menu design available"
              intro="Can’t see exactly what you need? Tell us your theme, your guests’ dietary requirements and your budget — and our chefs will build a bespoke menu around your occasion, no compromise on freshness or quality."
            />
            <Reveal delay={120} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button to="/contact" variant="primary" arrow>
                Design my menu
              </Button>
              <Button to="/faqs" variant="ghostLight">
                Read menu FAQs
              </Button>
            </Reveal>
          </div>

          <Reveal delay={100} className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: 'utensils',
                title: 'Mix & match',
                text: 'Combine dishes across any of our menus to suit your crowd.',
              },
              {
                icon: 'leaf',
                title: 'Dietary aware',
                text: 'Vegetarian, no-beef, low-spice and allergy-aware options.',
              },
              {
                icon: 'tag',
                title: 'To your budget',
                text: 'Honest pricing — we tailor the spread to your number.',
              },
              {
                icon: 'shield',
                title: 'Fully Halal',
                text: 'Every bespoke menu stays MUIS Halal certified throughout.',
              },
            ].map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-cream/10 bg-cream/[0.04] p-6 backdrop-blur"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-brand/15 text-brand-light">
                  <Icon name={f.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-serif text-xl font-semibold text-cream">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/65">{f.text}</p>
              </div>
            ))}
          </Reveal>
        </div>

        {/* Certification reassurance strip */}
        <Reveal delay={160} className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 border-t border-cream/10 pt-9">
          {certifications.map((c) => (
            <div key={c.name} className="flex items-center gap-2.5">
              <Icon name="check" className="h-4 w-4 text-brand-light" />
              <span className="text-sm font-medium text-cream/75">{c.name}</span>
            </div>
          ))}
        </Reveal>
      </Section>

      {/* ============== CTA ============== */}
      <CTASection />
    </>
  )
}
