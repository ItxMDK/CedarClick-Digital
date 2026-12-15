import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import CTASection from '../components/CTASection'
import { Eyebrow, Reveal, SectionHeading } from '../components/ui'
import { commitments, principles, processSteps, values } from '../data/site'
import { photos } from '../data/images'

const differentiators = [
  {
    title: 'One visibility programme, not three silos',
    description:
      'SEO, AEO and GEO share foundations: crawlability, structure, entity clarity and evidence. Running them together avoids duplicated work and contradictory reporting.',
  },
  {
    title: 'Senior people, not a pitch team',
    description:
      'The person who audits the account stays accountable for the work. We keep the team compact so decisions do not disappear into a committee.',
  },
  {
    title: 'Measurement before spend',
    description:
      'If tracking is broken, we fix it before scaling. A beautiful report built on wrong numbers is worse than no report.',
  },
  {
    title: 'No invented proof',
    description:
      'We do not publish fake logos, testimonials or results. Verified case studies and references are shared with permission.',
  },
  {
    title: 'You own everything',
    description:
      'Ad accounts, analytics, content, code and data remain under your control. Access can be revoked at any time.',
  },
  {
    title: 'Built for international work',
    description:
      'Remote-first delivery, async-friendly communication and meetings scheduled around your time zone.',
  },
]

export default function WhyCedarClickPage() {
  return (
    <>
      <Seo
        title="Why Choose Cedar Click | Senior-Led Digital Marketing"
        description="Why businesses choose Cedar Click: senior-led delivery, one SEO/AEO/GEO visibility programme, measurement before spend, no invented proof and full account ownership."
      />

      <PageHero
        eyebrow="Why Cedar Click"
        title="A clearer way to buy marketing."
        description="Most agencies sell activity. We sell a diagnosis, a plan and a measurement standard — with senior people who stay accountable for the work."
        breadcrumbs={[{ label: 'Why Cedar Click' }]}
        image={photos.teamTable}
        actions={
          <>
            <Link href="/consultation" className="btn btn-primary">
              Request a consultation
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href="/work" className="btn btn-outline">
              See engagement models
            </Link>
          </>
        }
        aside={
          <div className="rounded-3xl border border-line bg-white p-6 shadow-soft">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">The short version</p>
            <ul className="mt-4 space-y-3">
              {[
                'Senior-led, remote-first delivery.',
                'SEO, AEO and GEO planned together.',
                'Measurement before scale.',
                'No invented proof or hostage accounts.',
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
              eyebrow="What is different"
              title="Six practical differences."
              description="Not claims about being the best. Specific choices that change how an engagement feels."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {differentiators.map((item, index) => (
              <Reveal key={item.title} delay={(index % 3) * 50} className="h-full">
                <div className="flex h-full flex-col rounded-3xl border border-line bg-white p-6">
                  <span className="font-mono text-xs font-semibold text-brand-400">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className="mt-3 font-display text-lg font-semibold text-ink">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-white">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow>How we work</Eyebrow>
                <h2 className="display-md mt-4">The process is the product.</h2>
                <p className="lede mt-5">
                  A clear diagnosis, a prioritised plan, visible execution and a monthly review against agreed measures.
                </p>
                <Link href="/process" className="btn btn-outline mt-7">
                  See the full process
                </Link>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <div className="space-y-3">
                {processSteps.map((step) => (
                  <Reveal key={step.number}>
                    <div className="flex gap-4 rounded-2xl border border-line bg-cream-soft p-5">
                      <span className="font-mono text-xs font-semibold text-brand-400">{step.number}</span>
                      <div>
                        <h3 className="font-display text-base font-semibold text-ink">{step.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{step.description}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Client experience"
              title="What you can hold us to."
              description="These standards apply to every engagement, regardless of size."
            />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {commitments.map((item, index) => (
              <Reveal key={item.title} delay={(index % 3) * 50} className="h-full">
                <div className="h-full rounded-3xl border border-line bg-white p-6">
                  <h3 className="font-display text-base font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-white">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <Eyebrow>Principles</Eyebrow>
              <h2 className="display-sm mt-3">The tie-breakers when a project gets difficult.</h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {principles.map((principle) => (
                  <div key={principle.title} className="rounded-2xl border border-line bg-cream-soft p-4">
                    <p className="text-sm font-bold text-ink">{principle.title}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-brand-950 p-7 text-cream">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-200/70">Values</p>
                <ul className="mt-4 space-y-3">
                  {values.map((value) => (
                    <li key={value.title} className="text-sm leading-relaxed text-brand-100/75">
                      <span className="font-bold text-cream">{value.title}.</span> {value.description}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Next step"
        title="Test the thinking before you commit."
        description="A short diagnostic call is enough to see whether we understand your problem and whether the chemistry works."
        primary={{ label: 'Request a consultation', href: '/consultation' }}
        secondary={{ label: 'Get a free website audit', href: '/website-audit' }}
      />
    </>
  )
}
