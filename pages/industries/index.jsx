import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Seo from '../../components/Seo'
import PageHero from '../../components/PageHero'
import ServiceIcon from '../../components/ServiceIcon'
import CoverImage from '../../components/CoverImage'
import CTASection from '../../components/CTASection'
import { Reveal, SectionHeading } from '../../components/ui'
import { industries } from '../../data/industries'
import { industryImage, photos } from '../../data/images'
import { itemListNode } from '../../lib/schema'
import { tone as getTone } from '../../components/tones'

export default function IndustriesPage() {
  return (
    <>
      <Seo
        title="Industry Marketing — 12 Sector Playbooks"
        description="Cedar Click works with real estate, healthcare, SaaS, e-commerce, education, finance, hospitality, professional services, manufacturing, nonprofits, travel and startups worldwide."
        pageType="CollectionPage"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              itemListNode({
                name: 'Industries served by Cedar Click',
                items: industries.map((industry) => ({
                  name: industry.title,
                  url: `/industries/${industry.slug}`,
                })),
              }),
            ],
          }),
        }}
      />

      <PageHero
        eyebrow="Industries"
        title="Marketing shaped by how your buyers actually decide."
        description="We work across industries and markets. Sector context changes the buying cycle, the questions people ask and the compliance constraints — not the standard of the work."
        breadcrumbs={[{ label: 'Industries' }]}
        image={photos.professional}
        actions={
          <Link href="/consultation" className="btn btn-primary">
            Request a consultation
            <ArrowUpRight aria-hidden="true" />
          </Link>
        }
        aside={
          <div className="rounded-3xl border border-line bg-white p-6 shadow-soft">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">Sector experience</p>
            <p className="mt-3 font-display text-4xl font-semibold text-brand-800">{industries.length}</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted">industry guides</p>
            <p className="mt-4 border-t border-line pt-4 text-xs leading-relaxed text-muted">
              Every guide links the sector context to specific services. If your industry is not listed, the same diagnostic process still applies.
            </p>
          </div>
        }
      />

      <section className="section">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Sector guides"
              title="Find your market."
              description="Each guide covers the buying context, the common constraints and the services that usually fit. These are practical starting points, not rigid packages."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, index) => {
              const t = getTone(industry.tone)
              return (
                <Reveal key={industry.slug} delay={(index % 3) * 50} className="h-full">
                  <Link
                    href={`/industries/${industry.slug}`}
                    className="group flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift sm:p-7"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${t.icon}`}>
                        <ServiceIcon name={industry.icon} className="h-5 w-5" />
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-muted transition-colors group-hover:text-brand-700" aria-hidden="true" />
                    </div>
                    <CoverImage
                      src={industryImage(industry.slug).src}
                      alt={industryImage(industry.slug).alt}
                      tone={industry.tone}
                      className="mt-5 aspect-[16/10] rounded-2xl"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <h2 className="mt-5 font-display text-lg font-semibold text-ink group-hover:text-brand-700">
                      {industry.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{industry.description}</p>
                    <span className="mt-5 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-600">
                      Read the sector guide
                    </span>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-white">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Not listed?"
              title="The diagnostic is the same."
              description="We start with the business goal, the buyer and the constraint. Industry context shapes the plan, but no sector gets a shortcut around evidence."
              align="center"
            />
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/consultation" className="btn btn-primary btn-lg">
                Request a consultation
                <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link href="/services" className="btn btn-outline btn-lg">
                Browse all services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="Your market"
        title="Tell us how your buyers decide."
        description="A short conversation is enough to identify whether the constraint is visibility, conversion, follow-up or retention."
        primary={{ label: 'Request a consultation', href: '/consultation' }}
        secondary={{ label: 'Get a free website audit', href: '/website-audit' }}
      />
    </>
  )
}
