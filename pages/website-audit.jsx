import Link from 'next/link'
import { ArrowUpRight, Check, ExternalLink } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import LeadForm from '../components/LeadForm'
import CTASection from '../components/CTASection'
import FaqList from '../components/FaqList'
import { Eyebrow, Reveal, SectionHeading } from '../components/ui'
import { site } from '../data/site'
import { photos } from '../data/images'
import { faqNode } from '../lib/schema'

const auditCovers = [
  {
    title: 'Technical foundation',
    description: 'Indexability, canonicals, crawlability, sitemap/robots basics, mobile rendering and key Core Web Vitals signals.',
  },
  {
    title: 'Content and intent',
    description: 'A short review of priority pages: intent fit, title/heading structure, internal links and obvious cannibalisation.',
  },
  {
    title: 'Search visibility',
    description: 'A preliminary look at branded and non-branded visibility, plus how clearly the site explains the business to search engines.',
  },
  {
    title: 'Measurement quality',
    description: 'Whether analytics and conversion tracking appear to be working, and the most obvious gaps that would affect decisions.',
  },
  {
    title: 'Conversion basics',
    description: 'The primary journey on mobile: clarity of the next step, form friction and obvious trust gaps.',
  },
  {
    title: 'Priority summary',
    description: 'A short list of the most material issues we can see, with an honest note on what a free review cannot cover.',
  },
]

const auditFaqs = [
  {
    q: 'Is the audit really free?',
    a: 'Yes. It is a preliminary review of publicly available signals and a short screen-recording summary. It is not a full technical audit, a penetration test or a guaranteed diagnosis.',
  },
  {
    q: 'How long does it take?',
    a: 'Usually three to five business days after we receive the URL and confirm access needs. Complex sites may take longer; we will tell you.',
  },
  {
    q: 'Do you need access to our analytics?',
    a: 'No. The free audit uses public signals. If you want a deeper review, we may ask for read-only access to Search Console or analytics later with your permission.',
  },
  {
    q: 'Will you guarantee more traffic or rankings?',
    a: 'No. The audit identifies issues and opportunities. Search results are controlled by search engines and depend on competition, authority and content quality.',
  },
  {
    q: 'What happens after the audit?',
    a: 'You receive the summary and priorities. If a deeper engagement makes sense, we will explain the scope and cost. There is no obligation.',
  },
]

export default function WebsiteAuditPage() {
  return (
    <>
      <Seo
        title="Free Website Audit Service — SEO & Technical Check"
        description="Request a free preliminary website audit from Cedar Click: technical health, content and intent, search visibility, measurement quality and conversion basics. No obligation."
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [faqNode(auditFaqs)],
          }),
        }}
      />

      <PageHero
        eyebrow="Free website audit"
        title="See what your website is telling search engines."
        description="A preliminary, human-reviewed audit of your public website. We look for material issues in technical health, content, visibility, tracking and the primary conversion path — then tell you what we would fix first."
        breadcrumbs={[{ label: 'Free website audit' }]}
        image={photos.analytics}
        aside={
          <div className="rounded-3xl border border-line bg-white p-6 shadow-soft">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">What it is</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              A free preliminary review, not a full consulting engagement. It uses public signals and does not include account access, implementation or a guaranteed diagnosis.
            </p>
            <p className="mt-4 border-t border-line pt-4 text-xs leading-relaxed text-muted">
              Prefer a conversation first?{' '}
              <Link href="/consultation" className="font-semibold text-brand-700 underline underline-offset-2">
                Request a consultation
              </Link>
              .
            </p>
          </div>
        }
      />

      <section className="section">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <Reveal>
                <LeadForm
                  defaultReason="Free website audit"
                  showWebsite
                  websiteLabel="Website to review"
                  messageLabel="What would you like the audit to focus on?"
                  messagePlaceholder="Your goal, the pages or markets you care about, and any known problems."
                  submitLabel="Prepare audit request"
                  trackingName="audit_request_prepared"
                />
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={80}>
                <div className="rounded-3xl border border-line bg-cream-soft p-6 sm:p-7">
                  <Eyebrow>What we review</Eyebrow>
                  <ul className="mt-4 space-y-3">
                    {[
                      'Crawlability and indexation basics',
                      'Page titles, headings and internal links',
                      'Mobile experience and visible performance issues',
                      'Analytics and conversion tracking signals',
                      'Primary enquiry or purchase journey',
                      'Obvious trust and clarity gaps',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-soft">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 border-t border-line pt-4">
                    <p className="text-xs leading-relaxed text-muted">
                      We will reply from{' '}
                      <a href={`mailto:${site.email}`} className="font-semibold text-brand-700 underline underline-offset-2">
                        {site.email}
                      </a>{' '}
                      within one business day.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-white">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Audit scope"
              title="Six checks, one priority list."
              description="A free review has limits. We tell you what we can see, what we cannot, and what would require deeper access."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {auditCovers.map((item, index) => (
              <Reveal key={item.title} delay={(index % 3) * 50} className="h-full">
                <div className="h-full rounded-3xl border border-line bg-cream-soft p-6">
                  <span className="font-mono text-xs font-semibold text-brand-400">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className="mt-3 font-display text-lg font-semibold text-ink">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 rounded-2xl border border-dashed border-amber-300 bg-amber-50/60 p-5 text-sm leading-relaxed text-ink-soft">
            <strong className="font-bold">A note on limits:</strong> a free audit cannot verify analytics accuracy, crawl log files, server configuration or internal conversion data. It is a starting point for a more useful conversation, not a substitute for a paid technical audit.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <SectionHeading
                  eyebrow="Questions"
                  title="Audit FAQs."
                  description="What the free review includes, and what it does not."
                  action={<Link href="/faq" className="link-arrow">All FAQs <ArrowUpRight aria-hidden="true" /></Link>}
                />
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Reveal>
                <FaqList items={auditFaqs} />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-cream">
        <div className="shell">
          <Reveal>
            <div className="grid gap-8 rounded-4xl border border-line bg-white p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <Eyebrow>Deeper review</Eyebrow>
                <h2 className="display-sm mt-3">Need a full technical audit?</h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                  A paid audit can include crawl and log-file analysis, JavaScript rendering checks, structured data validation, content mapping and a prioritised remediation plan.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-4">
                <Link href="/services/seo-audit" className="btn btn-primary">
                  See the SEO audit service
                  <ArrowUpRight aria-hidden="true" />
                </Link>
                <Link href="/services/technical-seo" className="link-arrow">
                  Technical SEO service
                  <ExternalLink aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="Next step"
        title="Start with evidence, not a pitch."
        description="Send the URL and a sentence about the goal. We will tell you what we can see and whether a deeper engagement is worth discussing."
        primary={{ label: 'Request a consultation', href: '/consultation' }}
        secondary={{ label: 'Browse services', href: '/services' }}
      />
    </>
  )
}
