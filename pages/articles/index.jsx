import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, BookOpen, Clock3, Search } from 'lucide-react'
import Seo from '../../components/Seo'
import PageHero from '../../components/PageHero'
import PostCard from '../../components/PostCard'
import CoverImage from '../../components/CoverImage'
import CTASection from '../../components/CTASection'
import { Avatar, Reveal, SectionHeading } from '../../components/ui'
import { formatDate } from '../../lib/format'
import { postImage, photos } from '../../data/images'
import { itemListNode } from '../../lib/schema'
import { articleCategories, articles } from '../../data/articles'
import { glossaryTerms } from '../../data/glossary'
import { site } from '../../data/site'
import { allTagsFor, tagsFor } from '../../data/taxonomy'
import { tone as getTone } from '../../components/tones'

const categories = ['All', ...articleCategories]
const tags = allTagsFor('articles')

export default function ArticlesPage() {
  const [active, setActive] = useState('All')
  const [query, setQuery] = useState('')
  const featured = articles[0]
  const filtered = useMemo(() => {
    const rest = articles.slice(1)
    const q = query.trim().toLowerCase()
    return rest.filter((article) => {
      if (active !== 'All' && article.category !== active) return false
      if (!q) return true
      const haystack = [article.title, article.excerpt, article.category, ...(tagsFor('articles', article.slug) || [])]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [active, query])

  const featuredTone = getTone(featured.tone)

  return (
    <>
      <Seo
        title="Digital Marketing Articles & SEO Guides"
        description="In-depth digital marketing guides from Cedar Click: SEO, AEO, GEO, content strategy, paid media, CRO, lifecycle, analytics and brand. Updated for 2026."
        pageType="CollectionPage"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              itemListNode({
                name: 'Cedar Click articles and guides',
                items: articles.map((article) => ({
                  name: article.title,
                  url: `/articles/${article.slug}`,
                })),
              }),
            ],
          }),
        }}
      />

      <PageHero
        eyebrow="Articles · Deep dives"
        title="Digital marketing guides, written to be used."
        description="Practical guides on the disciplines behind the work: search visibility, paid media, content, conversion, lifecycle and measurement. Each one is updated when the landscape changes."
        breadcrumbs={[{ label: 'Articles' }]}
        image={photos.writing}
        aside={
          <div className="rounded-3xl border border-line bg-white p-6 shadow-soft">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-muted">
              <BookOpen className="h-3.5 w-3.5 text-brand-500" aria-hidden="true" />
              Start here
            </div>
            <Link href="/articles/digital-marketing-a-to-z" className="group mt-3 block">
              <p className="font-display text-xl font-semibold leading-snug text-ink transition-colors group-hover:text-brand-700">
                The A–Z of digital marketing in 2026
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Every important term, channel and discipline — from AEO to zero-click search.
              </p>
              <span className="link-arrow mt-3">
                Read the guide
                <ArrowUpRight aria-hidden="true" />
              </span>
            </Link>
            <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-muted">
              Prefer definitions over long reads? Use the{' '}
              <Link href="/glossary" className="font-semibold text-brand-700 underline underline-offset-2">
                A–Z glossary
              </Link>
              .
            </p>
          </div>
        }
      />

      <section className="section">
        <div className="shell">
          <Reveal>
            <Link
              href={`/articles/${featured.slug}`}
              className="group grid overflow-hidden rounded-4xl border border-line bg-white transition-all duration-300 hover:border-brand-200 hover:shadow-lift lg:grid-cols-[1.15fr_0.85fr]"
            >
              <div className="flex flex-col justify-between p-7 sm:p-10">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em]">
                    <span className={`rounded-full border px-2.5 py-1 ${featuredTone.badge}`}>{featured.category}</span>
                    <span className="text-muted">Flagship guide</span>
                  </div>
                  <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight text-ink transition-colors group-hover:text-brand-700 sm:text-4xl">
                    {featured.title}
                  </h2>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{featured.excerpt}</p>
                </div>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                  <div className="flex items-center gap-3">
                    <Avatar initials={featured.author.slice(0, 2).toUpperCase()} tone={featured.tone} />
                    <div>
                      <div className="text-sm font-bold text-ink">{featured.author}</div>
                      <div className="text-xs text-muted">
                        Updated {formatDate(featured.updated)} · {featured.readTime}
                      </div>
                    </div>
                  </div>
                  <span className="link-arrow">
                    Read the guide
                    <ArrowUpRight aria-hidden="true" />
                  </span>
                </div>
              </div>
              <div className="relative min-h-[300px] overflow-hidden">
                <div className="absolute inset-0">
                  <CoverImage
                    src={postImage(featured.slug).src}
                    alt={postImage(featured.slug).alt}
                    tone={featured.tone}
                    overlay
                    zoom={false}
                    className="h-full w-full"
                    sizes="(max-width: 1024px) 100vw, 45vw"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 dot-grid opacity-15" aria-hidden="true" />
                <div className="absolute bottom-10 left-10 right-10 rounded-3xl border border-white/20 bg-brand-950/35 p-5 backdrop-blur">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-white/70">A–Z · 2026</p>
                  <p className="mt-3 font-display text-4xl font-semibold leading-none tracking-tight text-white/95">26 letters.</p>
                  <p className="mt-1 font-display text-4xl font-semibold leading-none tracking-tight text-white/70">One clear map.</p>
                </div>
              </div>
            </Link>
          </Reveal>

          <div className="mt-14 flex flex-col gap-5">
            <div className="relative max-w-xl">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
              <label htmlFor="article-search" className="sr-only">Search articles</label>
              <input
                id="article-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search the articles…"
                className="field pl-11"
              />
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by topic">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActive(category)}
                    aria-pressed={active === category}
                    className={`rounded-full border px-4 py-2 text-xs font-bold transition-all ${
                      active === category
                        ? 'border-brand-700 bg-brand-700 text-white shadow-soft'
                        : 'border-line bg-white text-ink-soft hover:border-brand-300 hover:text-brand-700'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <p className="text-xs font-semibold text-muted" aria-live="polite">
                {filtered.length} {filtered.length === 1 ? 'guide' : 'guides'}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-line pt-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">Tags</span>
              {tags.map((tag) => (
                <Link
                  key={tag.slug}
                  href={`/articles/tag/${tag.slug}`}
                  className="rounded-full border border-line bg-white px-2.5 py-1 text-[11px] font-semibold text-ink-soft transition hover:border-brand-300 hover:text-brand-700"
                >
                  {tag.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article, index) => (
              <Reveal key={article.slug} delay={(index % 3) * 60} className="h-full">
                <div className="h-full rounded-3xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift">
                  <PostCard post={article} basePath="/articles" className="h-full" />
                </div>
              </Reveal>
            ))}
          </div>

          {filtered.length === 0 ? (
            <p className="mt-16 text-center text-sm text-muted">Nothing published in this topic yet. Check back soon.</p>
          ) : null}
        </div>
      </section>

      <section className="section border-y border-line bg-white">
        <div className="shell">
          <Reveal>
            <div className="rounded-4xl border border-line bg-cream-soft p-7 sm:p-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <SectionHeading
                    eyebrow="Reference"
                    title="Every term, from A to Z."
                    description={`A living glossary of ${glossaryTerms.length} digital marketing terms — search, paid media, analytics, content, lifecycle and AI. Written in plain language and linked to the relevant service.`}
                  />
                </div>
                <div className="lg:col-span-4">
                  <div className="flex flex-col gap-3 lg:items-end">
                    <Link href="/glossary" className="btn btn-primary">
                      Open the glossary
                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                    <Link href="/resources" className="btn btn-outline">
                      Free checklists &amp; templates
                    </Link>
                  </div>
                  <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted lg:justify-end">
                    <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                    Updated regularly
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="shell">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <SectionHeading
                  eyebrow="Cedar Notes, monthly"
                  title="One useful brief, once a month."
                  description="A short email with the search shifts, creative lessons and measurement ideas worth acting on."
                />
              </div>
              <div className="lg:col-span-5">
                <a
                  href={`mailto:${site.email}?subject=Subscribe%20to%20Cedar%20Notes`}
                  className="group flex items-center justify-between gap-4 rounded-3xl border border-line bg-white p-5 transition-all hover:border-brand-200 hover:shadow-soft"
                >
                  <div>
                    <p className="text-sm font-bold text-ink">Subscribe by email</p>
                    <p className="mt-1 text-xs text-muted">Write to {site.email}</p>
                  </div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-700 text-white transition-transform group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="From guide to plan"
        title="Want the thinking turned into a plan?"
        description="Bring us the goal and the constraint. We will map the shortest credible route and tell you what we would do first."
        primary={{ label: 'Book a strategy call', href: '/contact' }}
        secondary={{ label: 'See the services', href: '/services' }}
      />
    </>
  )
}
