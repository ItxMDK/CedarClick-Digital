import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Seo from '../../../components/Seo'
import PageHero from '../../../components/PageHero'
import ServiceCard from '../../../components/ServiceCard'
import ServiceIcon from '../../../components/ServiceIcon'
import CoverImage from '../../../components/CoverImage'
import AnswerBox from '../../../components/AnswerBox'
import RelatedReading from '../../../components/RelatedReading'
import FaqList from '../../../components/FaqList'
import CTASection from '../../../components/CTASection'
import { Eyebrow, Reveal, SectionHeading } from '../../../components/ui'
import { categoryImage } from '../../../data/images'
import { relatedReadingForCategory } from '../../../data/related'
import { getCategory, serviceCategories, servicesByCategory } from '../../../data/services'
import { faqNode, itemListNode } from '../../../lib/schema'
import { tone as getTone } from '../../../components/tones'

export default function ServiceCategoryPage({ category, services, otherCategories, reading }) {
  const t = getTone(category.tone)
  const faqs = category.faqs.map(([q, a]) => ({ q, a }))

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      itemListNode({
        name: `${category.title} services`,
        items: services.map((service) => ({
          name: service.title,
          url: `/services/${service.slug}`,
        })),
      }),
      faqNode(faqs),
    ],
  }

  return (
    <>
      <Seo
        title={category.seoTitle || `${category.title} Services`}
        description={category.seoDescription || `${category.description} Explore ${services.length} ${category.title.toLowerCase()} services from Cedar Click.`}
        image={categoryImage(category.slug).src}
        pageType="CollectionPage"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        eyebrow="Service category"
        title={category.title}
        description={category.description}
        breadcrumbs={[{ label: 'Services', href: '/services' }, { label: category.shortTitle }]}
        actions={
          <>
            <Link href="/consultation" className="btn btn-primary">
              Request a consultation
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href="/services" className="btn btn-outline">
              All services
            </Link>
          </>
        }
        aside={
          <div className="rounded-3xl border border-line bg-white p-6 shadow-soft">
            <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${t.icon}`}>
              <ServiceIcon name={category.icon} className="h-5 w-5" />
            </span>
            <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-muted">In this category</p>
            <p className="mt-2 font-display text-3xl font-semibold text-brand-800">{services.length}</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted">services</p>
            <p className="mt-4 border-t border-line pt-4 text-xs leading-relaxed text-muted">
              {category.tagline}
            </p>
          </div>
        }
      />

      <section className="border-b border-line bg-cream-soft">
        <div className="shell py-8 sm:py-10">
          <Reveal>
            <CoverImage
              src={categoryImage(category.slug).src}
              alt={categoryImage(category.slug).alt}
              tone={category.tone}
              priority
              className="aspect-[16/9] rounded-4xl border border-line shadow-soft sm:aspect-[21/8]"
              sizes="(max-width: 1280px) 100vw, 1200px"
            />
          </Reveal>
          <div className="mt-6 sm:mt-8">
            <AnswerBox
              id="category-answer"
              question={`What does ${category.title} cover?`}
              answer={`${category.description} This category currently contains ${services.length} services, each with its own scope, process and measured outcomes.`}
              facts={[
                ['Services', `${services.length} in this category`],
                ['Typical fit', 'Businesses with a clear growth constraint'],
                ['Delivery', 'Senior-led, one accountable lead'],
                ['Investment', 'Scoped per engagement'],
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
          <Reveal>
            <SectionHeading
              eyebrow="How this practice runs"
              title="A visible process, tailored to the scope."
              description="The detail changes per engagement; the rhythm does not."
            />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {category.process.map((step, index) => (
              <Reveal key={step.title} delay={index * 50} className="h-full">
                <div className="h-full rounded-3xl border border-line bg-cream-soft p-6">
                  <span className="font-mono text-xs font-semibold text-brand-500">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className="mt-3 font-display text-lg font-semibold text-ink">{step.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-white">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Services"
              title={`${services.length} ${category.shortTitle.toLowerCase()} services.`}
              description="Each service has its own page with deliverables, process, FAQs and related services."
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

      {reading.length ? (
        <section className="section border-y border-line bg-white">
          <div className="shell">
            <RelatedReading
              title={`Reading for ${category.shortTitle}`}
              description="Guides and notes that pair with this discipline."
              links={reading}
            />
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <SectionHeading eyebrow="Questions" title={`Common questions about ${category.shortTitle}.`} description={category.tagline} />
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Reveal>
                <FaqList items={category.faqs.map(([q, a]) => ({ q, a }))} />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-cream">
        <div className="shell">
          <Reveal>
            <SectionHeading eyebrow="Other categories" title="Explore another discipline." />
          </Reveal>
          <div className="mt-8 flex flex-wrap gap-2">
            {otherCategories.map((item) => (
              <Link
                key={item.slug}
                href={`/services/category/${item.slug}`}
                className="chip hover:border-brand-300 hover:text-brand-700"
              >
                {item.shortTitle}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow={category.shortTitle}
        title={`Ready to talk ${category.shortTitle.toLowerCase()}?`}
        description="Tell us the goal and the constraint. We will reply with a clear next step."
        primary={{ label: 'Request a consultation', href: '/consultation' }}
        secondary={{ label: 'Get a free website audit', href: '/website-audit' }}
      />
    </>
  )
}

export async function getStaticPaths() {
  return {
    paths: serviceCategories.map((category) => ({ params: { slug: category.slug } })),
    fallback: false,
  }
}

// Only the fields this page renders are serialised. Full service records carry
// the category process, merged FAQs, deliverables and overview text, which the
// category listing never shows and which bloated the props payload past 128 kB.
function toServiceCardProps(service) {
  const { slug, title, tagline, tone, icon, category, categoryShort, timeline } = service
  return { slug, title, tagline, tone, icon, category, categoryShort, timeline }
}

export async function getStaticProps({ params }) {
  const category = getCategory(params.slug)
  if (!category) return { notFound: true }

  const group = servicesByCategory.find((item) => item.slug === category.slug)
  const otherCategories = serviceCategories
    .filter((item) => item.slug !== category.slug)
    .map(({ slug, shortTitle }) => ({ slug, shortTitle }))

  return {
    props: {
      category: {
        title: category.title,
        shortTitle: category.shortTitle,
        description: category.description,
        tagline: category.tagline,
        seoTitle: category.seoTitle || null,
        seoDescription: category.seoDescription || null,
        tone: category.tone,
        icon: category.icon,
        process: category.process,
        faqs: category.faqs,
      },
      services: (group ? group.services : []).map(toServiceCardProps),
      otherCategories,
      reading: relatedReadingForCategory(category.slug, 4),
    },
  }
}
