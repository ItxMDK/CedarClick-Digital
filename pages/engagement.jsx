import Link from 'next/link'
import { ArrowUpRight, Check, Clock3, Layers, Repeat, ShieldCheck } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import CTASection from '../components/CTASection'
import FaqList from '../components/FaqList'
import { Eyebrow, Reveal, SectionHeading } from '../components/ui'
import { engagementFaqs } from '../data/site'
import { photos } from '../data/images'

const models = [
  {
    icon: Clock3,
    name: 'Focused sprint',
    cadence: 'Defined scope',
    description:
      'One clear outcome with a finish line: an audit, a strategy sprint, a landing page system, a launch campaign or a search visibility reset. Best when the decision is specific and time-sensitive.',
    includes: [
      'Written scope and acceptance criteria',
      'A named senior lead',
      'Weekly working sessions',
      'Documented handover and next-step plan',
    ],
    cta: 'Scope a sprint',
  },
  {
    icon: Repeat,
    name: 'Monthly partnership',
    cadence: 'Rolling programme',
    description:
      'A standing team for continuous search, paid media, content, social or lifecycle work. Best when growth is a programme rather than a one-off project, and the channel mix will evolve.',
    includes: [
      'Dedicated senior team',
      'Monthly planning and performance review',
      'Priority scheduling and response',
      'Flexible channel mix as evidence changes',
    ],
    cta: 'Discuss a partnership',
    featured: true,
  },
  {
    icon: Layers,
    name: 'Embedded growth team',
    cadence: 'Quarterly',
    description:
      'We join your team inside your tools and rituals, leading a channel or the whole marketing function. Best for funded teams that need senior capacity without a long hiring cycle.',
    includes: [
      'Works in your stack and rituals',
      'Knowledge transfer built in',
      'Flexible composition across disciplines',
      'Quarterly outcomes review',
    ],
    cta: 'Discuss an embedded team',
  },
]

const proposalIncludes = [
  'The business goal and the constraint we believe is holding it back.',
  'The channels and services we recommend — and the ones we would leave alone for now.',
  'A 90-day plan with priorities, owners and review cadence.',
  'The team, the time commitment and the assumptions we are making.',
  'A clear investment figure and what would change it.',
  'How success will be measured, including the baseline.',
]

const factors = [
  {
    title: 'Scope and number of channels',
    description: 'One channel with a focused goal is a different engagement from a multi-market, full-funnel programme. We scope the work honestly rather than hiding complexity in a low headline number.',
  },
  {
    title: 'Market and competition',
    description: 'A crowded category with expensive clicks requires more content, creative and authority work than a niche where you can win quickly. We assess this before proposing a plan.',
  },
  {
    title: 'Data and tracking readiness',
    description: 'If the measurement foundation is broken, fixing it comes first. We would rather include that work than optimise against numbers we do not trust.',
  },
  {
    title: 'Speed and internal capacity',
    description: 'A genuinely urgent deadline can be met by resequencing the team. It costs more because other work moves. We will always offer a standard-speed alternative.',
  },
]

export default function EngagementPage() {
  return (
    <>
      <Seo
        title="Engagement Models & Pricing Approach"
        description="How Cedar Click scopes marketing engagements: focused sprints, monthly partnerships and embedded teams. No public price list — a written plan and investment figure come after a short diagnostic."
      />

      <PageHero
        eyebrow="Engagement"
        title="Scope first. Price second."
        description="We do not publish a price list because a fixed number before diagnosis would be either wrong or dishonest. Instead, we scope the outcome, agree the plan and give you a clear written investment figure before any work begins."
        breadcrumbs={[{ label: 'Engagement' }]}
        image={photos.desk}
        actions={
          <>
            <Link href="/contact" className="btn btn-primary">
              Request a proposal
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href="/services" className="btn btn-outline">
              Browse services
            </Link>
          </>
        }
        aside={
          <div className="rounded-3xl border border-line bg-white p-6 shadow-soft">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">Our commitment</p>
            <ul className="mt-4 space-y-3">
              {[
                'A written scope before any invoice.',
                'No hourly billing or timesheet theatre.',
                'A named senior lead on every engagement.',
                'You own the accounts, data and work.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <section className="section">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Engagement models"
              title="Three ways to work together."
              description="The shape of the engagement should follow the problem, not a billing template. Most clients start with a sprint or a focused partnership and expand when the evidence supports it."
              align="center"
            />
          </Reveal>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {models.map((model, index) => {
              const Icon = model.icon
              return (
                <Reveal key={model.name} delay={index * 60} className="h-full">
                  <div
                    className={`relative flex h-full flex-col rounded-4xl border p-7 sm:p-8 ${
                      model.featured
                        ? 'border-brand-800 bg-brand-950 text-cream shadow-lift'
                        : 'border-line bg-white'
                    }`}
                  >
                    {model.featured ? (
                      <span className="absolute -top-3 left-7 rounded-full bg-amber-400 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-950">
                        Most common
                      </span>
                    ) : null}
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${
                        model.featured
                          ? 'bg-white/10 text-amber-300 ring-white/15'
                          : 'bg-brand-50 text-brand-700 ring-brand-100'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h2 className={`mt-6 font-display text-xl font-semibold ${model.featured ? 'text-cream' : 'text-ink'}`}>
                      {model.name}
                    </h2>
                    <p className={`mt-1 text-[11px] font-bold uppercase tracking-[0.16em] ${model.featured ? 'text-brand-200/70' : 'text-muted'}`}>
                      {model.cadence}
                    </p>
                    <p className={`mt-4 text-sm leading-relaxed ${model.featured ? 'text-brand-100/75' : 'text-muted'}`}>
                      {model.description}
                    </p>
                    <ul className={`mt-6 flex-1 space-y-2.5 border-t pt-5 ${model.featured ? 'border-white/10' : 'border-line'}`}>
                      {model.includes.map((item) => (
                        <li
                          key={item}
                          className={`flex items-start gap-2.5 text-sm ${model.featured ? 'text-brand-100/80' : 'text-ink-soft'}`}
                        >
                          <Check className={`mt-0.5 h-4 w-4 shrink-0 ${model.featured ? 'text-amber-300' : 'text-brand-500'}`} aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <Link href="/contact" className={`btn mt-7 w-full ${model.featured ? 'btn-amber' : 'btn-primary'}`}>
                      {model.cta}
                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-white">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow>What you receive</Eyebrow>
                <h2 className="display-md mt-4">A proposal you can actually evaluate.</h2>
                <p className="lede mt-5">
                  Not a 40-slide capabilities deck. A short document that tells you what we believe, what we would do, who would do it and what it costs.
                </p>
                <div className="mt-8 rounded-3xl border border-line bg-cream-soft p-6">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="h-5 w-5 text-brand-600" aria-hidden="true" />
                    <p className="text-sm font-bold text-ink">No obligation, no follow-up sequence</p>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    If the proposal is not right, say so. We would rather lose a project than start one with mismatched expectations.
                  </p>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-line bg-cream-soft p-7 sm:p-8">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">Every proposal includes</p>
                <ul className="mt-5 space-y-3.5">
                  {proposalIncludes.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-700 text-white">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow>What shapes the investment</Eyebrow>
                <h2 className="display-md mt-4">We scope the work, not the hours.</h2>
                <p className="lede mt-5">
                  Hourly billing rewards slowness and punishes efficiency. Instead, we scope the outcome and price the work. Four things affect the investment most.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <div className="space-y-3">
                {factors.map((factor, index) => (
                  <Reveal key={factor.title} delay={index * 50}>
                    <div className="flex gap-4 rounded-2xl border border-line bg-white p-5">
                      <span className="font-mono text-xs font-semibold text-brand-300">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-semibold text-ink">{factor.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{factor.description}</p>
                      </div>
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
                  title="Engagement, answered plainly."
                  description="If something is still unclear, ask before you commit. That is what the first call is for."
                />
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Reveal>
                <FaqList items={engagementFaqs} />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="A real proposal"
        title="Tell us the outcome. We will scope the path."
        description="A written proposal usually takes three to five working days after a short diagnostic call. No obligation, no follow-up sequence."
        primary={{ label: 'Request a proposal', href: '/contact' }}
        secondary={{ label: 'See how we work', href: '/process' }}
      />
    </>
  )
}
