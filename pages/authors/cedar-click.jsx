import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import Seo from '../../components/Seo'
import PageHero from '../../components/PageHero'
import CTASection from '../../components/CTASection'
import { Eyebrow, Reveal, SectionHeading } from '../../components/ui'
import { photos } from '../../data/images'
import { articles } from '../../data/articles'
import { blogPosts } from '../../data/blog'
import { site } from '../../data/site'
import { ORG_ID, WEBSITE_ID } from '../../lib/schema'
import { formatDate } from '../../lib/format'

const standards = [
  'We name the original source for time-sensitive claims and link to official documentation where possible.',
  'We distinguish established guidance from opinion and label illustrative examples clearly.',
  'We do not publish invented authors, credentials, client results or testimonials.',
  'We date every article and record material reviews.',
  'We correct factual errors openly and keep a correction note on the page.',
  'We use AI as a research and editing aid only; a human reviews every published piece.',
]

export default function EditorialAuthorPage() {
  const authorUrl = `${site.url}/authors/cedar-click`
  const reviewed = [...articles, ...blogPosts]
    .map((post) => ({
      ...post,
      section: articles.includes(post) ? 'articles' : 'blog',
    }))
    .sort((a, b) => String(b.updated || b.date).localeCompare(String(a.updated || a.date)))
    .slice(0, 8)

  const profileLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${authorUrl}#profilepage`,
        url: authorUrl,
        name: 'Cedar Click Editorial',
        description: 'The Cedar Click editorial team writes and reviews the blog, articles, resources and service content on this website.',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': ORG_ID },
        inLanguage: 'en',
        mainEntity: {
          '@type': 'Organization',
          '@id': `${authorUrl}#organization`,
          name: 'Cedar Click Editorial',
          url: authorUrl,
          parentOrganization: { '@id': ORG_ID },
          description: 'Editorial team responsible for research, writing, review, dating and corrections at Cedar Click.',
          publishingPrinciples: `${site.url}/editorial-policy`,
          correctionsPolicy: `${site.url}/content-corrections`,
        },
      },
    ],
  }

  return (
    <>
      <Seo
        title="Cedar Click Editorial — Author Profile"
        description="How Cedar Click researches, writes, reviews and corrects its blog, articles, resources and service content. Editorial standards, authorship, corrections and contact information."
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileLd) }}
      />

      <PageHero
        eyebrow="Author"
        title="Cedar Click Editorial"
        description="Our blog and articles are written and reviewed by the Cedar Click editorial team. We do not publish invented author biographies or expert credentials."
        breadcrumbs={[{ label: 'About', href: '/about' }, { label: 'Cedar Click Editorial' }]}
        image={photos.notes}
        aside={
          <div className="rounded-3xl border border-line bg-white p-6 shadow-soft">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">Editorial contact</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Questions, corrections or source suggestions are welcome. A member of the editorial team reviews every message.
            </p>
            <a href="mailto:ItxMDK@proton.me?subject=Editorial%20enquiry" className="btn btn-primary mt-5 w-full">
              Email the editors
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        }
      />

      <section className="section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow>Editorial standards</Eyebrow>
                <h2 className="display-md mt-4">What we will and will not publish.</h2>
                <p className="lede mt-5">
                  Cedar Click publishes educational content for business owners and marketing teams. The standard is simple: be useful, be accurate and be honest about uncertainty.
                </p>
                <div className="mt-8 rounded-3xl border border-line bg-cream-soft p-6">
                  <p className="text-sm font-bold text-ink">A note on AI</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    AI tools support research, structuring and editing. They do not replace subject review. Every published piece is checked by a human before release.
                  </p>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <div className="space-y-3">
                {standards.map((item, index) => (
                  <Reveal key={item} delay={index * 40}>
                    <div className="flex items-start gap-3 rounded-2xl border border-line bg-white p-5">
                      <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <p className="text-sm leading-relaxed text-ink-soft">{item}</p>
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
              eyebrow="Review process"
              title="How each piece is checked before and after publication."
              description="Cedar Click Editorial is a team byline, not a fictional person. We publish the process instead of invented biographies or credentials."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ['Brief', 'Each piece starts from a real search question or buyer problem, with the intended reader and intent stated.'],
                ['Draft', 'A human writer drafts or heavily edits using primary platform documentation, official standards and direct practitioner experience.'],
                ['Review', 'A second editor checks factual claims, dates, links, structure and tone before publication. Time-sensitive claims are linked to primary sources.'],
                ['Update', 'Material updates change the page content and update date. Corrections are recorded under the correction policy rather than silently rewritten.'],
              ].map(([title, text], index) => (
                <div key={title} className="rounded-3xl border border-line bg-cream-soft p-5">
                  <span className="font-mono text-xs font-semibold text-brand-400">{String(index + 1).padStart(2, '0')}</span>
                  <h2 className="mt-2 font-display text-base font-semibold text-ink">{title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-xs leading-relaxed text-muted">
              Author / reviewer attribution: <strong className="font-semibold text-ink">Cedar Click Editorial</strong> · Reviewed by the Cedar Click editorial team · Content pages display publication and last-updated dates where applicable.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section border-y border-line bg-white">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Corrections"
              title="Found something wrong? Tell us."
              description="We correct factual errors and update the page with a correction note. If a source has changed, we want to know."
              align="center"
            />
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="mailto:ItxMDK@proton.me?subject=Content%20correction" className="btn btn-primary btn-lg">
                Report a correction
                <ArrowUpRight aria-hidden="true" />
              </a>
              <Link href="/content-corrections" className="btn btn-outline btn-lg">
                Read the correction policy
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Latest work"
              title="Recently published and reviewed."
              description="Every piece below carries an author attribution and a publication or update date."
            />
          </Reveal>
          <ul className="mt-8 divide-y divide-line rounded-3xl border border-line bg-white px-6">
            {reviewed.map((post) => (
              <li key={`${post.section}-${post.slug}`} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-500">
                    {post.section === 'articles' ? 'Guide' : 'Note'} · {post.category}
                  </span>
                  <Link
                    href={`/${post.section}/${post.slug}`}
                    className="mt-0.5 block font-display text-base font-semibold text-ink hover:text-brand-700"
                  >
                    {post.title}
                  </Link>
                </div>
                <span className="shrink-0 text-xs text-muted">
                  Updated {formatDate(post.updated || post.date)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="shell">
          <Reveal>
            <div className="grid gap-8 rounded-4xl border border-line bg-white p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <Eyebrow>Keep reading</Eyebrow>
                <h2 className="display-sm mt-3">Two separate content sections.</h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                  The blog covers current observations and practical notes. The articles are longer, evergreen guides with further reading. Both are dated and reviewed.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-4">
                <Link href="/blog" className="btn btn-primary">
                  Read the blog
                  <ArrowUpRight aria-hidden="true" />
                </Link>
                <Link href="/articles" className="btn btn-outline">
                  Read the articles
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="Beyond reading"
        title="Want this thinking applied to your business?"
        description="Bring us the problem. We will tell you what we would do first, second and not at all."
        primary={{ label: 'Request a consultation', href: '/consultation' }}
        secondary={{ label: 'Browse services', href: '/services' }}
      />
    </>
  )
}
