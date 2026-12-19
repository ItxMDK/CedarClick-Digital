import Link from 'next/link'
import { ArrowUpRight, Check, Clock3, ExternalLink, Sparkles, Users } from 'lucide-react'
import Seo from '../../components/Seo'
import PageHero from '../../components/PageHero'
import ServiceIcon from '../../components/ServiceIcon'
import ServiceCard from '../../components/ServiceCard'
import CoverImage from '../../components/CoverImage'
import AnswerBox from '../../components/AnswerBox'
import RelatedReading from '../../components/RelatedReading'
import FaqList from '../../components/FaqList'
import CTASection from '../../components/CTASection'
import { ArrowLink, Eyebrow, Reveal, SectionHeading } from '../../components/ui'
import { categoryImage } from '../../data/images'
import { relatedReadingForCategory } from '../../data/related'
import { resourceLinks, resourcesForService } from '../../data/resources'
import { industries } from '../../data/industries'
import { serviceNode } from '../../lib/schema'
import { trackEvent } from '../../lib/analytics'
import { formatDate } from '../../lib/format'
import {
  getRelatedServices,
  getService,
  services,
} from '../../data/services'
import { tone as getTone } from '../../components/tones'

export default function ServiceDetail({ service, related, servingIndustries, reading, resourceReading = [] }) {
  const t = getTone(service.tone)
  const categoryHref = `/services/category/${service.categorySlug}`

  // FAQPage markup is intentionally not emitted: Google restricts FAQ rich
  // results to eligible government and health sites, so on this site it is
  // unnecessary markup. The FAQ content remains visible and crawlable.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      serviceNode({ service, url: `/services/${service.slug}` }),
    ],
  }

  const resourceReadingLinks = resourceReading

  return (
    <>
      <Seo
        title={service.seoTitle || `${service.title} Services`}
        description={service.seoDescription || service.summary}
        type="website"
        image={categoryImage(service.categorySlug).src}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        eyebrow={service.kicker}
        title={
          <span>
            {service.title}
            <span className="mt-4 block font-sans text-lg font-medium leading-relaxed tracking-normal text-muted sm:text-xl">
              {service.tagline}
            </span>
          </span>
        }
        breadcrumbs={[
          { label: 'Services', href: '/services' },
          { label: service.category, href: categoryHref },
          { label: service.title },
        ]}
        actions={
          <>
            <Link
              href="/consultation"
              className="btn btn-primary"
              data-cta-explicit="true"
              data-track-location="service_hero"
              onClick={() =>
                trackEvent('primary_cta_click', {
                  placement: 'service_hero',
                  label: 'Request a consultation',
                  destination: '/consultation',
                  service: service.slug,
                })
              }
            >
              Request a consultation
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href={categoryHref} className="btn btn-outline">
              More in {service.categoryShort}
            </Link>
          </>
        }
        aside={
          <div className="rounded-3xl border border-line bg-white p-6 shadow-soft">
            <div className="flex items-center gap-3">
              <span className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ring-1 ${t.icon}`}>
                <ServiceIcon name={service.icon} className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">Engagement snapshot</p>
                <p className="font-display text-base font-semibold text-ink">What it takes</p>
              </div>
            </div>

            <dl className="mt-6 space-y-4 border-t border-line pt-5">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-xs font-semibold text-muted">Category</dt>
                <dd className="text-sm font-bold text-ink">{service.categoryShort}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-xs font-semibold text-muted">Typical timeline</dt>
                <dd className="text-sm font-bold text-ink">{service.timeline}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-xs font-semibold text-muted">Team</dt>
                <dd className="text-sm font-bold text-ink">Senior-led, 2–4 people</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-xs font-semibold text-muted">Investment</dt>
                <dd className="text-sm font-bold text-ink">Scoped per engagement</dd>
              </div>
            </dl>

            <Link href="/contact" className="btn btn-primary mt-6 w-full">
              Request a proposal
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <p className="mt-3 text-center text-[11px] text-muted">
              No public price list. A written scope comes first.
            </p>
          </div>
        }
      />

      <section className="border-b border-line bg-cream-soft">
        <div className="shell">
          <div className="grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {service.heroStats.map((stat) => (
              <div key={stat.label} className="px-2 py-6 text-center sm:px-8">
                <div className="font-display text-3xl font-semibold tracking-tight text-brand-800">{stat.value}</div>
                <div className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
          <div className="pb-8 sm:pb-10">
            <AnswerBox
              id="what-is-this-service"
              question={`What is ${service.title}?`}
              answer={`${service.summary} Cedar Click delivers this as a senior-led engagement with a written scope, visible progress and measurement agreed before work begins.`}
              facts={[
                ['Category', service.categoryShort],
                ['Typical timeline', service.timeline],
                ['Delivery', 'Senior-led, 2–4 people'],
                ['Investment', 'Scoped per engagement'],
              ]}
              note={
                <>
                  {service.lastReviewed ? (
                    <>Reviewed by the Cedar Click editorial team · Last reviewed {formatDate(service.lastReviewed)} · </>
                  ) : (
                    <>Reviewed by the Cedar Click editorial team · </>
                  )}
                  <Link href="/editorial-policy" className="font-semibold text-brand-700 underline underline-offset-2">
                    editorial standards
                  </Link>
                </>
              }
            />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-cream-soft">
        <div className="shell py-8 sm:py-10">
          <Reveal>
            <CoverImage
              src={categoryImage(service.categorySlug).src}
              alt={categoryImage(service.categorySlug).alt}
              tone={service.tone}
              priority
              className="aspect-[16/9] rounded-4xl border border-line shadow-soft sm:aspect-[21/8]"
              sizes="(max-width: 1280px) 100vw, 1200px"
            />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <div className="lg:sticky lg:top-28">
                  <Eyebrow>What is included</Eyebrow>
                  <h2 className="display-md mt-4">What is included in {service.title}?</h2>
                  <p className="mt-5 text-base leading-relaxed text-muted">
                    Not a menu of vague capabilities — the actual artefacts, decisions and handover you receive from this engagement.
                  </p>
                  <div className={`mt-6 rounded-2xl border p-4 ${t.badge}`}>
                    <p className="text-xs font-bold uppercase tracking-[0.16em]">Good fit if</p>
                    <p className="mt-2 text-sm leading-relaxed opacity-90">
                      You need senior thinking, a visible process and a result you can measure — and you want the team that scoped it to deliver it.
                    </p>
                  </div>
                  <Link href="/glossary" className="link-arrow mt-6">
                    Look up the terminology
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-8">
              <div className="grid gap-4 sm:grid-cols-2">
                {service.deliverables.map((deliverable, index) => (
                  <Reveal key={deliverable.title} delay={index * 50} className="h-full">
                    <div className="flex h-full flex-col rounded-3xl border border-line bg-white p-6">
                      <div className="flex items-center justify-between">
                        <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ring-1 ${t.icon}`}>
                          <Check className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-[10px] font-semibold text-brand-300">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-base font-semibold text-ink">{deliverable.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{deliverable.description}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {service.sections?.length ? (
        <section className="section border-t border-line bg-cream-soft">
          <div className="shell">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <Reveal>
                  <div className="lg:sticky lg:top-28">
                    <Eyebrow>In more detail</Eyebrow>
                    <h2 className="display-md mt-4">How {service.title} works in practice.</h2>
                    <p className="mt-5 text-base leading-relaxed text-muted">
                      The scope, decisions and limits explained without jargon, so you can judge whether this service fits the problem you need to solve.
                    </p>
                  </div>
                </Reveal>
              </div>
              <div className="space-y-6 lg:col-span-8">
                {service.sections.map((section, index) => (
                  <Reveal key={section.heading} delay={index * 50}>
                    <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
                      <h3 className="font-display text-xl font-semibold leading-snug text-ink sm:text-2xl">
                        {section.heading}
                      </h3>
                      {(section.paragraphs || []).map((paragraph) => (
                        <p key={paragraph} className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                          {paragraph}
                        </p>
                      ))}
                      {section.list?.length ? (
                        <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                          {section.list.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-soft">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="section border-y border-line bg-white">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="How it runs"
              title="How the engagement runs, step by step."
              description="The detail changes per project; the rhythm does not. You always know what is happening this week and what is next."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step, index) => (
              <Reveal key={step.title} delay={index * 60} className="h-full">
                <div className="relative h-full rounded-3xl border border-line bg-cream-soft p-6">
                  <span className="font-mono text-xs font-semibold text-brand-500">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <SectionHeading
                  eyebrow="Questions"
                  title="Common questions, answered."
                  description="If your question is not here, ask it directly — we answer email within one business day."
                />
                <FaqList items={service.faqs} className="mt-8" />
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={80}>
                <div className="rounded-3xl border border-line bg-white p-7 shadow-soft lg:sticky lg:top-28">
                  <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${t.icon}`}>
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold text-ink">Not sure this is the right service?</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    Most problems cross more than one discipline. Describe the outcome you need and we will suggest the shortest credible path — even if it does not involve us.
                  </p>
                  <div className="mt-5 grid gap-3 border-t border-line pt-5 text-sm text-ink-soft">
                    <span className="flex items-center gap-2">
                      <Clock3 className="h-4 w-4 text-brand-500" aria-hidden="true" />
                      First reply within one business day
                    </span>
                    <span className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-brand-500" aria-hidden="true" />
                      Senior lead on every engagement
                    </span>
                    <span className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-brand-500" aria-hidden="true" />
                      You own the accounts, data and work
                    </span>
                  </div>
                  <Link href="/contact" className="btn btn-primary mt-6 w-full">
                    Describe your project
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                  <Link href="/engagement" className="link-arrow mt-5">
                    How engagement works
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {reading.length || servingIndustries.length || resourceReadingLinks.length || service.sources?.length ? (
        <section className="section border-t border-line bg-cream">
          <div className="shell space-y-8">
            <RelatedReading
              title={`Guides for ${service.categoryShort}`}
              description="Deeper reading on the discipline behind this service."
              links={reading}
            />
            {resourceReadingLinks.length ? (
              <RelatedReading
                title={`Templates and checklists for ${service.title}`}
                description="Original Cedar Click resources you can download and use with this service."
                links={resourceReadingLinks}
              />
            ) : null}
            {service.sources?.length ? (
              <div className="rounded-4xl border border-line bg-white p-6 sm:p-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-500">Primary sources</p>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink">
                  Official references behind this service.
                </h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {service.sources.map((source) => (
                    <li key={source.href}>
                      <a
                        href={source.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group flex items-start gap-2 text-sm font-semibold leading-snug text-ink-soft transition-colors hover:text-brand-700"
                      >
                        <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-400" aria-hidden="true" />
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-relaxed text-muted">
                  External links are provided for verification. Platform documentation changes; check the source for current guidance.
                </p>
              </div>
            ) : null}
            {servingIndustries.length ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                  Sectors this serves
                </span>
                {servingIndustries.map((industry) => (
                  <Link
                    key={industry.slug}
                    href={`/industries/${industry.slug}`}
                    className="chip hover:border-brand-300 hover:text-brand-700"
                  >
                    {industry.shortTitle}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      <section className="section border-t border-line bg-cream">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Pairs well with"
              title="Which services pair with this one?"
              description="Services that clients frequently combine with this one."
              action={<ArrowLink href={categoryHref}>All {service.categoryShort} services</ArrowLink>}
            />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 60} className="h-full">
                <ServiceCard service={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow={service.title}
        title={service.cta?.title || `Ready to talk ${service.title}?`}
        description={
          service.cta?.description ||
          'Tell us where you are today and what needs to change. We will reply with a clear view of the next step.'
        }
        primary={{ label: service.cta?.label || 'Request a consultation', href: '/consultation' }}
        secondary={{ label: 'Read the latest articles', href: '/articles' }}
      />
    </>
  )
}

export async function getStaticPaths() {
  return {
    paths: services.map((service) => ({ params: { slug: service.slug } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const service = getService(params.slug)
  if (!service) return { notFound: true }

  const related = getRelatedServices(service, 3)
  const fallback = services
    .filter((item) => item.categorySlug === service.categorySlug && item.slug !== service.slug)
    .slice(0, 3)

  // Computed on the server so article, blog, resource and industry data never
  // ship in the page's client bundle.
  const reading = relatedReadingForCategory(service.categorySlug, 4)
  const servingIndustries = industries
    .filter((industry) => industry.serviceSlugs.includes(service.slug))
    .map(({ slug, shortTitle }) => ({ slug, shortTitle }))
    .slice(0, 6)
  const serviceResources = resourcesForService(service.slug).map(
    ({ slug, title, format, readTime }) => ({ slug, title, format, readTime })
  )

  return {
    props: {
      service,
      related: related.length ? related : fallback,
      servingIndustries,
      reading,
      resourceReading: resourceLinks(serviceResources),
    },
  }
}
