import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import CTASection from '../components/CTASection'
import FaqList from '../components/FaqList'
import { Eyebrow, Reveal, SectionHeading } from '../components/ui'
import { processFaqs, processSteps } from '../data/site'
import { photos } from '../data/images'

const habits = [
  {
    title: 'A weekly working session, not a monthly status call',
    description: 'You see the live campaign, the draft, the report or the test result. A working session forces honesty; a status update invites theatre.',
  },
  {
    title: 'One named lead, accountable throughout',
    description: 'The person who audits your account remains your lead through delivery. No hand-off to a junior team after signing.',
  },
  {
    title: 'Decisions written down, with reasons',
    description: 'Every meaningful choice goes into a shared decision log. Six months later, you will know why a channel was stopped or a budget moved.',
  },
  {
    title: 'Bad news early, not at the end of the quarter',
    description: 'If a channel is underperforming, we raise it while there is still time to change course. Surprises are a reporting failure.',
  },
]

const clientNeeds = [
  'A named decision-maker who can attend a 45-minute weekly or biweekly review.',
  'Access to the accounts, analytics and the people who understand the customer.',
  'Honest feedback on the work and the product, not polite silence.',
  'A willingness to stop doing something when the evidence says it is not working.',
]

export default function ProcessPage() {
  return (
    <>
      <Seo
        title="How We Work — Marketing Process"
        description="How Cedar Click delivers marketing: audit, strategy, execution and measurement — with weekly working sessions, a named lead and documented decisions. No black boxes."
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'HowTo',
            name: 'How Cedar Click runs a growth programme',
            description:
              'The four-step delivery rhythm used on Cedar Click engagements: discover and audit, strategy and plan, execute, then measure and scale.',
            step: processSteps.map((step, index) => ({
              '@type': 'HowToStep',
              position: index + 1,
              name: step.title,
              text: step.description,
            })),
          }),
        }}
      />

      <PageHero
        eyebrow="Process"
        title="A growth process you can see through."
        description="Most marketing stress comes from uncertainty, not hard work. Our process is designed to make progress visible and decisions explicit from the first week."
        breadcrumbs={[{ label: 'Process' }]}
        image={photos.workshop}
        actions={
          <Link href="/contact" className="btn btn-primary">
            Book a strategy call
            <ArrowUpRight aria-hidden="true" />
          </Link>
        }
        aside={
          <div className="grid grid-cols-2 gap-4 rounded-3xl border border-line bg-white p-6 shadow-soft">
            <div>
              <div className="font-display text-3xl font-semibold text-brand-800">2 wks</div>
              <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">to kickoff</div>
            </div>
            <div>
              <div className="font-display text-3xl font-semibold text-brand-800">Weekly</div>
              <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">working sessions</div>
            </div>
            <div>
              <div className="font-display text-3xl font-semibold text-brand-800">Monthly</div>
              <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">performance review</div>
            </div>
            <div>
              <div className="font-display text-3xl font-semibold text-brand-800">100%</div>
              <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">account ownership</div>
            </div>
          </div>
        }
      />

      <section className="section">
        <div className="shell space-y-5">
          {processSteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 50}>
              <div className="grid gap-8 rounded-4xl border border-line bg-white p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
                <div className="lg:col-span-4">
                  <div className="flex items-center justify-between lg:block">
                    <span className="font-display text-5xl font-semibold tracking-tight text-brand-100">
                      {step.number}
                    </span>
                    <span className="chip lg:mt-4">{step.duration}</span>
                  </div>
                  <h2 className="display-sm mt-4">{step.title}</h2>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-base leading-relaxed text-muted">{step.description}</p>
                </div>
                <div className="lg:col-span-3">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">You leave with</p>
                  <ul className="mt-3 space-y-2">
                    {step.deliverables.map((deliverable) => (
                      <li key={deliverable} className="flex items-start gap-2 text-sm text-ink-soft">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
                        {deliverable}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section border-y border-line bg-white">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="How we keep it calm"
              title="Four habits that remove the drama."
              description="Process diagrams are easy. These are the behaviours that make the diagram true in month seven, when everything gets difficult."
            />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {habits.map((habit, index) => (
              <Reveal key={habit.title} delay={index * 50} className="h-full">
                <div className="h-full rounded-3xl border border-line bg-cream-soft p-6 sm:p-7">
                  <span className="font-mono text-xs font-semibold text-brand-400">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-ink">{habit.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{habit.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow>Working together</Eyebrow>
                <h2 className="display-md mt-4">What we need from you.</h2>
                <p className="lede mt-5">
                  Great outcomes are a shared effort. We keep our side of the bargain small and specific; these four commitments are the other half.
                </p>
                <div className="mt-8 rounded-3xl border border-line bg-cream-soft p-6">
                  <p className="text-sm leading-relaxed text-ink-soft">
                    If any of these are impossible for your team, tell us at the start. We can usually adapt the process — but not if we discover the gap in month three.
                  </p>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <div className="space-y-3">
                {clientNeeds.map((need, index) => (
                  <Reveal key={need} delay={index * 50}>
                    <div className="flex items-start gap-3.5 rounded-2xl border border-line bg-white p-5">
                      <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <p className="text-sm leading-relaxed text-ink-soft">{need}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-cream">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <SectionHeading
                  eyebrow="Questions"
                  title="Still wondering about something?"
                  description="The first call is designed to answer these without a sales performance."
                />
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Reveal>
                <FaqList items={processFaqs} />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Start here"
        title="Bring us the problem. We will bring the process."
        description="A short call is enough for us to tell you whether we are the right team and what the first step would look like."
        primary={{ label: 'Book a strategy call', href: '/contact' }}
        secondary={{ label: 'How engagement works', href: '/engagement' }}
      />
    </>
  )
}
