import Link from 'next/link'
import { ArrowUpRight, Clock3, Mail, MapPin, MessageSquare, Phone } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import ContactForm from '../components/ContactForm'
import CoverImage from '../components/CoverImage'
import FaqList from '../components/FaqList'
import { Eyebrow, Reveal, SectionHeading } from '../components/ui'
import { contactFaqs, site } from '../data/site'
import { photos } from '../data/images'

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Contact Cedar Click — Request a Consultation"
        description="Talk to Cedar Click about SEO, AEO, GEO, paid media, content, social, web or a full growth programme. A senior lead replies within one business day."
        pageType="ContactPage"
      />

      <PageHero
        eyebrow="Contact"
        title="Tell us what needs to grow."
        description="A new channel, a campaign that is not working, a search visibility problem, a website that leaks conversions — describe it in plain language. You do not need a formal brief to have a useful first conversation."
        breadcrumbs={[{ label: 'Contact' }]}
        aside={
          <div className="overflow-hidden rounded-3xl bg-brand-950 p-6 text-cream shadow-soft">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-200/70">
              <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
              Response time
            </div>
            <p className="mt-3 font-display text-3xl font-semibold leading-tight text-cream">
              One business day.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-brand-100/65">
              Every serious enquiry gets a reply from a senior member of the team — not an auto-responder.
            </p>
            <div className="mt-5 border-t border-white/10 pt-4 text-xs text-brand-100/60">
              {site.hours}
            </div>
          </div>
        }
      />

      <section className="section">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <Reveal>
                <ContactForm />
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={80}>
                <div className="space-y-5">
                  <div className="rounded-3xl border border-line bg-white p-6 sm:p-7">
                    <h2 className="font-display text-xl font-semibold text-ink">Direct lines</h2>
                    <div className="mt-5 space-y-4">
                      <a href={`mailto:${site.email}`} className="group flex items-start gap-3.5">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                          <Mail className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-muted">Email</span>
                          <span className="mt-0.5 block text-sm font-semibold text-ink transition-colors group-hover:text-brand-700">
                            {site.email}
                          </span>
                        </span>
                      </a>

                      {site.phone ? (
                        <a href={`tel:${site.phoneHref}`} className="group flex items-start gap-3.5">
                          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                            <Phone className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span>
                            <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-muted">Phone</span>
                            <span className="mt-0.5 block text-sm font-semibold text-ink transition-colors group-hover:text-brand-700">
                              {site.phone}
                            </span>
                          </span>
                        </a>
                      ) : null}

                      <div className="flex items-start gap-3.5">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                          <MapPin className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-muted">Coverage</span>
                          <span className="mt-0.5 block text-sm font-semibold text-ink">{site.address}</span>
                          <span className="block text-xs text-muted">Meetings scheduled around your time zone</span>
                        </span>
                      </div>

                      <div className="flex items-start gap-3.5">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                          <Clock3 className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-muted">Hours</span>
                          <span className="mt-0.5 block text-sm font-semibold text-ink">{site.hours}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-3xl border border-line bg-cream-soft p-6 sm:p-7">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-amber-600 ring-1 ring-amber-200">
                      <MessageSquare className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h2 className="mt-4 font-display text-lg font-semibold text-ink">What happens next?</h2>
                    <ol className="mt-3 space-y-3">
                      {[
                        'We read the enquiry properly and reply within one business day.',
                        'If it looks like a fit, we book a 30-minute call with a practice lead.',
                        'You receive a short written plan with scope, priorities and the proposed team.',
                      ].map((step, index) => (
                        <li key={step} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-700 font-mono text-[10px] font-bold text-white">
                            {index + 1}
                          </span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="rounded-3xl border border-line bg-white p-6 sm:p-7">
                    <h2 className="font-display text-lg font-semibold text-ink">How we handle your details</h2>
                    <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
                      <li>The form submits over HTTPS to Cedar Click’s own server endpoint, which validates and delivers it by email.</li>
                      <li>We use your details only to reply to this enquiry. We do not sell or share them for marketing.</li>
                      <li>Our email delivery provider processes the message on our behalf. Read the <Link href="/privacy" className="font-semibold text-brand-700 underline underline-offset-2">privacy policy</Link>.</li>
                    </ul>
                  </div>

                  <CoverImage
                    src={photos.contact.src}
                    alt={photos.contact.alt}
                    className="aspect-[4/3] rounded-3xl border border-line"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />

                  {site.socials.length ? (
                    <div className="rounded-3xl border border-line bg-white p-6 sm:p-7">
                      <h2 className="font-display text-lg font-semibold text-ink">Follow the agency</h2>
                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                        {site.socials.map((social) => (
                          <a
                            key={social.label}
                            href={social.href}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft transition-colors hover:text-brand-700"
                          >
                            {social.label}
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-white">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <Eyebrow>Before you write</Eyebrow>
                <SectionHeading
                  title="Quick answers."
                  description="A few things that may save you an email."
                  className="mt-4"
                />
                <Link href="/faq" className="btn btn-outline mt-6">
                  All FAQs
                </Link>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Reveal>
                <FaqList items={contactFaqs} />
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
