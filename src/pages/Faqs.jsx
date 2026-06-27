import { Section, SectionHeading } from '../components/Section.jsx'
import PageHero from '../components/PageHero.jsx'
import Accordion from '../components/Accordion.jsx'
import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import Icon from '../components/Icon.jsx'
import CTASection from '../components/CTASection.jsx'
import { images, contact, faqs, promises } from '../data/content.js'

export default function Faqs() {
  return (
    <>
      {/* ============== HERO ============== */}
      <PageHero
        eyebrow="Help & FAQs"
        title="Questions, answered"
        intro="Quick, honest answers about Halal certification, ordering, delivery, dietary needs and more — so planning your event feels effortless from the very first enquiry."
        image={images.service}
        crumb="FAQs"
      />

      {/* ============== MAIN — STICKY ASIDE + ACCORDION ============== */}
      <Section tone="cream">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* LEFT — sticky heading + contact card */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Good to know"
              title="Everything you need before you book"
              intro="We’ve gathered the questions our clients ask most. If something isn’t covered here, our team is only a call or message away."
            />

            <Reveal className="mt-9 rounded-2xl border border-ink/10 bg-white p-7 shadow-soft sm:p-8">
              <h3 className="font-serif text-2xl font-semibold text-ink">Still have questions?</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Speak with a real person — we’re happy to talk through dates, headcounts and budgets.
              </p>

              <div className="mt-6 flex flex-col gap-4">
                <a
                  href={contact.phoneHref}
                  className="group flex items-center gap-4 rounded-xl border border-ink/10 bg-cream/60 p-4 transition-colors hover:border-brand/50 hover:bg-brand/5"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand/15 text-brand-dark transition-colors group-hover:bg-brand group-hover:text-ink">
                    <Icon name="phone" className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-widest text-muted">
                      Call us
                    </span>
                    <span className="block font-serif text-lg text-ink">{contact.phone}</span>
                  </span>
                </a>

                <a
                  href={contact.emailHref}
                  className="group flex items-center gap-4 rounded-xl border border-ink/10 bg-cream/60 p-4 transition-colors hover:border-brand/50 hover:bg-brand/5"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand/15 text-brand-dark transition-colors group-hover:bg-brand group-hover:text-ink">
                    <Icon name="mail" className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-widest text-muted">
                      Email us
                    </span>
                    <span className="block font-serif text-lg text-ink">{contact.email}</span>
                  </span>
                </a>
              </div>

              <div className="mt-7 flex items-center gap-2.5 text-sm text-muted">
                <Icon name="clock" className="h-4 w-4 text-brand-dark" />
                <span>{contact.hours[0].day}, {contact.hours[0].time}</span>
              </div>

              <div className="mt-7">
                <Button to="/contact" variant="primary" arrow className="w-full">
                  Request a Quote
                </Button>
              </div>
            </Reveal>
          </div>

          {/* RIGHT — accordion */}
          <Reveal delay={120}>
            <Accordion items={faqs} defaultOpen={0} />
          </Reveal>
        </div>
      </Section>

      {/* ============== REASSURANCE BAND ============== */}
      <Section tone="ink">
        <SectionHeading
          light
          align="center"
          eyebrow="Why hosts trust us"
          title="Care you can taste in every detail"
          intro="From our certified kitchen to our punctual crew, the things that matter most to you are exactly the things we hold ourselves to."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 90}
              className="flex flex-col rounded-2xl border border-cream/10 bg-cream/[0.04] p-7 backdrop-blur"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full bg-brand/15 text-brand-light">
                <Icon name={p.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-serif text-xl font-semibold text-cream">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/65">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ============== CTA ============== */}
      <CTASection
        eyebrow="We’re here to help"
        title="Didn’t find your answer?"
        text="Tell us about your occasion and we’ll reply with clear advice, a tailored menu and a transparent quote — no obligation."
      />
    </>
  )
}
