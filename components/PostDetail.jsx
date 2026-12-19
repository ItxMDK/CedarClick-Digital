import Link from 'next/link'
import { ArrowUpRight, CalendarDays, Clock3, ExternalLink } from 'lucide-react'
import { FaLinkedinIn, FaXTwitter } from 'react-icons/fa6'
import Seo from './Seo'
import PostCard from './PostCard'
import CoverImage from './CoverImage'
import CTASection from './CTASection'
import RelatedReading from './RelatedReading'
import { Avatar, Breadcrumbs, Reveal, SectionHeading } from './ui'
import { formatDate } from '../lib/format'
import { site } from '../data/site'
import { postImage } from '../data/images'
import { ORG_ID, WEBSITE_ID, breadcrumbNode } from '../lib/schema'
import { tagToSlug, categoryToSlug } from '../data/taxonomy'
import { tone as getTone } from './tones'

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

export default function PostDetail({
  post,
  related,
  basePath,
  sectionLabel,
  sectionHref,
  bodyLabel = 'In this guide',
  tags = [],
  sources = [],
  services = [],
  postResources = [],
}) {
  const t = getTone(post.tone)
  const headings = post.content.filter((section) => section.heading)
  const shareUrl = `${site.url}${basePath}/${post.slug}`
  const shareText = encodeURIComponent(post.title)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${shareUrl}#article`,
        headline: post.title,
        description: post.excerpt,
        image: [
          postImage(post.slug).src.startsWith('http')
            ? postImage(post.slug).src
            : `${site.url}${postImage(post.slug).src}`,
        ],
        datePublished: post.date,
        dateModified: post.updated || post.date,
        inLanguage: 'en',
        author: {
          '@type': 'Organization',
          name: post.author,
          url: `${site.url}/authors/cedar-click`,
        },
        reviewedBy: {
          '@type': 'Organization',
          '@id': ORG_ID,
          name: `${site.name} editorial team`,
        },
        publisher: { '@id': ORG_ID },
        isPartOf: { '@id': WEBSITE_ID },
        mainEntityOfPage: shareUrl,
        articleSection: post.category,
        ...(tags.length ? { keywords: tags.join(', ') } : {}),
        ...(sources.length ? { citation: sources.map((source) => source.href) } : {}),
      },
      breadcrumbNode([
        { name: 'Home', url: '/' },
        { name: sectionLabel, url: sectionHref },
        { name: post.category, url: `${sectionHref}/category/${categoryToSlug(post.category)}` },
        { name: post.title, url: shareUrl },
      ]),
    ],
  }

  return (
    <>
      <Seo
        title={post.title}
        description={post.excerpt}
        type="article"
        image={postImage(post.slug).src}
        publishedTime={post.date}
        modifiedTime={post.updated || post.date}
        section={post.category}
        tags={tags}
        author={{ name: post.author }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="relative overflow-hidden border-b border-line bg-cream-soft">
        <div className="pointer-events-none absolute inset-0 paper-texture" aria-hidden="true" />
        <div className="shell relative py-12 sm:py-16">
          <Breadcrumbs items={[{ label: sectionLabel, href: sectionHref }, { label: post.category, href: `${sectionHref}/category/${categoryToSlug(post.category)}` }]} />
          <div className="mt-9 max-w-4xl">
            <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.16em]">
              <span className={`rounded-full border px-2.5 py-1 ${t.badge}`}>{post.category}</span>
              <span className="text-muted">{formatDate(post.date)}</span>
              <span className="flex items-center gap-1 text-muted">
                <Clock3 className="h-3 w-3" aria-hidden="true" />
                {post.readTime}
              </span>
              {post.updated && post.updated !== post.date ? (
                <span className="flex items-center gap-1 text-brand-600">
                  <CalendarDays className="h-3 w-3" aria-hidden="true" />
                  Updated {formatDate(post.updated)}
                </span>
              ) : null}
            </div>
            <h1 className="display-lg mt-5">{post.title}</h1>
            <p className="lede mt-5 max-w-2xl">{post.excerpt}</p>

            {tags.length ? (
              <div className="mt-5 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`${sectionHref}/tag/${tagToSlug(tag)}`}
                    className="chip hover:border-brand-300 hover:text-brand-700"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            ) : null}

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3">
                <Avatar initials={post.author.slice(0, 2).toUpperCase()} tone={post.tone} />
                <div>
                  <div className="text-sm font-bold text-ink">{post.author}</div>
                  <div className="text-xs text-muted">{post.authorRole}</div>
                </div>
              </div>
              <span className="hidden h-8 w-px bg-line sm:block" aria-hidden="true" />
              <div className="flex items-center gap-2">
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Share this article on LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-muted transition hover:border-brand-300 hover:text-brand-700"
                >
                  <FaLinkedinIn className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={`https://x.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Share this article on X"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white text-muted transition hover:border-brand-300 hover:text-brand-700"
                >
                  <FaXTwitter className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className={`h-1.5 w-full bg-gradient-to-r ${t.gradient}`} aria-hidden="true" />
      </section>

      <section className="section">
        <div className="shell">
          <CoverImage
            src={postImage(post.slug).src}
            alt={postImage(post.slug).alt}
            tone={post.tone}
            priority
            className="mb-12 aspect-[16/9] rounded-4xl border border-line shadow-soft sm:aspect-[2/1]"
            sizes="(max-width: 1024px) 100vw, 1100px"
          />
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <article className="lg:col-span-8">
              <div className="prose-article max-w-3xl">
                {post.content.map((section, index) => {
                  const id = section.heading ? slugify(section.heading) : undefined
                  return (
                    <div key={index} id={id}>
                      {section.heading ? <h2>{section.heading}</h2> : null}
                      {section.paragraphs
                        ? section.paragraphs.map((paragraph, pIndex) => (
                            <p
                              key={pIndex}
                              className={index === 0 && pIndex === 0 ? 'text-lg leading-relaxed text-ink sm:text-xl' : ''}
                            >
                              {paragraph}
                            </p>
                          ))
                        : null}
                      {section.list ? (
                        <ul>
                          {section.list.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      ) : null}
                      {section.after ? section.after.map((paragraph, aIndex) => <p key={aIndex}>{paragraph}</p>) : null}
                    </div>
                  )
                })}
              </div>

              <div className="mt-12 flex flex-col gap-4 rounded-3xl border border-line bg-cream-soft p-6 sm:flex-row sm:items-start">
                <Avatar initials={post.author.slice(0, 2).toUpperCase()} tone={post.tone} size="lg" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">Written by</p>
                  <p className="mt-1 font-display text-lg font-semibold text-ink">{post.author}</p>
                  <p className="text-xs text-muted">{post.authorRole}, {site.name}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    Written and reviewed by the Cedar Click editorial team · Published {formatDate(post.date)}
                    {post.updated && post.updated !== post.date ? ` · Updated ${formatDate(post.updated)}` : ''}. Read more about{' '}
                    <Link href="/authors/cedar-click" className="font-semibold text-brand-700 underline underline-offset-2">
                      our editorial process
                    </Link>
                    , or{' '}
                    <Link href="/contact" className="font-semibold text-brand-700 underline underline-offset-2">
                      get in touch
                    </Link>{' '}
                    to discuss the ideas in this piece.
                  </p>
                </div>
              </div>

              {services.length ? (
                <div className="mt-8 rounded-3xl border border-line bg-white p-6 sm:p-8">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-500">Related services</p>
                  <h2 className="mt-2 font-display text-xl font-semibold text-ink">Need help applying this?</h2>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                    These are the Cedar Click services that turn the ideas above into a working programme.
                  </p>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                    {services.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="group flex h-full flex-col justify-between gap-3 rounded-2xl border border-line bg-cream-soft p-4 transition-colors hover:border-brand-200"
                        >
                          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-500">
                            {item.meta}
                          </span>
                          <span className="flex items-center justify-between gap-2 text-sm font-semibold leading-snug text-ink group-hover:text-brand-700">
                            {item.label}
                            <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-brand-700" aria-hidden="true" />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {postResources.length ? (
                <div className="mt-8">
                  <RelatedReading
                    title="Resources to use with this guide"
                    description="Original checklists, templates and frameworks from Cedar Click."
                    links={postResources}
                  />
                </div>
              ) : null}
            </article>

            <aside className="lg:col-span-4">
              <div className="space-y-5 lg:sticky lg:top-28">
                {headings.length ? (
                  <nav aria-label="On this page" className="rounded-3xl border border-line bg-white p-6">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">{bodyLabel}</p>
                    <ol className="mt-4 space-y-2.5">
                      {headings.map((section, index) => (
                        <li key={section.heading}>
                          <a
                            href={`#${slugify(section.heading)}`}
                            className="group flex items-start gap-3 text-sm leading-snug text-ink-soft transition-colors hover:text-brand-700"
                          >
                            <span className="mt-0.5 font-mono text-[10px] font-semibold text-brand-300">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            {section.heading}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                ) : null}

                <div className="rounded-3xl bg-brand-950 p-6 text-cream">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-200/70">Applied thinking</p>
                  <p className="mt-3 font-display text-xl font-semibold leading-snug">
                    Want this kind of clarity on your own growth?
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-brand-100/65">
                    A thirty-minute call is usually enough to find the real constraint.
                  </p>
                  <Link href="/contact" className="btn btn-amber btn-sm mt-5 w-full">
                    Book a strategy call
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                </div>

                <div className="rounded-3xl border border-line bg-white p-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">Keep reading</p>
                  <ul className="mt-4 space-y-3">
                    {related.slice(0, 2).map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`${basePath}/${item.slug}`}
                          className="group block border-b border-line pb-3 last:border-0 last:pb-0"
                        >
                          <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-brand-500">
                            {item.category}
                          </span>
                          <span className="mt-1 block text-sm font-semibold leading-snug text-ink transition-colors group-hover:text-brand-700">
                            {item.title}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {sources.length ? (
                  <div className="rounded-3xl border border-line bg-white p-6">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">Further reading</p>
                    <ul className="mt-4 space-y-3">
                      {sources.map((source) => (
                        <li key={source.href}>
                          <a
                            href={source.href}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="group flex items-start gap-2 text-sm leading-snug text-ink-soft transition-colors hover:text-brand-700"
                          >
                            <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-400" aria-hidden="true" />
                            {source.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-[11px] leading-relaxed text-muted">
                      External links are provided for further reading. Verify current guidance with the source.
                    </p>
                  </div>
                ) : null}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-cream">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow={`More from ${sectionLabel}`}
              title="Keep the useful ideas coming."
              action={<Link href={sectionHref} className="link-arrow">All {sectionLabel.toLowerCase()} <ArrowUpRight aria-hidden="true" /></Link>}
            />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 60} className="h-full">
                <div className="h-full rounded-3xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift">
                  <PostCard post={item} basePath={basePath} className="h-full" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="From reading to doing"
        title="Bring us the messy version."
        description="You do not need a finished brief. A clear description of the business goal is enough to have a useful first conversation."
        primary={{ label: 'Talk to Cedar Click', href: '/contact' }}
        secondary={{ label: 'Explore services', href: '/services' }}
      />
    </>
  )
}
