import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import Icon from '../components/Icon.jsx'
import Img from '../components/Img.jsx'
import Button from '../components/Button.jsx'
import { orderPackage, contact, certBadges } from '../data/content.js'

const sgd = (n) =>
  'S$' + Number(n).toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const field =
  'w-full rounded-lg border border-ink/15 bg-cream/50 px-4 py-3 text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20 placeholder:text-muted/60'
const label = 'mb-1.5 block text-[0.72rem] font-semibold uppercase tracking-wider text-muted'

export default function OrderMenu() {
  // Slug is accepted for fidelity with the live URL; the mock always shows Menu B.
  useParams()
  const pkg = orderPackage

  const [picks, setPicks] = useState(() =>
    Object.fromEntries(pkg.courses.map((c) => [c.key, 0])),
  )
  const [form, setForm] = useState({
    name: '', email: '', phone: '', date: '', time: '',
    pax: String(pkg.minPax), address: '', noLift: false, levels: '1', notes: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const toggle = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.checked }))
  const pax = Math.max(parseInt(form.pax, 10) || 0, 0)
  const meetsMin = pax >= pkg.minPax
  const subtotalGst = pax * pkg.pricePaxGst
  const deliveryBase = 98.1 // S$90 + 9% GST
  const levels = Math.max(parseInt(form.levels, 10) || 1, 1)
  const noLiftFee = form.noLift ? 65.4 * levels : 0 // S$60 + GST per level
  const grandTotal = subtotalGst + deliveryBase + noLiftFee

  const summary = useMemo(
    () => pkg.courses.map((c) => ({ course: c.name, dish: c.options[picks[c.key]] })),
    [picks, pkg.courses],
  )

  const onSubmit = (e) => {
    e.preventDefault()
    if (!meetsMin) return
    setSubmitted(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (submitted) {
    return (
      <section className="bg-cream pt-32">
        <div className="container py-20">
          <Reveal className="mx-auto max-w-xl rounded-3xl bg-white p-10 text-center shadow-soft sm:p-14">
            <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand/10 text-brand">
              <Icon name="check" className="h-8 w-8" strokeWidth={2} />
            </span>
            <h1 className="mt-6 font-serif text-4xl font-semibold text-ink">Order received{form.name ? `, ${form.name.split(' ')[0]}` : ''}</h1>
            <p className="mt-4 text-muted">
              Thank you — your <span className="font-medium text-ink">{pkg.name}</span> request for{' '}
              <span className="font-medium text-ink">{pax} pax</span> is with our team. We’ll confirm
              availability and the final quote within one business day.
            </p>
            <p className="mt-3 text-sm text-muted">
              Need it sooner? Call <a href={contact.phoneHref} className="font-semibold text-brand">{contact.phone}</a>.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button onClick={() => setSubmitted(false)} variant="outline">Edit order</Button>
              <Button to="/menu" variant="primary" arrow>Browse more menus</Button>
            </div>
            <p className="mt-8 rounded-xl bg-linen px-4 py-3 text-xs text-muted">
              This is a preview ordering page. Connect it to your live order system to capture real bookings.
            </p>
          </Reveal>
        </div>
      </section>
    )
  }

  return (
    <>
      {/* ===== Product header ===== */}
      <section className="relative isolate overflow-hidden bg-ink pt-32 text-cream">
        <Img src={pkg.image} alt="" className="absolute inset-0 h-full w-full" imgClassName="opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/90 to-ink/60" />
        <div className="container relative pb-16 pt-10">
          <nav className="flex flex-wrap items-center gap-2 text-xs font-medium text-cream/55">
            <Link to="/" className="hover:text-cream">Home</Link>
            <Icon name="arrowRight" className="h-3.5 w-3.5" />
            <Link to="/menu" className="hover:text-cream">Menus</Link>
            <Icon name="arrowRight" className="h-3.5 w-3.5" />
            <span className="text-brand-light">{pkg.name}</span>
          </nav>

          <div className="mt-8 grid items-end gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div className="animate-fade-up">
              <span className="eyebrow text-brand-light">{pkg.type}</span>
              <h1 className="mt-4 font-serif text-5xl font-semibold leading-[1.02] sm:text-6xl">{pkg.name}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-cream/75">{pkg.intro}</p>

              <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
                <div>
                  <span className="font-serif text-4xl font-semibold text-brand-light">{sgd(pkg.pricePax)}</span>
                  <span className="text-cream/70"> /pax</span>
                  <span className="ml-2 text-sm text-cream/50">(w/GST {sgd(pkg.pricePaxGst)})</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Chip dark>Min. {pkg.minPax} pax</Chip>
                  <Chip dark>{pkg.coursesLabel}</Chip>
                  <Chip dark>Halal certified</Chip>
                </div>
              </div>

              <div className="mt-7 flex items-center gap-4">
                {certBadges.map((b) => (
                  <span key={b.name} className="rounded-md bg-cream px-2.5 py-1.5">
                    <img src={b.src} alt={b.name} className="h-7 w-auto object-contain" />
                  </span>
                ))}
              </div>
            </div>

            <Reveal className="hidden lg:block">
              <div className="overflow-hidden rounded-2xl shadow-lift">
                <Img src={pkg.image} alt={pkg.name} className="aspect-[4/3] w-full" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Mock notice ===== */}
      <div className="border-b border-brand/15 bg-brand-soft/50">
        <div className="container flex items-center justify-center gap-2 py-2.5 text-center text-xs text-brand-dark">
          <Icon name="sparkle" className="h-4 w-4" />
          Preview ordering page — your team can connect this form to the live order system.
        </div>
      </div>

      {/* ===== Order builder + form ===== */}
      <form onSubmit={onSubmit} className="bg-cream pb-28 pt-16 sm:pt-20 lg:pb-20">
        <div className="container grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-start">
          {/* LEFT — selection + event details */}
          <div className="space-y-12">
            <div>
              <span className="eyebrow">Step 1 — Build your buffet</span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">Choose one dish per course</h2>
              <div className="mt-8 space-y-7">
                {pkg.courses.map((course, ci) => (
                  <Reveal key={course.key} delay={(ci % 3) * 60} className="rounded-2xl border border-ink/10 bg-white p-5 shadow-soft sm:p-6">
                    <div className="flex items-baseline gap-3">
                      <span className="font-serif text-lg font-semibold text-brand">{String(ci + 1).padStart(2, '0')}</span>
                      <h3 className="font-serif text-xl font-semibold text-ink">{course.name}</h3>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2.5">
                      {course.options.map((opt, oi) => {
                        const active = picks[course.key] === oi
                        return (
                          <label
                            key={opt}
                            className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition ${
                              active
                                ? 'border-brand bg-brand text-cream shadow-sm'
                                : 'border-ink/15 bg-cream/40 text-ink hover:border-brand/50'
                            }`}
                          >
                            <input
                              type="radio"
                              name={course.key}
                              className="sr-only"
                              checked={active}
                              onChange={() => setPicks((p) => ({ ...p, [course.key]: oi }))}
                            />
                            {opt}
                          </label>
                        )
                      })}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Event details */}
            <div>
              <span className="eyebrow">Step 2 — Your event details</span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">Where & when</h2>
              <div className="mt-8 grid gap-5 rounded-2xl border border-ink/10 bg-white p-6 shadow-soft sm:grid-cols-2 sm:p-8">
                <div>
                  <label className={label}>Full name</label>
                  <input className={field} value={form.name} onChange={set('name')} placeholder="Your name" required />
                </div>
                <div>
                  <label className={label}>Email</label>
                  <input type="email" className={field} value={form.email} onChange={set('email')} placeholder="you@example.com" required />
                </div>
                <div>
                  <label className={label}>Phone</label>
                  <input className={field} value={form.phone} onChange={set('phone')} placeholder="(65) 0000 0000" required />
                </div>
                <div>
                  <label className={label}>Event date</label>
                  <input type="date" className={field} value={form.date} onChange={set('date')} required />
                </div>
                <div>
                  <label className={label}>Delivery time</label>
                  <input type="time" className={field} value={form.time} onChange={set('time')} required />
                </div>
                <div>
                  <label className={label}>Guests (pax)</label>
                  <input type="number" min={pkg.minPax} className={field} value={form.pax} onChange={set('pax')} required />
                </div>
                <div className="sm:col-span-2">
                  <label className={label}>Delivery address</label>
                  <input className={field} value={form.address} onChange={set('address')} placeholder="Block, street, unit, postal code" required />
                </div>
                <div className="sm:col-span-2">
                  <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-ink/15 bg-cream/40 px-4 py-3.5 transition hover:border-brand/40">
                    <input
                      type="checkbox"
                      checked={form.noLift}
                      onChange={toggle('noLift')}
                      className="mt-0.5 h-5 w-5 shrink-0 accent-[#8E2420]"
                    />
                    <span className="text-sm text-ink">
                      <span className="font-medium">No lift access (walk-up delivery)</span>
                      <span className="mt-0.5 block text-xs text-muted">
                        A surcharge of S$65.40 (incl. GST) per level applies.
                      </span>
                    </span>
                  </label>
                  {form.noLift && (
                    <div className="mt-3">
                      <label className={label}>Number of levels to walk up</label>
                      <input
                        type="number"
                        min="1"
                        className={`${field} sm:max-w-[12rem]`}
                        value={form.levels}
                        onChange={set('levels')}
                      />
                    </div>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <label className={label}>Notes (dietary, setup, requests)</label>
                  <textarea rows={3} className={field} value={form.notes} onChange={set('notes')} placeholder="Anything we should know?" />
                </div>
              </div>
            </div>

            {/* Inclusions */}
            <div>
              <span className="eyebrow">What’s included</span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">Every order comes with</h2>
              <ul className="mt-7 grid gap-4 sm:grid-cols-2">
                {pkg.inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-3 rounded-xl border border-ink/10 bg-white p-4">
                    <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                    <span className="text-sm leading-relaxed text-ink">{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Delivery & terms */}
            <div>
              <span className="eyebrow">Delivery & terms</span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-ink sm:text-4xl">Good to know</h2>
              <div className="mt-7 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
                <div className="space-y-4 rounded-2xl border border-ink/10 bg-white p-6 text-sm text-muted">
                  <Term label="Delivery & setup" value={pkg.delivery.base} />
                  {pkg.delivery.surcharges.map((s) => (
                    <Term key={s.area} label={s.area} value={s.fee} />
                  ))}
                  <Term label="Consumption" value={pkg.delivery.consumption} />
                  <Term label="Lead time" value={pkg.delivery.lead} />
                  <Term label="Payment" value={pkg.delivery.payment} />
                  <div className="border-t border-ink/10 pt-4">
                    <p className="font-semibold uppercase tracking-wide text-ink/70">Cancellation</p>
                    <ul className="mt-2 space-y-1">
                      {pkg.delivery.cancellation.map((c) => (
                        <li key={c} className="flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-brand" /> {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="flex flex-col items-center justify-center rounded-2xl border border-ink/10 bg-white p-6 text-center">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">Pay via PayNow</p>
                  <Img src={pkg.delivery.paynowQr} alt="PayNow QR" className="mt-3 h-40 w-40 rounded-lg" imgClassName="object-contain" />
                  <p className="mt-3 text-xs text-muted">UEN 200001078K</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — sticky summary */}
          <aside className="lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-lift">
              <div className="bg-ink px-6 py-5 text-cream">
                <p className="text-xs uppercase tracking-widest text-brand-light">Order summary</p>
                <p className="mt-1 font-serif text-2xl font-semibold">{pkg.name}</p>
              </div>
              <div className="max-h-64 overflow-auto px-6 py-4">
                <ul className="space-y-2.5 text-sm">
                  {summary.map((s) => (
                    <li key={s.course} className="flex items-start justify-between gap-3">
                      <span className="text-muted">{s.course}</span>
                      <span className="text-right font-medium text-ink">{s.dish}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-4 border-t border-ink/10 px-6 py-5">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-ink">Guests (pax)</label>
                  <input
                    type="number"
                    min={pkg.minPax}
                    value={form.pax}
                    onChange={set('pax')}
                    className="w-24 rounded-lg border border-ink/15 bg-cream/50 px-3 py-2 text-right text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
                  />
                </div>
                {!meetsMin && (
                  <p className="text-xs text-brand">Minimum order is {pkg.minPax} pax.</p>
                )}
                <div className="space-y-1.5 border-t border-ink/10 pt-4 text-sm">
                  <Row k={`Buffet · ${sgd(pkg.pricePaxGst)} × ${pax}`} v={sgd(subtotalGst)} />
                  <Row k="Delivery & setup" v={sgd(deliveryBase)} muted />
                  {form.noLift && <Row k={`No-lift access · ${levels} lvl`} v={sgd(noLiftFee)} muted />}
                </div>
                <div className="flex items-end justify-between border-t border-ink/10 pt-4">
                  <span className="text-sm font-semibold text-ink">Estimated total</span>
                  <span className="font-serif text-3xl font-semibold text-brand">{sgd(grandTotal)}</span>
                </div>
                <button type="submit" disabled={!meetsMin} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50">
                  Submit order
                  <Icon name="arrowRight" className="h-4 w-4" />
                </button>
                <p className="text-center text-xs text-muted">
                  Prices include 9% GST. No payment taken now — we’ll confirm your quote first.
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* Mobile sticky submit bar */}
        <div
          className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-white/95 px-4 pt-3 shadow-[0_-10px_30px_-12px_rgba(0,0,0,0.3)] backdrop-blur lg:hidden"
          style={{ paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))' }}
        >
          <div className="flex items-center justify-between gap-4">
            <div className="leading-tight">
              <p className="text-[0.62rem] uppercase tracking-wider text-muted">Estimated total</p>
              <p className="font-serif text-xl font-semibold text-brand">{sgd(grandTotal)}</p>
            </div>
            <button
              type="submit"
              disabled={!meetsMin}
              className="btn-primary flex-1 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Submit order
              <Icon name="arrowRight" className="h-4 w-4" />
            </button>
          </div>
          {!meetsMin && (
            <p className="mt-1.5 text-center text-[0.7rem] text-brand">Minimum {pkg.minPax} pax required</p>
          )}
        </div>
      </form>
    </>
  )
}

function Chip({ children, dark }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-medium ${dark ? 'bg-cream/10 text-cream/90 ring-1 ring-cream/20' : 'bg-brand-soft text-brand-dark'}`}>
      {children}
    </span>
  )
}
function Term({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="font-medium text-ink/70">{label}</span>
      <span className="text-right">{value}</span>
    </div>
  )
}
function Row({ k, v, muted }) {
  return (
    <div className="flex items-center justify-between">
      <span className={muted ? 'text-muted' : 'text-ink'}>{k}</span>
      <span className={muted ? 'text-muted' : 'font-medium text-ink'}>{v}</span>
    </div>
  )
}
