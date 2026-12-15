import Link from 'next/link'
import { ArrowUpRight, Check, Clock3 } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import LeadForm from '../components/LeadForm'
import CoverImage from '../components/CoverImage'
import CTASection from '../components/CTASection'
import FaqList from '../components/FaqList'
import { Eyebrow, Reveal, SectionHeading } from '../components/ui'
import { consultationFaqs, site } from '../data/site'
import { photos } from '../data/images'
import { faqNode } from '../lib/schema'

const expectations = [
  'A 30–45 minute conversation with a practice lead, not a salesperson.',
  'A short diagnostic of the goal, the funnel and the current constraint.',
  'An honest view of whether we are the right team.',
  'If we are not, a clear recommendation for what to do instead.',
]

const prepare = [
  'The business outcome you want to improve.',
  'What you have already tried, and what happened.',
  'Access to analytics or ad accounts, if available.',
  'Any deadline or internal constraint we should know about.',
]

export default function ConsultationPage() {
  return (
    <>
      <Seo
        title="Request a Digital Marketing Consultation"
        description="Request a consultation with Cedar Click. A 30–45 minute conversation with a practice lead to diagnose the business goal, funnel and constraint. No pitch deck, no obligation."
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [faqNode(consultationFaqs)],
          }),
        }}
      />

      <PageHero
        eyebrow="Consultation"
        title="A useful first conversation, not a pitch."
        description="Tell us what needs to grow and what is in the way. We will use the call to diagnose the constraint and decide whether a working relationship makes sense."
        breadcrumbs={[{ label: 'Request a consultation' }]}
        aside={
          <div className="rounded-3xl border border-line bg-white p-6 shadow-soft">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-muted">
              <Clock3 className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
              Response time
            </div>
            <p className="mt-3 font-display text-3xl font-semibold leading-tight text-brand-800">
              One business day.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Every serious enquiry gets a reply from a senior member of the team.
            </p>
            <a href={`mailto:${site.email}`} className="btn btn-primary mt-5 w-full">
              <span>{site.email}</span>
            </a>
          </div>
        }
      />

      <section className="section">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <Reveal>
                <LeadForm
                  defaultReason="Request a consultation"
                  messageLabel="What would you like to improve?"
                  messagePlaceholder="The business goal, what you have tried, and what is getting in the way."
                  submitLabel="Prepare consultation request"
                  trackingName="consultation_prepared"
                />
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={80}>
                <div className="space-y-5">
                  <div className="rounded-3xl border border-line bg-white p-6 sm:p-7">
                    <Eyebrow>What to expect</Eyebrow>
                    <ul className="mt-4 space-y-3">
                      {expectations.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-soft">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-3xl border border-line bg-cream-soft p-6 sm:p-7">
                    <Eyebrow>Helpful to prepare</Eyebrow>
                    <ul className="mt-4 space-y-3">
                      {prepare.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-muted">
                      Not ready for a call? You can{' '}
                      <Link href="/website-audit" className="font-semibold text-brand-700 underline underline-offset-2">
                        request a free website audit
                      </Link>{' '}
                      instead.
                    </p>
                  </div>

                  <CoverImage
                    src={photos.office.src}
                    alt={photos.office.alt}
                    className="aspect-[4/3] rounded-3xl border border-line"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-white">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <SectionHeading
                  eyebrow="Questions"
                  title="Before the call."
                  description="A few things clients usually want to know."
                  action={<Link href="/faq" className="link-arrow">All FAQs <ArrowUpRight aria-hidden="true" /></Link>}
                />
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Reveal>
                <FaqList items={consultationFaqs} />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Prefer to start with an audit?"
        title="See what your website is telling search engines."
        description="A free audit gives us something concrete to discuss: technical health, content gaps and tracking quality."
        primary={{ label: 'Request a free audit', href: '/website-audit' }}
        secondary={{ label: 'See engagement models', href: '/work' }}
      />
    </>
  )
}
