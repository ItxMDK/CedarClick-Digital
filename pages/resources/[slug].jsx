import Link from 'next/link'
import { Check, Download, ExternalLink, ShieldCheck } from 'lucide-react'
import Seo from '../../components/Seo'
import PageHero from '../../components/PageHero'
import AnswerBox from '../../components/AnswerBox'
import FaqList from '../../components/FaqList'
import RelatedReading from '../../components/RelatedReading'
import CTASection from '../../components/CTASection'
import { Eyebrow, Reveal } from '../../components/ui'
import { resources, resourceBySlug, resourceLinks } from '../../data/resources'
import { getService } from '../../data/services'
import { articles } from '../../data/articles'
import { site } from '../../data/site'
import { ORG_ID, WEBSITE_ID } from '../../lib/schema'
import { formatDate } from '../../lib/format'

export default function ResourcePage({ resource, relatedServices, relatedArticles, relatedResources }) {
  const url = `${site.url}/resources/${resource.slug}`
  const authorUrl = `${site.url}/authors/cedar-click`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: resource.title,
        description: resource.summary,
        datePublished: resource.updated,
        dateModified: resource.updated,
        inLanguage: 'en',
        author: {
          '@type': 'Organization',
          name: 'Cedar Click Editorial',
          url: authorUrl,
        },
        reviewedBy: { '@id': ORG_ID },
        publisher: { '@id': ORG_ID },
        isPartOf: { '@id': WEBSITE_ID },
        mainEntityOfPage: url,
        ...(resource.sources?.length
          ? { citation: resource.sources.map((source) => source.href) }
          : {}),
      },
    ],
  }

  return (
    <>
      <Seo
        title={resource.seoTitle}
        description={resource.description}
        type="article"
        publishedTime={resource.updated}
        modifiedTime={resource.updated}
        author={{ name: 'Cedar Click Editorial' }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        eyebrow={`Resource · ${resource.format}`}
        title={resource.title}
        description={resource.summary}
        breadcrumbs={[
          { label: 'Resources', href: '/resources' },
          { label: resource.title },
        ]}
        actions={
          <>
            {resource.download ? (
              <a href={resource.download.href} className="btn btn-primary" download>
                <Download className="h-4 w-4" aria-hidden="true" />
                Download
              </a>
            ) : null}
            <Link href="/consultation" className="btn btn-outline">
              Request a consultation
            </Link>
          </>
        }
        aside={
          <div className="rounded-3xl border border-line bg-white p-6 shadow-soft">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">Resource facts</p>
            <dl className="mt-4 space-y-3 border-t border-line pt-4 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Format</dt>
                <dd className="font-bold text-ink">{resource.format}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Reading time</dt>
                <dd className="font-bold text-ink">{resource.readTime}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Last reviewed</dt>
                <dd className="font-bold text-ink">{formatDate(resource.updated)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Author</dt>
                <dd className="font-bold text-ink">Cedar Click Editorial</dd>
              </div>
            </dl>
            {resource.download ? (
              <a href={resource.download.href} className="btn btn-primary mt-5 w-full" download>
                <Download className="h-4 w-4" aria-hidden="true" />
                Download {resource.format.toLowerCase()}
              </a>
            ) : null}
            <p className="mt-3 text-center text-[11px] text-muted">
              No email required. Free to use with attribution.
            </p>
          </div>
        }
      />

      <section className="border-b border-line bg-cream-soft">
        <div className="shell py-8 sm:py-10">
          <AnswerBox
            id="resource-summary"
            question={`What is the ${resource.title}?`}
            answer={resource.summary}
            facts={[
              ['Format', resource.format],
              ['Best for', resource.audience.split(',')[0]],
              ['Updated', formatDate(resource.updated)],
            ]}
            note={
              <>
                Reviewed by the Cedar Click editorial team ·{' '}
                <Link href="/editorial-policy" className="font-semibold text-brand-700 underline underline-offset-2">
                  editorial standards
                </Link>{' '}
                ·{' '}
                <Link href="/content-corrections" className="font-semibold text-brand-700 underline underline-offset-2">
                  report a correction
                </Link>
              </>
            }
          />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <div className="lg:sticky lg:top-28">
                  <Eyebrow>Who it is for</Eyebrow>
                  <h2 className="display-sm mt-4">Built for people doing the work.</h2>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{resource.audience}</p>
                  {resource.download ? (
                    <a href={resource.download.href} className="btn btn-outline mt-6 w-full" download>
                      <Download className="h-4 w-4" aria-hidden="true" />
                      Download the file
                    </a>
                  ) : null}
                  <div className="mt-6 rounded-2xl border border-line bg-cream-soft p-4">
                    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-muted">
                      <ShieldCheck className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
                      How we keep it honest
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      This resource contains no invented statistics, client results or credentials. Where we cite a platform or regulatory rule, we link the primary source.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="space-y-6 lg:col-span-8">
              {resource.sections.map((section, index) => (
                <Reveal key={section.heading} delay={index * 40}>
                  <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
                    <h2 className="font-display text-xl font-semibold leading-snug text-ink sm:text-2xl">
                      {section.heading}
                    </h2>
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
                    {(section.after || []).map((paragraph) => (
                      <p key={paragraph} className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </Reveal>
              ))}

              <Reveal>
                <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
                  <Eyebrow>Questions</Eyebrow>
                  <h2 className="display-sm mt-3">Common questions about this {resource.format.toLowerCase()}.</h2>
                  <FaqList items={resource.faqs} className="mt-6" />
                </div>
              </Reveal>

              {resource.sources?.length ? (
                <Reveal>
                  <div className="rounded-3xl border border-line bg-cream-soft p-6 sm:p-8">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">Primary sources</p>
                    <ul className="mt-4 space-y-3">
                      {resource.sources.map((source) => (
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
                </Reveal>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-white">
        <div className="shell space-y-8">
          {relatedServices.length ? (
            <RelatedReading
              title={`Services that use this ${resource.format.toLowerCase()}`}
              description="The Cedar Click engagements this resource supports."
              links={relatedServices.map((service) => ({
                href: `/services/${service.slug}`,
                label: service.title,
                meta: `Service · ${service.category}`,
              }))}
            />
          ) : null}
          {relatedArticles.length ? (
            <RelatedReading
              title="Related guides"
              description="Deeper reading on the topic behind this resource."
              links={relatedArticles.map((article) => ({
                href: `/articles/${article.slug}`,
                label: article.title,
                meta: `Guide · ${article.category} · ${article.readTime}`,
              }))}
            />
          ) : null}
          {relatedResources.length ? (
            <RelatedReading
              title="Related resources"
              description="Other templates and checklists that pair with this one."
              links={resourceLinks(relatedResources)}
            />
          ) : null}
        </div>
      </section>

      <CTASection
        eyebrow="Need help running it?"
        title="Turn the checklist into a finished programme."
        description="Tell us the site, the market and the constraint. We will reply with a clear view of what we would do first and what we would leave alone."
        primary={{ label: 'Request a consultation', href: '/consultation' }}
        secondary={{ label: 'See all resources', href: '/resources' }}
      />
    </>
  )
}

export async function getStaticPaths() {
  return {
    paths: resources.map((resource) => ({ params: { slug: resource.slug } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const resource = resourceBySlug[params.slug]
  if (!resource) return { notFound: true }

  const relatedServices = resource.relatedServices
    .map((slug) => getService(slug))
    .filter(Boolean)
  const relatedArticles = resource.relatedArticles
    .map((slug) => articles.find((article) => article.slug === slug))
    .filter(Boolean)
  const relatedResources = resource.relatedResources
    .map((slug) => resourceBySlug[slug])
    .filter(Boolean)

  return {
    props: {
      resource,
      relatedServices: relatedServices.map(({ slug, title, category }) => ({ slug, title, category })),
      relatedArticles: relatedArticles.map(({ slug, title, category, readTime }) => ({ slug, title, category, readTime })),
      relatedResources,
    },
  }
}
