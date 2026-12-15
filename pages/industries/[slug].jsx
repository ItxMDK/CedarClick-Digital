import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Seo from '../../components/Seo'
import PageHero from '../../components/PageHero'
import ServiceIcon from '../../components/ServiceIcon'
import ServiceCard from '../../components/ServiceCard'
import CoverImage from '../../components/CoverImage'
import AnswerBox from '../../components/AnswerBox'
import RelatedReading from '../../components/RelatedReading'
import FaqList from '../../components/FaqList'
import CTASection from '../../components/CTASection'
import { Eyebrow, Reveal, SectionHeading } from '../../components/ui'
import { getIndustry, industries } from '../../data/industries'
import { industryImage } from '../../data/images'
import { relatedReadingForCategory } from '../../data/related'
import { getService } from '../../data/services'
import { site } from '../../data/site'
import { faqNode } from '../../lib/schema'
import { tone as getTone } from '../../components/tones'

export default function IndustryPage({ industry, services, related, reading }) {
  const t = getTone(industry.tone)
  const categoryLinks = [
    ...new Map(
      services.map((service) => [
        service.categorySlug,
        { slug: service.categorySlug, title: service.categoryShort },
      ])
    ).values(),
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${site.url}/industries/${industry.slug}#service`,
        name: industry.title,
        serviceType: industry.title,
        description: industry.description,
        url: `${site.url}/industries/${industry.slug}`,
        provider: { '@type': 'Organization', '@id': `${site.url}/#organization` },
        areaServed: 'Worldwide',
        category: 'Digital marketing',
      },
      faqNode(industry.faqs.map(([q, a]) => ({ q, a }))),
    ],
  }

  return (
    <>
      <Seo
        title={industry.seoTitle || `${industry.title} Agency Services`}
        description={industry.seoDescription || industry.description}
        image={industryImage(industry.slug).src}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        eyebrow="Industry guide"
        title={industry.title}
        description={industry.description}
        breadcrumbs={[{ label: 'Industries', href: '/industries' }, { label: industry.shortTitle }]}
        actions={
          <>
            <Link href="/consultation" className="btn btn-primary">
              Request a consultation
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href="/website-audit" className="btn btn-outline">
              Get a free website audit
            </Link>
          </>
        }
        aside={
          <div className="rounded-3xl border border-line bg-white p-6 shadow-soft">
            <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${t.icon}`}>
              <ServiceIcon name={industry.icon} className="h-5 w-5" />
            </span>
            <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-muted">Sector focus</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              This guide is a starting point. The actual programme is scoped after a short diagnostic of your market, funnel and data.
            </p>
            <Link href="/contact" className="btn btn-primary mt-5 w-full">
              Talk to a practice lead
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        }
      />

      <section className="border-b border-line bg-cream-soft">
        <div className="shell py-8 sm:py-10">
          <Reveal>
            <CoverImage
              src={industryImage(industry.slug).src}
              alt={industryImage(industry.slug).alt}
              tone={industry.tone}
              priority
              className="aspect-[16/9] rounded-4xl border border-line shadow-soft sm:aspect-[21/8]"
              sizes="(max-width: 1280px) 100vw, 1200px"
            />
          </Reveal>
          <div className="mt-6 sm:mt-8">
            <AnswerBox
              id="industry-answer"
              question={`What does ${industry.title} involve?`}
              answer={`${industry.intro} The programme is scoped around your buying cycle, compliance constraints and the channels your buyers already use.`}
              facts={[
                ['Sector', industry.shortTitle],
                ['Matched services', `${services.length} core services`],
                ['Coverage', 'Worldwide'],
                ['Delivery', 'Senior-led team'],
              ]}
              note={
                <>
                  Reviewed by the Cedar Click editorial team ·{' '}
                  <Link href="/editorial-policy" className="font-semibold text-brand-700 underline underline-offset-2">
                    editorial standards
                  </Link>
                </>
              }
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow>The context</Eyebrow>
                <h2 className="display-md mt-4">What makes this market different.</h2>
                <p className="lede mt-5">{industry.intro}</p>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <div className="space-y-3">
                {industry.challenges.map((challenge, index) => (
                  <Reveal key={challenge} delay={index * 50}>
                    <div className="flex gap-4 rounded-2xl border border-line bg-white p-5">
                      <span className="font-mono text-xs font-semibold text-brand-400">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <p className="text-sm leading-relaxed text-ink-soft">{challenge}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-white">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Our approach"
              title="How the work usually starts."
              description="Not a rigid package. A sequence that makes the next decision obvious."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {industry.approach.map((step, index) => (
              <Reveal key={step} delay={index * 60} className="h-full">
                <div className="h-full rounded-3xl border border-line bg-cream-soft p-6">
                  <span className="font-mono text-xs font-semibold text-brand-500">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{step}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Services that fit"
              title={`Common starting points for ${industry.shortTitle.toLowerCase()} teams.`}
              description="Each service has its own page with deliverables, process and FAQs."
              action={<Link href="/services" className="link-arrow">All services <ArrowUpRight aria-hidden="true" /></Link>}
            />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={(index % 3) * 50} className="h-full">
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {reading.length || categoryLinks.length ? (
        <section className="section border-y border-line bg-white">
          <div className="shell">
            <RelatedReading
              title={`Reading for ${industry.shortTitle} teams`}
              description="Guides and notes on the disciplines this sector usually needs first."
              links={reading}
            />
            {categoryLinks.length ? (
              <div className="mt-8 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                  Related service categories
                </span>
                {categoryLinks.map((category) => (
                  <Link
                    key={category.slug}
                    href={`/services/category/${category.slug}`}
                    className="chip hover:border-brand-300 hover:text-brand-700"
                  >
                    {category.title}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      <section className="section border-y border-line bg-white">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <SectionHeading eyebrow="Questions" title={`Common questions about ${industry.shortTitle} marketing.`} description="The practical questions that come up in this market." />
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Reveal>
                <FaqList items={industry.faqs.map(([q, a]) => ({ q, a }))} />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="shell">
          <Reveal>
            <SectionHeading eyebrow="Other industries" title="Explore another sector." />
          </Reveal>
          <div className="mt-8 flex flex-wrap gap-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/industries/${item.slug}`}
                className="chip hover:border-brand-300 hover:text-brand-700"
              >
                {item.shortTitle}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow={industry.shortTitle}
        title={`A sharper plan for ${industry.shortTitle.toLowerCase()} growth.`}
        description="Tell us the goal and the constraint. We will be honest about whether we are the right team and what we would do first."
        primary={{ label: 'Request a consultation', href: '/consultation' }}
        secondary={{ label: 'See engagement models', href: '/work' }}
      />
    </>
  )
}

export async function getStaticPaths() {
  return {
    paths: industries.map((industry) => ({ params: { slug: industry.slug } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const industry = getIndustry(params.slug)
  if (!industry) return { notFound: true }

  const services = industry.serviceSlugs.map((slug) => getService(slug)).filter(Boolean)
  const related = industries.filter((item) => item.slug !== industry.slug).slice(0, 6)

  const categorySlugs = [...new Set(services.map((service) => service.categorySlug))]
  const reading = [
    ...new Map(
      categorySlugs
        .flatMap((slug) => relatedReadingForCategory(slug, 3))
        .map((link) => [link.href, link])
    ).values(),
  ].slice(0, 4)

  return { props: { industry, services, related, reading } }
}
