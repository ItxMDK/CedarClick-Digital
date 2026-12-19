import Link from 'next/link'
import { ArrowUpRight, FileText } from 'lucide-react'
import Seo from '../../components/Seo'
import PageHero from '../../components/PageHero'
import CTASection from '../../components/CTASection'
import { Reveal, SectionHeading } from '../../components/ui'
import { resources } from '../../data/resources'
import { itemListNode } from '../../lib/schema'
import { formatDate } from '../../lib/format'
import { photos } from '../../data/images'

export default function ResourcesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      itemListNode({
        name: 'Cedar Click marketing resources',
        items: resources.map((resource) => ({
          name: resource.title,
          url: `/resources/${resource.slug}`,
        })),
      }),
    ],
  }

  return (
    <>
      <Seo
        title="Free SEO & AI Search Resources"
        description="Practical, original Cedar Click resources: SEO migration checklist, technical SEO audit checklist, voice search research template, multi-location framework, AI visibility methodology and Search Console reporting template."
        pageType="CollectionPage"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        eyebrow="Resources"
        title="Practical tools, free to use."
        description="Six original Cedar Click resources: SEO migration checklist, technical SEO audit checklist, voice search query research template, multi-location SEO framework, AI visibility measurement methodology and Search Console reporting template. No email gate."
        breadcrumbs={[{ label: 'Resources' }]}
        image={photos.notes}
      />

      <section className="section">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="The library"
              title="Six resources, written to be used."
              description="Each resource is dated, reviewed by the Cedar Click editorial team and linked to the services and guides it supports."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map((resource, index) => (
              <Reveal key={resource.slug} delay={(index % 3) * 50} className="h-full">
                <article className="flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-100 bg-brand-50 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-brand-700">
                      <FileText className="h-3 w-3" aria-hidden="true" />
                      {resource.format}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                      {resource.readTime}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-xl font-semibold leading-snug text-ink">
                    <Link href={`/resources/${resource.slug}`} className="hover:text-brand-700">
                      {resource.title}
                    </Link>
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{resource.summary}</p>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
                    <span className="text-xs text-muted">Updated {formatDate(resource.updated)}</span>
                    <Link href={`/resources/${resource.slug}`} className="link-arrow">
                      Open resource
                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/website-audit" className="btn btn-primary">
              Request a free website audit
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href="/articles" className="btn btn-outline">
              Read the in-depth guides
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Want this applied?"
        title="Use the checklist yourself, or have us run it."
        description="Every resource here reflects how Cedar Click scopes and delivers the related service. If you would rather have a senior lead run the audit or programme with you, tell us what needs to grow."
        primary={{ label: 'Request a consultation', href: '/consultation' }}
        secondary={{ label: 'Browse services', href: '/services' }}
      />
    </>
  )
}
