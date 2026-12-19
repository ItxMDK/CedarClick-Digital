import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Radio, Search } from 'lucide-react'
import Seo from '../../components/Seo'
import PageHero from '../../components/PageHero'
import PostCard from '../../components/PostCard'
import CoverImage from '../../components/CoverImage'
import CTASection from '../../components/CTASection'
import { Avatar, Reveal, SectionHeading } from '../../components/ui'
import { formatDate } from '../../lib/format'
import { postImage, photos } from '../../data/images'
import { itemListNode } from '../../lib/schema'
import { blogCategories, blogPosts } from '../../data/blog'
import { site } from '../../data/site'
import { allTagsFor, tagsFor } from '../../data/taxonomy'
import { tone as getTone } from '../../components/tones'

const categories = ['All', ...blogCategories]
const tags = allTagsFor('blog')

export default function BlogPage() {
  const [active, setActive] = useState('All')
  const [query, setQuery] = useState('')
  const featured = blogPosts[0]
  const filtered = useMemo(() => {
    const rest = blogPosts.slice(1)
    const q = query.trim().toLowerCase()
    return rest.filter((post) => {
      if (active !== 'All' && post.category !== active) return false
      if (!q) return true
      const haystack = [post.title, post.excerpt, post.category, ...(tagsFor('blog', post.slug) || [])]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [active, query])

  const featuredTone = getTone(featured.tone)

  return (
    <>
      <Seo
        title="Digital Marketing Insights: SEO & AI Search"
        description="Cedar Notes, the Cedar Click blog: current notes on SEO, AI search visibility, paid media, content and measurement — written by the team doing the work."
        pageType="CollectionPage"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              itemListNode({
                name: 'Cedar Notes — the Cedar Click blog',
                items: blogPosts.map((post) => ({
                  name: post.title,
                  url: `/blog/${post.slug}`,
                })),
              }),
            ],
          }),
        }}
      />

      <PageHero
        eyebrow="Cedar Notes · Blog"
        title="Marketing notes: what changed this week."
        description="Short, current notes on search, AI answers, paid media, content and measurement. Written for operators who need to make a decision, not collect another newsletter."
        breadcrumbs={[{ label: 'Blog' }]}
        image={photos.notes}
        aside={
          <div className="rounded-3xl border border-line bg-white p-6 shadow-soft">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-muted">
              <Radio className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
              Publishing rhythm
            </div>
            <p className="mt-3 font-display text-3xl font-semibold leading-tight text-brand-800">
              Weekly-ish.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              When there is something genuinely useful to say. No filler calendar, no recycled headlines.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
              {blogCategories.slice(0, 5).map((category) => (
                <span key={category} className="chip">
                  {category}
                </span>
              ))}
            </div>
            <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-muted">
              Looking for long-form guides instead?{' '}
              <Link href="/articles" className="font-semibold text-brand-700 underline underline-offset-2">
                Read the articles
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
              href={`/blog/${featured.slug}`}
              className="group grid overflow-hidden rounded-4xl border border-line bg-white transition-all duration-300 hover:border-brand-200 hover:shadow-lift lg:grid-cols-2"
            >
              <div className="flex flex-col justify-between p-7 sm:p-10">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em]">
                    <span className={`rounded-full border px-2.5 py-1 ${featuredTone.badge}`}>{featured.category}</span>
                    <span className="text-muted">Latest note</span>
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
                        {formatDate(featured.date)} · {featured.readTime}
                      </div>
                    </div>
                  </div>
                  <span className="link-arrow">
                    Read the note
                    <ArrowUpRight aria-hidden="true" />
                  </span>
                </div>
              </div>
              <div className="relative min-h-[280px] overflow-hidden">
                <div className="absolute inset-0">
                  <CoverImage
                    src={postImage(featured.slug).src}
                    alt={postImage(featured.slug).alt}
                    tone={featured.tone}
                    overlay
                    zoom={false}
                    className="h-full w-full"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div className="relative flex h-full flex-col justify-between p-8">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                    Cedar Notes
                  </span>
                  <div>
                    <p className="font-display text-5xl font-semibold tracking-tight text-white/95">Search</p>
                    <p className="font-display text-5xl font-semibold tracking-tight text-white/65">moved.</p>
                  </div>
                </div>
              </div>
            </Link>
          </Reveal>

          <div className="mt-14 flex flex-col gap-5">
            <div className="relative max-w-xl">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
              <label htmlFor="blog-search" className="sr-only">Search blog posts</label>
              <input
                id="blog-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search the blog…"
                className="field pl-11"
              />
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter blog posts by topic">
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
                {filtered.length} {filtered.length === 1 ? 'note' : 'notes'}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-line pt-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">Tags</span>
              {tags.map((tag) => (
                <Link
                  key={tag.slug}
                  href={`/blog/tag/${tag.slug}`}
                  className="rounded-full border border-line bg-white px-2.5 py-1 text-[11px] font-semibold text-ink-soft transition hover:border-brand-300 hover:text-brand-700"
                >
                  {tag.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((post, index) => (
              <Reveal key={post.slug} delay={(index % 3) * 60} className="h-full">
                <div className="h-full rounded-3xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift">
                  <PostCard post={post} basePath="/blog" className="h-full" />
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
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Two kinds of reading"
                title="Notes for now. Guides for depth."
                description="The blog tracks what is changing and what we are testing. The articles go deep on the disciplines behind the work."
              />
            </div>
            <div className="lg:col-span-5">
              <div className="grid gap-3">
                <Link
                  href="/articles"
                  className="group flex items-center justify-between gap-4 rounded-3xl border border-line bg-cream-soft p-5 transition-all hover:border-brand-200 hover:shadow-soft"
                >
                  <div>
                    <p className="text-sm font-bold text-ink">Long-form articles</p>
                    <p className="mt-1 text-xs text-muted">SEO, AEO, GEO, CRO and more</p>
                  </div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-700 text-white transition-transform group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
                <Link
                  href="/resources"
                  className="group flex items-center justify-between gap-4 rounded-3xl border border-line bg-cream-soft p-5 transition-all hover:border-brand-200 hover:shadow-soft"
                >
                  <div>
                    <p className="text-sm font-bold text-ink">Free resources</p>
                    <p className="mt-1 text-xs text-muted">Checklists, templates and frameworks</p>
                  </div>
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-700 text-white transition-transform group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
                <Link
                  href="/glossary"
                  className="group flex items-center justify-between gap-4 rounded-3xl border border-line bg-cream-soft p-5 transition-all hover:border-brand-200 hover:shadow-soft"
                >
                  <div>
                    <p className="text-sm font-bold text-ink">A–Z marketing glossary</p>
                    <p className="mt-1 text-xs text-muted">Every term, explained plainly</p>
                  </div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-700 text-white transition-transform group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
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
                  description="A short email with the search shifts, creative lessons and measurement ideas worth acting on. No newsletter theatre."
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
        eyebrow="Beyond reading"
        title="Want this thinking applied to your business?"
        description="Bring us the problem. We will tell you what we would do first, second and not at all."
        primary={{ label: 'Book a strategy call', href: '/contact' }}
        secondary={{ label: 'Browse services', href: '/services' }}
      />
    </>
  )
}
