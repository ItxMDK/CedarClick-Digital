import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { ArrowUpRight, Check, Clock3, Layers, Repeat, Search } from 'lucide-react'
import Seo from '../../components/Seo'
import PageHero from '../../components/PageHero'
import ServiceCard from '../../components/ServiceCard'
import CTASection from '../../components/CTASection'
import FaqList from '../../components/FaqList'
import { ArrowLink, Reveal, SectionHeading } from '../../components/ui'
import {
  featuredServices,
  serviceCategories,
  serviceCount,
  serviceLetters,
  services,
  servicesByCategory,
} from '../../data/services'
import { growthPillars, processSteps, servicesFaqs } from '../../data/site'
import { photos } from '../../data/images'
import { itemListNode } from '../../lib/schema'
import { trackEvent } from '../../lib/analytics'

const models = [
  {
    icon: Clock3,
    title: 'Focused sprint',
    description:
      'A defined outcome with a clear finish line: an audit, a strategy sprint, a landing page system or a launch campaign. Best when the problem is specific and the decision is time-sensitive.',
    features: ['Written scope and acceptance criteria', 'Senior lead throughout', 'Weekly working sessions', 'Clear handover'],
  },
  {
    icon: Repeat,
    title: 'Monthly partnership',
    description:
      'A standing team for continuous search, paid media, content, social or lifecycle work. Best when growth is a programme rather than a one-off project.',
    features: ['Dedicated senior team', 'Monthly planning and reporting', 'Priority scheduling', 'Flexible channel mix'],
  },
  {
    icon: Layers,
    title: 'Embedded growth team',
    description:
      'We join your team inside your tools and rituals, leading a channel or the whole marketing function. Best for funded teams that need senior capacity without a long hiring cycle.',
    features: ['Works in your stack and rituals', 'Knowledge transfer built in', 'Flexible composition', 'Quarterly outcomes review'],
  },
]

export default function ServicesPage() {
  const router = useRouter()
  const [active, setActive] = useState('all')
  const [query, setQuery] = useState('')

  useEffect(() => {
    const category = router.query.category
    if (typeof category === 'string' && serviceCategories.some((item) => item.slug === category)) {
      setActive(category)
    } else if (!category) {
      setActive('all')
    }
  }, [router.query.category])

  useEffect(() => {
    const q = router.query.q
    if (typeof q === 'string') setQuery(q)
    else if (!q) setQuery('')
  }, [router.query.q])

  const matching = useMemo(() => {
    const q = query.trim().toLowerCase()
    const pool = active === 'all' ? services : services.filter((service) => service.categorySlug === active)
    if (!q) return pool
    return pool.filter((service) =>
      [service.title, service.tagline, service.summary, service.category]
        .join(' ')
        .toLowerCase()
        .includes(q)
    )
  }, [active, query])

  const showGrouped = active === 'all' && !query.trim()
  const activeCategory = serviceCategories.find((category) => category.slug === active)

  return (
    <>
      <Seo
        title="SEO, AEO & GEO Digital Marketing Services"
        description={`Explore ${serviceCount} digital marketing services from Cedar Click: SEO, AEO, GEO, paid media, content, social, email, web, analytics and more. No public price list — every engagement is scoped around the outcome.`}
        pageType="CollectionPage"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              itemListNode({
                name: `Cedar Click service categories — ${serviceCount} services`,
                items: serviceCategories.map((category) => ({
                  name: category.title,
                  url: `/services/category/${category.slug}`,
                })),
              }),
            ],
          }),
        }}
      />

      <PageHero
        eyebrow="Services"
        title={`${serviceCount} digital marketing services. One accountable team.`}
        description="Search, paid media, content, social, web, lifecycle and analytics — organised around the business problem, not the agency org chart. Start with one channel or build a full growth programme. We work with local businesses, e-commerce stores, SaaS teams, professional practices and multi-location brands."
        breadcrumbs={[{ label: 'Services' }]}
        image={photos.marketing}
        actions={
          <>
            <Link
              href="/consultation"
              className="btn btn-primary"
              data-cta-explicit="true"
              data-track-location="services_hero"
              onClick={() =>
                trackEvent('primary_cta_click', {
                  placement: 'services_hero',
                  label: 'Request a consultation',
                  destination: '/consultation',
                })
              }
            >
              Request a consultation
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href="/work" className="btn btn-outline">
              See the results
            </Link>
          </>
        }
        aside={
          <div className="rounded-3xl border border-line bg-white p-6 shadow-soft">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">How it starts</p>
            <ol className="mt-4 space-y-4">
              {[
                'A 30-minute fit call — no pitch deck.',
                'A short diagnostic of the real constraint.',
                'A written plan with scope, team and priorities.',
              ].map((step, index) => (
                <li key={step} className="flex items-start gap-3 text-sm text-ink-soft">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 font-mono text-[10px] font-bold text-brand-700 ring-1 ring-brand-100">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-muted">
              We do not publish a price list because scope changes the answer. You get a clear written proposal before anything begins.
            </p>
          </div>
        }
      />

      {/* Search & AI visibility pillars */}
      <section className="section border-b border-line bg-cream">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Search has changed"
              title="SEO, AEO and GEO — run as one visibility programme."
              description="Buyers now meet your brand in ranked results, direct answers and AI-generated summaries. The foundations overlap, so we run all three together and measure each honestly."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {growthPillars.map((pillar, index) => (
              <Reveal key={pillar.key} delay={index * 60} className="h-full">
                <Link
                  href={pillar.href}
                  className="group flex h-full flex-col rounded-3xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex rounded-full border border-brand-100 bg-brand-50 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-brand-700">
                      {pillar.label}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted transition-colors group-hover:text-brand-700" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-ink group-hover:text-brand-700">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{pillar.description}</p>
                  <span className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-brand-600">Explore the service</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Catalogue */}
      <section className="section">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="The full catalogue"
              title="Find the work that matches the problem."
              description="Filter by discipline, search for a capability, or browse the alphabetical index below. Every service has its own detail page explaining what is included and how it runs."
            />
          </Reveal>

          <div className="mt-10 flex flex-col gap-5">
            <div className="relative max-w-xl">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
              <label htmlFor="service-search" className="sr-only">
                Search services
              </label>
              <input
                id="service-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={`Search ${serviceCount} services — e.g. local SEO, TikTok, email…`}
                className="field pl-11"
              />
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none lg:flex-wrap lg:overflow-visible" role="group" aria-label="Filter services by category">
              <button
                type="button"
                onClick={() => setActive('all')}
                aria-pressed={active === 'all'}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition-all ${
                  active === 'all'
                    ? 'border-brand-700 bg-brand-700 text-white shadow-soft'
                    : 'border-line bg-white text-ink-soft hover:border-brand-300 hover:text-brand-700'
                }`}
              >
                All {serviceCount}
              </button>
              {servicesByCategory.map((category) => (
                <button
                  key={category.slug}
                  type="button"
                  onClick={() => setActive(category.slug)}
                  aria-pressed={active === category.slug}
                  className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition-all ${
                    active === category.slug
                      ? 'border-brand-700 bg-brand-700 text-white shadow-soft'
                      : 'border-line bg-white text-ink-soft hover:border-brand-300 hover:text-brand-700'
                  }`}
                >
                  {category.shortTitle}
                  <span className="ml-1.5 opacity-60">{category.services.length}</span>
                </button>
              ))}
            </div>

            <p className="text-xs font-semibold text-muted" aria-live="polite">
              {matching.length} {matching.length === 1 ? 'service' : 'services'}
              {activeCategory && !query ? ` in ${activeCategory.title}` : ''}
              {query ? ` matching “${query}”` : ''}
            </p>
          </div>

          {showGrouped ? (
            <div className="mt-12 space-y-16">
              {servicesByCategory.map((category) => (
                <div key={category.slug} id={category.slug} className="scroll-mt-28">
                  <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-brand-500">
                        {category.services.length} services
                      </p>
                      <h2 className="display-sm mt-2">{category.title}</h2>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{category.description}</p>
                    </div>
                    <Link href={`/services/category/${category.slug}`} className="link-arrow shrink-0">
                      View category
                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {category.services.map((service, index) => (
                      <Reveal key={service.slug} delay={(index % 3) * 50} className="h-full">
                        <ServiceCard service={service} />
                      </Reveal>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {matching.map((service, index) => (
                <Reveal key={service.slug} delay={(index % 3) * 50} className="h-full">
                  <ServiceCard service={service} />
                </Reveal>
              ))}
            </div>
          )}

          {matching.length === 0 ? (
            <div className="mt-12 rounded-3xl border border-dashed border-brand-200 bg-brand-50/50 p-8 text-center">
              <p className="font-display text-lg font-semibold text-ink">No service matches that search yet.</p>
              <p className="mt-2 text-sm text-muted">
                Tell us the problem in plain language — we have probably solved a version of it.
              </p>
              <Link href="/contact" className="btn btn-primary mt-5">
                Describe the problem
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          ) : null}
        </div>
      </section>

      {/* A–Z index */}
      <section className="section border-y border-line bg-white">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="A–Z index"
              title="Every service, alphabetically."
              description={`A complete directory for when you know the capability but not the category. All ${serviceCount} services, from AI marketing to YouTube ads — plus every channel in between.`}
              action={<ArrowLink href="/glossary">Marketing A–Z glossary</ArrowLink>}
            />
          </Reveal>

          <div className="mt-10 columns-1 gap-8 sm:columns-2 lg:columns-3">
            {serviceLetters.map((group) => (
              <div key={group.letter} className="mb-8 break-inside-avoid">
                <div className="flex items-center gap-3 border-b border-line pb-2">
                  <span className="font-display text-2xl font-semibold text-brand-300">{group.letter}</span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                    {group.services.length} services
                  </span>
                </div>
                <ul className="mt-3 space-y-2">
                  {group.services.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}`}
                        className="group flex items-start gap-2 text-sm leading-snug text-ink-soft transition-colors hover:text-brand-700"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-300 group-hover:bg-brand-600" aria-hidden="true" />
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement models */}
      <section className="section">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="How we work together"
              title="Three shapes of engagement."
              description="The engagement should follow the problem. We scope it in a short written proposal so you know the team, the plan and the boundaries before work begins."
              action={<ArrowLink href="/engagement">How engagement works</ArrowLink>}
            />
          </Reveal>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {models.map((model, index) => {
              const Icon = model.icon
              return (
                <Reveal key={model.title} delay={index * 60} className="h-full">
                  <div className="flex h-full flex-col rounded-3xl border border-line bg-cream-soft p-7">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand-700 ring-1 ring-brand-100">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-6 font-display text-xl font-semibold text-ink">{model.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{model.description}</p>
                    <ul className="mt-5 space-y-2 border-t border-line pt-5">
                      {model.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-sm text-ink-soft">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section border-y border-line bg-cream">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <SectionHeading
                  eyebrow="The rhythm"
                  title="Four steps, no mystery."
                  description="Every engagement follows the same spine, tailored to its scope."
                  action={<ArrowLink href="/process">More on process</ArrowLink>}
                />
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <div className="grid gap-4 sm:grid-cols-2">
                {processSteps.map((step, index) => (
                  <Reveal key={step.number} delay={index * 50} className="h-full">
                    <div className="h-full rounded-3xl border border-line bg-white p-6">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold text-brand-500">{step.number}</span>
                        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">{step.duration}</span>
                      </div>
                      <h3 className="mt-3 font-display text-lg font-semibold text-ink">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="section">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Start here"
              title="Flagship services clients ask for most."
              description="Not a hierarchy — just the work that most often starts a growth programme."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredServices.slice(0, 8).map((service, index) => (
              <Reveal key={service.slug} delay={(index % 4) * 50} className="h-full">
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#top" className="btn btn-outline">
              Back to the catalogue A–Z
            </a>
            <Link href="/consultation" className="btn btn-primary">
              Tell us your constraint
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section border-t border-line bg-white">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <SectionHeading
                  eyebrow="Questions"
                  title="Before you get in touch."
                  description="The things clients ask most often in the first call."
                  action={<ArrowLink href="/faq">All FAQs</ArrowLink>}
                />
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Reveal>
                <FaqList items={servicesFaqs} />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Pick a starting point"
        title="Tell us what is slowing growth down."
        description="We will tell you honestly whether we are the right team, which service fits the constraint, and what we would do first."
        primary={{ label: 'Request a consultation', href: '/consultation' }}
        secondary={{ label: 'Read the articles', href: '/articles' }}
      />
    </>
  )
}
