import { useState } from 'react'
import ScrollToTop from '../components/ScrollToTop.jsx'
import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import Icon from '../components/Icon.jsx'
import Logo from '../components/Logo.jsx'
import Img from '../components/Img.jsx'
import { Section, SectionHeading } from '../components/Section.jsx'
import { lunarMenus, lunarSideOrders, contact, clients } from '../data/content.js'

// Standalone Lunar 7th Month campaign page — same shape as /national-day:
// no site header/footer, one message, one CTA. Menus and side orders carry
// full prices on the page, so the single destination is the enquiry form.
const CTA = { to: '/contact', label: 'Place Your Order' }

const reassurance = ['MUIS Halal certified', 'Cooked fresh the same day', 'Delivered & set up island-wide']

const benefits = [
  {
    icon: 'utensils',
    title: 'Four menus, one season',
    text: 'Menu A to Menu D span eight to ten courses from $12.80 per pax — with mini buffet setups from just 10 pax on Menus C and D.',
  },
  {
    icon: 'star',
    title: 'The season’s classics',
    text: 'Roasted whole birds, big prawns and whole fish — the auspicious dishes a seventh-month table calls for.',
  },
  {
    icon: 'clock',
    title: 'Ready for the evening',
    text: 'Cooked fresh the same day and delivered hot, timed for dinners, getai nights and community gatherings.',
  },
  {
    icon: 'tag',
    title: 'Priced plainly',
    text: 'Per-bird and per-kilo pricing with GST shown upfront — exactly as printed, no surprises on the invoice.',
  },
]

// Community-facing clients resonate most for seventh-month dinners.
const logoPicks = [
  'Istana',
  'Singapore Chinese Cultural Centre',
  "People's Association",
  'Montfort Care',
  'Singapore General Hospital',
  'Ngee Ann Polytechnic',
]

export default function LunarSeventhMonth() {
  const logos = clients.filter((c) => logoPicks.includes(c.name))
  // 'a'–'d' show a buffet menu; 'sides' shows the add-on side orders.
  const [tab, setTab] = useState('a')
  const activeMenu = lunarMenus.menus.find((m) => m.key === tab)

  return (
    <div className="min-h-screen bg-cream">
      <ScrollToTop />

      {/* ============== HERO ============== */}
      {/* Festive poster hero: the client's moonlit lantern-river artwork as the
          full-bleed background, with 中元节 poster typography over it. The ink
          base + CSS moon underneath double as a graceful fallback if the
          artwork file is ever missing (a CSS background simply doesn't paint). */}
      <header className="relative isolate flex min-h-[38rem] flex-col overflow-hidden bg-ink text-cream lg:min-h-[44rem]">
        {/* Fallback backdrop (visible only if the artwork fails to load) */}
        <div className="absolute inset-0 bg-[radial-gradient(85%_65%_at_50%_110%,rgba(142,36,32,0.42),transparent_65%)]" />
        <div className="absolute right-[11%] top-[16%] h-44 w-44 rounded-full bg-gradient-to-br from-cream/25 to-cream/5" />

        {/* The artwork */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-[center_30%] animate-kenburns motion-reduce:animate-none"
          style={{ backgroundImage: "url('/assets/images/lunar7/hero-bg.jpg')" }}
        />

        {/* Legibility: anchor the top bar and foot, and set a soft ink plate
            behind the centered type while leaving the artwork's edges bright. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(22,20,16,0.66)_0%,rgba(22,20,16,0.12)_26%,rgba(22,20,16,0.12)_62%,rgba(22,20,16,0.82)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(56%_58%_at_50%_52%,rgba(22,20,16,0.52)_0%,rgba(22,20,16,0.30)_55%,transparent_85%)]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-grain opacity-[0.12]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-brand-line" />

        {/* Minimal top bar — logo only, so the page keeps a single call to action. */}
        <div className="container relative flex items-center justify-between pt-7">
          <Logo light />
          <span className="hidden whitespace-nowrap text-[0.68rem] font-semibold uppercase tracking-widest text-cream/80 sm:inline">
            中元节 · Lunar 7th Month
          </span>
        </div>

        <div className="container relative flex flex-1 items-center justify-center py-16 sm:py-20">
          <div className="mx-auto max-w-3xl animate-fade-up text-center">
            {/* Red festival seal, as on the poster */}
            <span className="inline-block -rotate-2 rounded-lg border border-[#F3DFA0]/60 bg-brand-dark/90 px-3.5 py-1.5 font-serif text-sm font-semibold tracking-[0.3em] text-[#F7E7B4] shadow-lift [font-family:'Songti_SC','Noto_Serif_SC','SimSun',serif]">
              中元节
            </span>

            {/* Gilded headline */}
            <h1
              className="mt-6 bg-[linear-gradient(180deg,#FDF3D3_0%,#F5E3A6_38%,#DDB268_62%,#B9853B_88%)] bg-clip-text font-serif text-6xl font-bold leading-[1.05] tracking-[0.06em] text-transparent drop-shadow-[0_3px_14px_rgba(0,0,0,0.55)] sm:text-7xl lg:text-8xl [font-family:'Songti_SC','Noto_Serif_SC','SimSun',serif]"
            >
              农历七月
            </h1>

            <p className="mt-6 font-serif text-xl font-semibold tracking-[0.2em] text-[#F5E3A6] text-shadow-soft sm:text-2xl [font-family:'Songti_SC','Noto_Serif_SC','SimSun',serif]">
              中元普渡 · 慈悲济度
            </p>
            <p className="mt-3 text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-cream/90 text-shadow-soft sm:text-[0.78rem]">
              Lunar Seventh Month · Mercy and Blessings for All
            </p>

            <div className="mt-9">
              <Button to={CTA.to} variant="primary" arrow>
                {CTA.label}
              </Button>
            </div>
            <ul className="mt-9 flex flex-wrap justify-center gap-x-7 gap-y-2.5">
              {reassurance.map((r) => (
                <li key={r} className="flex items-center gap-2 text-sm text-cream/85 text-shadow-soft">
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
          eyebrow="Made for the season’s dinners"
          title="Abundance, without the work"
          intro="From a family prayer table to a full community dinner — add the season’s dishes to any order and we take care of the rest."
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
            <span className="eyebrow">The seventh month, done well</span>
            <h2 className="mt-5 font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl">
              Generosity you can taste
            </h2>
          </Reveal>
          <Reveal delay={100} className="mt-8 space-y-6 text-lg leading-relaxed text-ink/80">
            <p>
              When the seventh lunar month arrives, Singapore’s evenings change. Tents rise in open
              fields, getai stages light up the heartlands, and long tables appear where neighbours,
              colleagues and old friends sit down together. It is a month of remembrance — and in
              this part of the world, remembrance has always been expressed the same way: with a
              generous table.
            </p>
            <p>
              These side orders are our contribution to that tradition. Whole chickens and ducks
              roasted to a deep lacquer, prawns wok-fried by the kilo, whole fish dressed in ginger,
              premium soy or sweet-and-sour with lychee — dishes served whole, the way an auspicious
              dinner expects. Each one is cooked the same day in our halal-certified kitchen, so
              every guest at the table, whatever their background, eats together.
            </p>
            <p>
              Choose the menu that fits your table, then add the birds and prawns the occasion
              calls for — one bird for the prayer table or twenty for a community dinner — and we
              will deliver everything hot, on time, ready to serve.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* ============== FULL-BLEED FEAST BAND ============== */}
      {/* Visual breather mirroring the National Day band: the PDF's whole-fish
          photo as a tinted background. The source scan is small, so a touch of
          blur under the heavy tint reads as art direction, not upscaling. */}
      <section className="relative isolate flex min-h-[clamp(21rem,40vw,34rem)] items-center justify-center overflow-hidden bg-ink px-5 py-20 text-cream sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <Img
          src={lunarSideOrders.groups.find((g) => g.key === 'fish').image}
          alt="Whole sweet-and-sour fish garnished with peppers and spring onion on a serving platter."
          className="absolute inset-0 h-full w-full !bg-ink"
          imgClassName="object-cover object-center blur-[3px] brightness-[0.82] scale-110 animate-kenburns motion-reduce:animate-none"
          decoding="async"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-brand/30 mix-blend-multiply" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(112%_88%_at_50%_50%,rgba(22,20,16,0.86)_0%,rgba(22,20,16,0.70)_34%,rgba(22,20,16,0.42)_68%,rgba(22,20,16,0.60)_100%)]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/0 to-ink/65" />
        <div aria-hidden="true" className="absolute inset-0 bg-grain opacity-20" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-brand-line" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-brand-line" />

        <Reveal className="relative mx-auto max-w-3xl text-center">
          <span className="eyebrow eyebrow-center text-brand-light">On the table</span>
          <p className="text-shadow-soft mt-6 font-serif text-[1.65rem] font-semibold leading-[1.18] tracking-tight text-cream sm:text-[2.25rem] lg:text-[2.9rem] lg:leading-[1.12]">
            Whole birds, whole fish, prawns by the kilo — served the way the season expects:
            generously.
          </p>
          <p className="mx-auto mt-7 max-w-md text-sm leading-relaxed text-cream/60">
            Add them to any menu — we deliver hot and ready to serve.
          </p>
        </Reveal>
      </section>

      {/* ============== MENUS & SIDE ORDERS (TABS) ============== */}
      <Section tone="white">
        <SectionHeading
          align="center"
          eyebrow="What’s available"
          title="Four menus, plus the season’s side orders"
          intro="Pick a buffet menu — one dish from each category — then browse the whole-bird and seafood side orders that complete the table. GST-inclusive prices shown throughout."
        />

        {/* Tab bar */}
        <Reveal className="mt-10">
          <div
            role="tablist"
            aria-label="Lunar 7th Month menus and side orders"
            className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-1.5 rounded-[1.75rem] border border-ink/10 bg-cream/70 p-2 sm:rounded-full"
          >
            {[...lunarMenus.menus.map((m) => ({ key: m.key, label: m.name, sub: m.price })), { key: 'sides', label: 'Side Orders', sub: null }].map(
              (t) => {
                const selected = tab === t.key
                return (
                  <button
                    key={t.key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setTab(t.key)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ease-out-expo ${
                      selected
                        ? 'bg-brand text-cream shadow-brand'
                        : 'text-ink hover:bg-brand/10 hover:text-brand-dark'
                    }`}
                  >
                    {t.label}
                    {t.sub && (
                      <span
                        className={`ml-1.5 text-xs font-medium ${selected ? 'text-cream/70' : 'text-brand-dark/60'}`}
                      >
                        {t.sub}
                      </span>
                    )}
                  </button>
                )
              },
            )}
          </div>
        </Reveal>

        {/* ---- Buffet menu panel ---- */}
        {activeMenu && (
          <div
            key={activeMenu.key}
            className="mx-auto mt-10 max-w-5xl animate-fade-in rounded-[1.75rem] border border-ink/10 bg-cream/40 p-6 shadow-soft sm:p-10"
          >
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
              <div>
                <p className="text-[0.7rem] font-semibold uppercase tracking-widest text-brand-dark">
                  Lunar 7th Month {lunarMenus.chinese} series
                </p>
                <h3 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
                  {activeMenu.name}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3.5 py-1.5 text-xs font-semibold text-cream">
                  <Icon name="tag" className="h-3.5 w-3.5" /> {activeMenu.price} / pax ({activeMenu.priceGst})
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-ink">
                  <Icon name="utensils" className="h-3.5 w-3.5 text-brand-dark" /> {activeMenu.courses} courses
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-ink">
                  <Icon name="check" className="h-3.5 w-3.5 text-brand-dark" /> {activeMenu.setup}
                </span>
              </div>
            </div>

            <p className="mt-7 rounded-xl border border-brand/25 bg-white/70 px-4 py-2.5 text-center text-sm font-medium italic text-brand-dark">
              Choose 1 dish from each category
            </p>

            <div className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
              {activeMenu.categories.map((c, i) => (
                <div key={c.name}>
                  <p className="flex items-baseline gap-2 text-xs font-semibold uppercase tracking-widest text-brand-dark">
                    <span className="font-serif text-sm font-semibold text-brand">{i + 1}.</span>
                    {c.name}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {c.options.map((o) => (
                      <li
                        key={o}
                        className="flex items-start gap-2.5 border-b border-ink/[0.06] pb-2 text-sm text-ink/85 last:border-b-0"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[0.42rem] h-1.5 w-1.5 shrink-0 rounded-full border border-brand"
                        />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-9 grid gap-4 lg:grid-cols-2">
              <div className="rounded-xl bg-brand px-6 py-5 text-cream">
                <p className="text-[0.66rem] font-bold uppercase tracking-widest text-cream/80">
                  Setup & delivery
                </p>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-cream/90">
                  {activeMenu.charges.map((n) => (
                    <li key={n} className="flex items-start gap-2">
                      <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cream/70" />
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl bg-brand-soft/60 px-6 py-5 text-brand-deep">
                <p className="text-[0.66rem] font-bold uppercase tracking-widest">
                  {activeMenu.complimentaryTitle}
                </p>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed">
                  {activeMenu.complimentary.map((n) => (
                    <li key={n} className="flex items-start gap-2">
                      <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand" />
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* ---- Side orders panel ---- */}
        {tab === 'sides' && (
          <div key="sides" className="mt-10 animate-fade-in">
            <div className="grid gap-6 sm:grid-cols-2">
          {lunarSideOrders.groups.map((g, i) => (
            <Reveal key={g.key} delay={(i % 2) * 90} className="card overflow-hidden">
              <div className="relative">
                <Img src={g.image} alt={g.name} className="aspect-[16/9] w-full" imgClassName="transition-transform duration-[1.2s] ease-out-expo hover:scale-105" />
                <span className="absolute left-5 top-5 rounded-full bg-cream/90 px-3.5 py-1.5 text-[0.66rem] font-semibold uppercase tracking-widest text-ink backdrop-blur">
                  {g.name}
                </span>
              </div>
              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-serif text-2xl font-semibold text-ink">{g.name}</h3>
                  <p className="text-sm font-semibold text-brand-dark">
                    {g.unitPrice}
                    <span className="ml-1.5 font-normal text-muted">({g.unitPriceGst})</span>
                  </p>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {g.dishes.map((d) => (
                    <li
                      key={d.name}
                      className="flex items-start justify-between gap-4 border-b border-ink/[0.06] pb-2.5 text-sm last:border-b-0 last:pb-0"
                    >
                      <span className="flex items-start gap-2.5 text-ink/85">
                        <Icon name="check" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
                        {d.name}
                      </span>
                      {d.price && (
                        <span className="shrink-0 whitespace-nowrap text-xs font-medium text-muted">
                          {d.price}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
            </div>
            <p className="mx-auto mt-10 max-w-2xl border-t border-ink/10 pt-6 text-center text-xs italic text-muted">
              Side orders accompany any buffet or bento order through the Lunar 7th Month season.
              Prices as listed on our seasonal menu; GST-inclusive figures in brackets.
            </p>
          </div>
        )}
      </Section>

      {/* ============== TRUST ============== */}
      <Section tone="cream" className="!py-16">
        <Reveal className="text-center">
          <p className="text-[0.7rem] font-semibold uppercase tracking-widest text-brand-dark">
            In good company
          </p>
          <p className="mt-3 text-muted">
            Trusted by the organisations behind Singapore’s community tables.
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
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-brand/20 text-brand-light ring-1 ring-cream/20">
            <Icon name="utensils" className="h-5 w-5" />
          </span>
          <h2 className="mt-8 font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-cream sm:text-5xl">
            Complete your seventh-month table
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-cream/70">
            Menus and side orders are available while the season lasts. Tell us your date, venue
            and headcount — we’ll have the buffet laid, the birds roasted and everything delivered
            hot.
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
