import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import LogoMarquee from '../components/LogoMarquee'
import { PhotoStrip } from '../components/CoverImage'
import CTASection from '../components/CTASection'
import { ArrowLink, Eyebrow, Reveal, SectionHeading, Stat } from '../components/ui'
import ServiceIcon from '../components/ServiceIcon'
import { photos } from '../data/images'
import { practices, principles, site, stats, values } from '../data/site'
import { tone as getTone } from '../components/tones'

export default function AboutPage() {
  return (
    <>
      <Seo
        title="About Cedar Click — Digital Marketing Agency"
        description="Cedar Click is a remote-first digital marketing agency delivering SEO, AEO, GEO, paid media, content, social, web and analytics services to businesses worldwide."
        pageType="AboutPage"
      />

      <PageHero
        eyebrow="The agency"
        title="Small on purpose. Senior by design."
        description="Cedar Click is an independent digital marketing agency, not a network of freelancers behind a logo. The people who audit your account are the people who run it — and the people who answer when something needs fixing."
        breadcrumbs={[{ label: 'About' }]}
        actions={
          <>
            <Link href="/contact" className="btn btn-primary">
              Work with us
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href="/team" className="btn btn-outline">
              Our practice areas
            </Link>
          </>
        }
        aside={
          <div className="grid grid-cols-2 gap-4 rounded-3xl border border-line bg-white p-6 shadow-soft">
            {stats.map((stat) => (
              <Stat key={stat.label} value={stat.value} label={stat.label} />
            ))}
          </div>
        }
      />

      <section className="section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow>Our story</Eyebrow>
                <h2 className="display-md mt-4">Built around a simple frustration.</h2>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Reveal delay={80}>
                <div className="prose-article">
                  <p className="text-lg text-ink-soft sm:text-xl">
                    Too much agency work is expensive theatre. A polished pitch team wins the room, a junior team runs the account, and the strategy lives in a deck nobody opens after week two.
                  </p>
                  <p>
                    Cedar Click was built to do the opposite: a compact senior team, close to the client, accountable for the number. We keep the agency deliberately small so every engagement has a lead who knows the details and can make a decision without a committee.
                  </p>
                  <p>
                    Our team combines search, paid media, content, design, lifecycle and analytics. That mix matters. A lead-quality problem is rarely just a bidding problem, and a traffic problem is rarely solved by another blog post. The channels have to be planned together.
                  </p>
                  <p>
                    We are also deliberate about the new search landscape. Rankings, direct answers and AI citations are now three different surfaces, and most reporting still pretends they are one. We built our search visibility practice around measuring all three honestly.
                  </p>
                </div>

                <div className="mt-8 rounded-3xl border border-line bg-cream-soft p-6 sm:p-7">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">Agency principle</p>
                  <p className="mt-3 font-display text-lg italic leading-relaxed text-brand-800">
                    “Our job is not to look clever in the pitch. It is to make the number move after the launch party.”
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-white">
        <div className="shell">
          <Reveal>
            <PhotoStrip
              className="mb-14"
              images={[
                { ...photos.teamTable, caption: 'Working sessions, not status theatre' },
                { ...photos.workshop, caption: 'Strategy sprints with the people doing the work' },
                { ...photos.dashboard, caption: 'Measurement reviewed in the open' },
              ]}
            />
          </Reveal>
          <Reveal>
            <SectionHeading
              eyebrow="What we believe"
              title="Four rules we actually use."
              description="These are not wall posters. They are the tie-breakers when a campaign gets difficult."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 60} className="h-full">
                <div className="flex h-full gap-5 rounded-3xl border border-line bg-cream-soft p-6 sm:p-7">
                  <span className="font-display text-3xl font-semibold text-brand-200">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-ink">{value.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{value.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow>How we stay useful</Eyebrow>
                <h2 className="display-md mt-4">The team you meet is the team you get.</h2>
                <p className="lede mt-5">
                  We do not run a separate sales team. Discovery, strategy and delivery are handled by the same senior people, which keeps promises and reality in the same room.
                </p>
                <Link href="/process" className="btn btn-outline mt-8">
                  How we work
                </Link>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <div className="space-y-3">
                {principles.map((principle, index) => (
                  <Reveal key={principle.title} delay={index * 60}>
                    <div className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5">
                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                        <Check className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-base font-semibold text-ink">{principle.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{principle.description}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-brand-950 section">
        <div className="pointer-events-none absolute inset-0 line-grid opacity-10" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-brand-500/15 blur-3xl" aria-hidden="true" />
        <div className="shell relative grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Eyebrow light>How we are set up</Eyebrow>
            <h2 className="display-md mt-4 text-cream">A remote-first agency built for international work.</h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-brand-100/70">
              We work with clients worldwide, scheduling around their time zones and running an async-friendly process. Small enough to care about the detail, experienced enough to have seen the pattern before.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="chip-light">Remote-first</span>
              <span className="chip-light">Worldwide clients</span>
              <span className="chip-light">Flexible time zones</span>
            </div>
            <Link href="/global" className="link-arrow mt-6 text-amber-300 hover:text-amber-200">
              How we run international programmes
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-6 rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur">
              {stats.map((stat) => (
                <Stat key={stat.label} value={stat.value} label={stat.label} light />
              ))}
            </div>
          </div>
        </div>
      </section>

      <LogoMarquee />

      <section className="section">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Practice areas"
              title="Senior specialists, organised around the work."
              description="We do not publish invented biographies or credentials. These are the disciplines we staff, and the senior lead for each area is introduced during the proposal process."
              action={<ArrowLink href="/team">How the team is organised</ArrowLink>}
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {practices.slice(0, 3).map((practice, index) => {
              const t = getTone(practice.tone)
              return (
                <Reveal key={practice.title} delay={index * 60} className="h-full">
                  <div className="h-full rounded-3xl border border-line bg-white p-6">
                    <span className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ring-1 ${t.icon}`}>
                      <ServiceIcon name={practice.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-semibold text-ink">{practice.title}</h3>
                    <p className={`mt-1 text-xs font-bold uppercase tracking-[0.14em] ${t.text}`}>Practice area</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{practice.description}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-cream">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow>Facts &amp; standards</Eyebrow>
                <h2 className="display-md mt-4">How to verify who we are and what we publish.</h2>
                <p className="lede mt-5">
                  We do not publish invented team biographies, client logos, testimonials or performance claims. The facts below describe how the agency is organised, how our content is reviewed and how to contact us.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Reveal delay={80}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-line bg-white p-6">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">Entity</p>
                    <dl className="mt-3 space-y-2 text-sm">
                      <div className="flex justify-between gap-3"><dt className="text-muted">Name</dt><dd className="font-semibold text-ink">{site.legalName}</dd></div>
                      <div className="flex justify-between gap-3"><dt className="text-muted">Model</dt><dd className="font-semibold text-ink">Remote-first, independent</dd></div>
                      <div className="flex justify-between gap-3"><dt className="text-muted">Coverage</dt><dd className="font-semibold text-ink">Worldwide</dd></div>
                      <div className="flex justify-between gap-3"><dt className="text-muted">Services</dt><dd className="font-semibold text-ink">{stats[0].value} across 12 categories</dd></div>
                    </dl>
                  </div>
                  <div className="rounded-3xl border border-line bg-white p-6">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">Contact</p>
                    <dl className="mt-3 space-y-2 text-sm">
                      <div className="flex justify-between gap-3"><dt className="text-muted">Email</dt><dd className="font-semibold text-ink"><a href={`mailto:${site.email}`} className="underline underline-offset-2 hover:text-brand-700" data-track-location="about_page">{site.email}</a></dd></div>
                      <div className="flex justify-between gap-3"><dt className="text-muted">Reply time</dt><dd className="font-semibold text-ink">1 business day</dd></div>
                      <div className="flex justify-between gap-3"><dt className="text-muted">Hours</dt><dd className="font-semibold text-ink">Across time zones</dd></div>
                      <div className="flex justify-between gap-3"><dt className="text-muted">Phone</dt><dd className="font-semibold text-ink">Email first</dd></div>
                    </dl>
                  </div>
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <Link href="/authors/cedar-click" className="group rounded-3xl border border-line bg-white p-5 transition-colors hover:border-brand-200">
                    <span className="block text-sm font-bold text-ink group-hover:text-brand-700">Author &amp; editorial process</span>
                    <span className="mt-1 block text-xs leading-relaxed text-muted">Who writes and reviews content, how AI is used and how sources are checked.</span>
                  </Link>
                  <Link href="/editorial-policy" className="group rounded-3xl border border-line bg-white p-5 transition-colors hover:border-brand-200">
                    <span className="block text-sm font-bold text-ink group-hover:text-brand-700">Editorial policy</span>
                    <span className="mt-1 block text-xs leading-relaxed text-muted">Authorship, sources, dating, independence and commercial disclosure.</span>
                  </Link>
                  <Link href="/content-corrections" className="group rounded-3xl border border-line bg-white p-5 transition-colors hover:border-brand-200">
                    <span className="block text-sm font-bold text-ink group-hover:text-brand-700">Correction policy</span>
                    <span className="mt-1 block text-xs leading-relaxed text-muted">How to report an error and how corrections are recorded.</span>
                  </Link>
                  <Link href="/case-studies" className="group rounded-3xl border border-line bg-white p-5 transition-colors hover:border-brand-200">
                    <span className="block text-sm font-bold text-ink group-hover:text-brand-700">Case-study standards</span>
                    <span className="mt-1 block text-xs leading-relaxed text-muted">Why no invented results are published and what verified proof requires.</span>
                  </Link>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-muted">
                  Last reviewed by the Cedar Click editorial team on 18 December 2026. Name, coverage and service count are generated from the site’s own data; service pages state scope, timeline and limitations.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Work with us"
        title="Good work starts with a clear conversation."
        description="Tell us what needs to grow and what is in the way. We will respond with a straight answer and a sensible next step."
        primary={{ label: 'Request a consultation', href: '/consultation' }}
        secondary={{ label: 'See engagement models', href: '/work' }}
      />
    </>
  )
}
