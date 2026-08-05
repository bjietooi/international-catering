import ScrollToTop from '../components/ScrollToTop.jsx'
import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import Icon from '../components/Icon.jsx'
import Logo from '../components/Logo.jsx'
import Img from '../components/Img.jsx'
import SgFlag from '../components/SgFlag.jsx'
import { Section, SectionHeading } from '../components/Section.jsx'
import { ltoNationalDay, contact, clients } from '../data/content.js'

// Standalone LTO landing page (no site header/footer): one message, one CTA.
// The only destination on this page is the National Day menu itself.
const CTA = { to: '/menu#lto-national-day', label: 'View the National Day Menu' }

const reassurance = ['MUIS Halal certified', 'Cooked fresh the same day', 'Delivered & set up island-wide']

const benefits = [
  {
    icon: 'utensils',
    title: 'Effortless in the office',
    text: 'We arrive, set up the full buffet line and clear away after — the celebration happens in your pantry, not the washing-up.',
  },
  {
    icon: 'shield',
    title: 'Everyone eats together',
    text: 'Fully MUIS Halal certified, so every colleague and guest shares the same table with complete confidence.',
  },
  {
    icon: 'clock',
    title: 'Timed to your programme',
    text: 'Cooked the same day and delivered hot, on schedule — ready before the speeches, games and prize draws begin.',
  },
  {
    icon: 'tag',
    title: 'Honest per-pax pricing',
    text: 'One transparent price for the whole spread, tailored to your headcount and budget from 30 pax up.',
  },
]

// Government & national-event clients make the strongest social proof here.
const logoPicks = [
  'Istana',
  'National Day Parade Singapore',
  'Ministry of Defence',
  'Singapore Armed Forces',
  "People's Association",
  'Ministry of Education',
]

export default function NationalDay() {
  const dishes = ltoNationalDay.sampleMenu.sections.map((s) => ({
    group: s.group,
    dish: s.items.join(', '),
  }))
  const logos = clients.filter((c) => logoPicks.includes(c.name))

  return (
    <div className="min-h-screen bg-cream">
      <ScrollToTop />

      {/* ============== HERO ============== */}
      {/* The waving flag is the full-bleed background; content sits centered on top.
          Legibility comes from a layered scrim: a flat ink wash kills the pure-white
          lower band, a vertical gradient anchors the top bar and CTA, and a vignette
          darkens the corners so the moving sheen never washes the type out. */}
      <header className="relative isolate flex min-h-[38rem] flex-col overflow-hidden bg-ink text-cream lg:min-h-[44rem]">
        {/* Slight overscan so the flutter transform never reveals the hero edges. */}
        <SgFlag variant="hero" fit="cover" className="absolute -inset-[3%]" />

        <div aria-hidden="true" className="absolute inset-0 bg-ink/[0.62]" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/45 to-ink/90" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(75%_65%_at_50%_48%,transparent_0%,rgba(22,20,16,0.6)_100%)]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-grain opacity-[0.18]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-brand-line" />

        {/* Minimal top bar — logo only, so the page keeps a single call to action. */}
        <div className="container relative flex items-center justify-between pt-7">
          <Logo light />
          <span className="hidden whitespace-nowrap text-[0.68rem] font-semibold uppercase tracking-widest text-cream/70 sm:inline">
            SG61 · 9 August 2026
          </span>
        </div>

        <div className="container relative flex flex-1 items-center justify-center py-16 sm:py-20">
          <div className="mx-auto max-w-3xl animate-fade-up text-center">
            <span className="eyebrow eyebrow-center text-brand-light">
              Limited time · National Day special
            </span>
            <h1 className="mt-5 font-serif text-5xl font-semibold leading-[1.02] tracking-tight text-shadow-soft sm:text-6xl lg:text-7xl">
              One nation,
              <br />
              one table.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-cream/85">
              This August, celebrate SG61 the way Singapore celebrates best — around good food. Our
              chefs have gathered ten of the island’s most-loved celebration dishes into a single
              halal-certified menu, cooked fresh on the day and delivered ready to serve at your
              office, community space or party venue.
            </p>
            <div className="mt-9">
              <Button to={CTA.to} variant="primary" arrow>
                {CTA.label}
              </Button>
            </div>
            <ul className="mt-9 flex flex-wrap justify-center gap-x-7 gap-y-2.5">
              {reassurance.map((r) => (
                <li key={r} className="flex items-center gap-2 text-sm text-cream/75">
                  <Icon name="check" className="h-4 w-4 text-brand-light" /> {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      {/* ============== WHY IT WORKS ============== */}
      <Section tone="cream">
        <SectionHeading
          align="center"
          eyebrow="Made for offices & events"
          title="Celebration made effortless"
          intro="From a 30-pax pantry gathering to a full-floor town hall or community dinner — one menu, zero logistics on your plate."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 80} className="card p-7">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-brand/10 text-brand">
                <Icon name={b.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-serif text-xl font-semibold text-ink">{b.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{b.text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ============== THE STORY ============== */}
      <Section tone="linen">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <span className="eyebrow">Why we cook this menu</span>
            <h2 className="mt-5 font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl">
              A feast that tastes like home
            </h2>
          </Reveal>
          <Reveal delay={100} className="mt-8 space-y-6 text-lg leading-relaxed text-ink/80">
            <p>
              Every August, Singapore finds its way back to the table. Flags appear along the
              corridors, the anthem drifts out of school halls, and colleagues who spend all year in
              meeting rooms suddenly find themselves sharing kueh and second helpings. The National
              Day Celebration Menu was created for exactly that moment — ten courses of the flavours
              this island grew up on, prepared by the same kitchen that has catered Singapore’s
              occasions for over twenty-five years.
            </p>
            <p>
              It opens with an Imperial Peking Duck crepe glazed in hoisin and closes with premium
              Nyonya kueh. In between: fragrant wholegrain Yang Chow fried rice, our signature
              chicken rendang, golden fragrant fish fillet, and a crispy platter made for sharing.
              Familiar enough to feel like home. Refined enough to feel like an occasion.
            </p>
            <p>
              And because it arrives hot, halal-certified and fully set up, it is as easy to host in
              a 30-pax office pantry as it is at a community dinner for three hundred. You bring the
              people — we bring the nation’s favourite table.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* ============== FULL-BLEED FEAST BAND ============== */}
      {/* A visual breather between two text-heavy sections. Full-bleed by construction:
          the page root is an unconstrained <div>, so this <section> already spans the
          viewport — no container to break out of. */}
      <section className="relative isolate flex min-h-[clamp(23rem,44vw,38rem)] items-center justify-center overflow-hidden bg-ink px-5 py-20 text-cream sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        {/* 1 — the photograph. A slow ken-burns drift instead of a fixed-attachment
            parallax: `bg-fixed` repaints on every scroll frame and stutters badly on
            iOS Safari, whereas this is a composited transform. Frozen automatically by
            the global prefers-reduced-motion rule in index.css, and again explicitly. */}
        <Img
          src="/assets/images/national-day-buffet.jpg"
          alt="A National Day buffet line in silver chafing dishes, dressed with Singapore flag picks and printed dish cards."
          className="absolute inset-0 h-full w-full !bg-ink"
          imgClassName="object-cover object-[50%_56%] saturate-[1.28] contrast-[1.08] brightness-[0.94] animate-kenburns motion-reduce:animate-none"
          decoding="async"
        />

        {/* 2 — burgundy multiply: warms the clinical silver-and-white of the buffet line
            into the brand range *before* anything is darkened, so highlights read rose,
            not grey. */}
        <div aria-hidden="true" className="absolute inset-0 bg-brand/25 mix-blend-multiply" />

        {/* 3 — centre-weighted ink scrim. Deliberately darkest in the middle: that is
            exactly where this photo is brightest (white plates, tablecloth, dish cards),
            and where the type sits. The food stays legible out in the thirds. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(115%_85%_at_50%_50%,rgba(22,20,16,0.86)_0%,rgba(22,20,16,0.74)_38%,rgba(22,20,16,0.34)_72%,rgba(22,20,16,0.50)_100%)]"
        />

        {/* 4 — seam anchoring: solid ink where the band meets linen above and white below. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/0 to-ink/60"
        />

        {/* 5 — the site's noise texture, so the band matches the ink hero. */}
        <div aria-hidden="true" className="absolute inset-0 bg-grain opacity-20" />

        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-brand-line" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-brand-line" />

        <Reveal className="relative mx-auto max-w-3xl text-center">
          <span className="eyebrow eyebrow-center text-brand-light">On the day</span>
          <p className="text-shadow-soft mt-6 font-serif text-[1.65rem] font-semibold leading-[1.18] tracking-tight text-cream sm:text-[2.25rem] lg:text-[2.9rem] lg:leading-[1.12]">
            Chafing dishes lit, dish cards set, little flags in place — the whole line
            standing ready before your team walks in.
          </p>
          <p className="text-shadow-soft mx-auto mt-7 max-w-sm text-sm leading-relaxed text-cream/75">
            We deliver, set up the full buffet line and clear it away after.
          </p>
        </Reveal>
      </section>

      {/* ============== THE MENU ============== */}
      <Section tone="white" id="menu">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <SectionHeading
              eyebrow="What’s included"
              title="Ten courses of national pride"
              intro="A complete celebration spread — canapé to dessert — served buffet-style with warmers, so it stays hot from first speech to last encore."
            />
            <Reveal delay={140} className="mt-8 flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3.5 py-1.5 text-xs font-semibold text-cream">
                <Icon name="sparkle" className="h-3.5 w-3.5" /> Limited time only
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-cream/60 px-3.5 py-1.5 text-xs font-semibold text-ink">
                <Icon name="tag" className="h-3.5 w-3.5 text-brand-dark" /> {ltoNationalDay.priceFrom}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-cream/60 px-3.5 py-1.5 text-xs font-semibold text-ink">
                <Icon name="utensils" className="h-3.5 w-3.5 text-brand-dark" /> {ltoNationalDay.pax}
              </span>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-8 border-t border-ink/10 pt-5 text-xs italic text-muted">
                Representative selection — mix dishes across menus or swap in your favourites.
              </p>
            </Reveal>
          </div>

          <Reveal className="rounded-2xl border border-ink/10 bg-cream/40 p-6 shadow-soft sm:p-9">
            <ol className="divide-y divide-ink/[0.07]">
              {dishes.map((d, i) => (
                <li key={d.group} className="flex items-baseline gap-5 py-4 first:pt-0 last:pb-0">
                  <span className="w-8 shrink-0 font-serif text-lg font-semibold text-brand">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <p className="text-[0.66rem] font-semibold uppercase tracking-widest text-brand-dark">
                      {d.group}
                    </p>
                    <p className="mt-0.5 font-serif text-xl font-medium text-ink">{d.dish}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Section>

      {/* ============== TRUST ============== */}
      <Section tone="cream" className="!py-16">
        <Reveal className="text-center">
          <p className="text-[0.7rem] font-semibold uppercase tracking-widest text-brand-dark">
            In good company
          </p>
          <p className="mt-3 text-muted">
            Trusted by the teams behind the nation’s biggest occasions.
          </p>
        </Reveal>
        <Reveal delay={120} className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
          {logos.map((c) => (
            <img
              key={c.name}
              src={c.logo}
              alt={c.name}
              loading="lazy"
              className="h-12 w-auto object-contain opacity-70 grayscale transition-opacity hover:opacity-100 sm:h-14"
            />
          ))}
        </Reveal>
      </Section>

      {/* ============== CLOSING CTA ============== */}
      <Section tone="ink">
        <div className="absolute inset-0 bg-[radial-gradient(70%_70%_at_50%_100%,rgba(142,36,32,0.30),transparent_70%)]" />
        <Reveal className="relative mx-auto max-w-2xl text-center">
          <span className="mx-auto block h-8 w-14 overflow-hidden rounded-md shadow-lift ring-1 ring-cream/30">
            <SgFlag variant="flag" className="h-full w-full" />
          </span>
          <h2 className="mt-8 font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-cream sm:text-5xl">
            Bring the celebration to your table
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-cream/70">
            The National Day Celebration Menu is available for a limited time this season. Tell us
            your date, venue and headcount — we’ll handle everything else.
          </p>
          <div className="mt-9">
            <Button to={CTA.to} variant="primary" arrow>
              {CTA.label}
            </Button>
          </div>
          <ul className="mt-9 flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-cream/10 pt-7">
            {reassurance.map((r) => (
              <li key={r} className="flex items-center gap-2 text-sm text-cream/60">
                <Icon name="check" className="h-4 w-4 text-brand-light" /> {r}
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      {/* Minimal footer — plain text only, keeping the page single-CTA. */}
      <footer className="border-t border-cream/10 bg-ink py-7 text-center text-xs text-cream/45">
        © 2026 International Catering · {contact.address} · {contact.phone}
      </footer>
    </div>
  )
}
