import { useState } from 'react'
import { Section, SectionHeading } from '../components/Section.jsx'
import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import Icon from '../components/Icon.jsx'
import { company, contact, social, services, images } from '../data/content.js'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  eventType: '',
  eventDate: '',
  guests: '',
  message: '',
}

const inputClass =
  'w-full rounded-lg border border-ink/15 bg-cream/40 px-4 py-3 text-ink placeholder:text-muted/60 outline-none transition-colors duration-200 focus:border-brand focus:ring-2 focus:ring-brand/30'
const labelClass = 'mb-2 block text-xs font-semibold uppercase tracking-wide text-muted'

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const update = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleReset = () => {
    setForm(initialForm)
    setSubmitted(false)
  }

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let’s plan your event"
        intro="Tell us about your occasion and we’ll craft a menu and quote made just for you. Have a question? We’re always happy to help — no obligation."
        image={images.table}
        crumb="Contact"
      />

      {/* ============== ENQUIRY + DETAILS ============== */}
      <Section tone="cream">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          {/* ---- LEFT: enquiry form ---- */}
          <Reveal>
            <div className="rounded-2xl bg-white p-7 shadow-soft sm:p-9">
              {submitted ? (
                <div className="flex min-h-[34rem] flex-col items-center justify-center text-center">
                  <span className="grid h-20 w-20 place-items-center rounded-full bg-brand/15 text-brand-dark">
                    <Icon name="check" className="h-9 w-9" strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-7 font-serif text-3xl font-semibold text-ink sm:text-4xl">
                    Thank you{form.name ? `, ${form.name.split(' ')[0]}` : ''}
                  </h3>
                  <p className="mt-4 max-w-sm text-lg leading-relaxed text-muted">
                    Your enquiry is on its way to our team. We’ll be in touch within one business
                    day to plan the details.
                  </p>
                  <p className="mt-6 text-sm text-muted">
                    Need us sooner? Call{' '}
                    <a
                      href={contact.phoneHref}
                      className="link-underline font-medium text-brand-dark"
                    >
                      {contact.phone}
                    </a>
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="btn-outline group mt-9"
                  >
                    <span>Send another enquiry</span>
                  </button>
                </div>
              ) : (
                <>
                  <span className="eyebrow">Request a quote</span>
                  <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                    Tell us about your occasion
                  </h2>
                  <p className="mt-3 text-muted">
                    Share a few details and we’ll get back to you with a tailored proposal.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className={labelClass}>
                          Name
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          autoComplete="name"
                          value={form.name}
                          onChange={update('name')}
                          placeholder="Your full name"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className={labelClass}>
                          Email
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          autoComplete="email"
                          value={form.email}
                          onChange={update('email')}
                          placeholder="you@example.com"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="phone" className={labelClass}>
                          Phone
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          autoComplete="tel"
                          value={form.phone}
                          onChange={update('phone')}
                          placeholder="(65) 0000 0000"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="eventType" className={labelClass}>
                          Event Type
                        </label>
                        <select
                          id="eventType"
                          value={form.eventType}
                          onChange={update('eventType')}
                          className={`${inputClass} appearance-none bg-[length:1.1rem] bg-[right_1rem_center] bg-no-repeat pr-10`}
                          style={{
                            backgroundImage:
                              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%236F6A5E' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
                          }}
                        >
                          <option value="">Select an occasion</option>
                          {services.map((s) => (
                            <option key={s.slug} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                          <option value="Other">Something else</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="eventDate" className={labelClass}>
                          Event Date
                        </label>
                        <input
                          id="eventDate"
                          type="date"
                          value={form.eventDate}
                          onChange={update('eventDate')}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="guests" className={labelClass}>
                          Guests / Pax
                        </label>
                        <input
                          id="guests"
                          type="number"
                          min="1"
                          value={form.guests}
                          onChange={update('guests')}
                          placeholder="e.g. 80"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className={labelClass}>
                        Message
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        value={form.message}
                        onChange={update('message')}
                        placeholder="Tell us about your venue, theme, dietary needs or budget…"
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    <button type="submit" className="btn-primary group w-full">
                      <span>Send enquiry</span>
                      <Icon
                        name="arrowRight"
                        className="h-4 w-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
                      />
                    </button>

                    <p className="text-center text-xs leading-relaxed text-muted">
                      We typically reply within one business day. Your details stay private.
                    </p>
                  </form>
                </>
              )}
            </div>
          </Reveal>

          {/* ---- RIGHT: contact details ---- */}
          <div className="lg:pt-4">
            <SectionHeading
              eyebrow="Reach us"
              title="We’re here to help"
              intro="Drop by our kitchen, call us, or send a message — whatever’s easiest for you."
            />

            <div className="mt-9 space-y-4">
              {[
                {
                  icon: 'mapPin',
                  label: 'Visit us',
                  value: contact.address,
                  href: contact.mapsHref,
                  external: true,
                },
                {
                  icon: 'phone',
                  label: 'Call us',
                  value: contact.phone,
                  href: contact.phoneHref,
                },
                {
                  icon: 'sparkle',
                  label: 'WhatsApp',
                  value: contact.whatsapp,
                  href: contact.whatsappHref,
                  external: true,
                },
                {
                  icon: 'mail',
                  label: 'Email us',
                  value: contact.email,
                  href: contact.emailHref,
                },
              ].map((item, i) => (
                <Reveal key={item.label} delay={i * 70}>
                  <a
                    href={item.href}
                    {...(item.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="group flex items-start gap-4 rounded-xl border border-ink/10 bg-white/70 p-5 transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-soft"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand/15 text-brand-dark transition-colors group-hover:bg-brand/25">
                      <Icon name={item.icon} className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                        {item.label}
                      </p>
                      <p className="mt-1 font-medium leading-relaxed text-ink">{item.value}</p>
                    </div>
                  </a>
                </Reveal>
              ))}

              {/* Opening hours */}
              <Reveal delay={4 * 70}>
                <div className="rounded-xl border border-ink/10 bg-white/70 p-6">
                  <div className="flex items-center gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand/15 text-brand-dark">
                      <Icon name="clock" className="h-5 w-5" />
                    </span>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      Opening hours
                    </p>
                  </div>
                  <dl className="mt-5 space-y-3">
                    {contact.hours.map((h) => (
                      <div
                        key={h.day}
                        className="flex items-baseline justify-between gap-4 border-t border-ink/10 pt-3 first:border-t-0 first:pt-0"
                      >
                        <dt className="text-sm text-muted">{h.day}</dt>
                        <dd className="font-medium text-ink">{h.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            </div>

            {/* Social */}
            <Reveal delay={5 * 70} className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                Follow {company.shortName}
              </p>
              <div className="mt-4 flex items-center gap-3">
                {social.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.name}
                    className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 text-ink transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-ink"
                  >
                    <Icon name={s.icon} className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* ============== MAP ============== */}
      <Section tone="white" container={false} className="!py-0">
        <div className="container pb-12 pt-20 sm:pt-24 lg:pt-28">
          <SectionHeading
            align="center"
            eyebrow="Find us"
            title="Our central kitchen"
            intro={`${contact.addressShort}, ${contact.postal}`}
          />
        </div>
        <Reveal>
          <div className="overflow-hidden border-y border-ink/10">
            <iframe
              title="Map to International Catering"
              src="https://www.google.com/maps?q=KA+Food+Link+171+Kampong+Ampat+Singapore+368330&output=embed"
              className="block h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </Section>
    </>
  )
}
