import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import CTASection from '../components/CTASection'
import { Reveal, SectionHeading } from '../components/ui'
import { servicesByCategory } from '../data/services'
import { industries } from '../data/industries'
import { blogPosts } from '../data/blog'
import { articles } from '../data/articles'
import { resources } from '../data/resources'

const mainPages = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/global', 'Global coverage'],
  ['/why-cedar-click', 'Why Cedar Click'],
  ['/services', 'All services'],
  ['/industries', 'Industries'],
  ['/work', 'Work & engagement models'],
  ['/case-studies', 'Case study policy'],
  ['/process', 'Process'],
  ['/team', 'Practice areas'],
  ['/testimonials', 'Client experience'],
  ['/blog', 'Blog'],
  ['/articles', 'Articles'],
  ['/resources', 'Free resources'],
  ['/glossary', 'A–Z glossary'],
  ['/consultation', 'Request a consultation'],
  ['/website-audit', 'Free website audit'],
  ['/engagement', 'How engagement works'],
  ['/faq', 'FAQ'],
  ['/careers', 'Careers'],
  ['/contact', 'Contact'],
  ['/authors/cedar-click', 'Cedar Click Editorial'],
]

const legalPages = [
  ['/privacy', 'Privacy Policy'],
  ['/terms', 'Terms & Conditions'],
  ['/cookie-policy', 'Cookie Policy'],
  ['/disclaimer', 'Disclaimer'],
  ['/accessibility', 'Accessibility Statement'],
  ['/editorial-policy', 'Editorial Policy'],
  ['/content-corrections', 'Content Correction Policy'],
]

export default function HtmlSitemapPage() {
  return (
    <>
      <Seo
        title="Sitemap"
        description="A human-readable sitemap of Cedar Click: main pages, service categories, all services, industries, blog posts, articles and legal pages."
      />

      <PageHero
        eyebrow="Sitemap"
        title="Every public page, in one place."
        description="A human-readable index of the site. The XML sitemap for search engines is available at /sitemap.xml."
        breadcrumbs={[{ label: 'Sitemap' }]}
        actions={
          <a href="/sitemap.xml" className="btn btn-outline">
            View XML sitemap
            <ArrowUpRight aria-hidden="true" />
          </a>
        }
      />

      <section className="section">
        <div className="shell space-y-14">
          <Reveal>
            <SectionHeading eyebrow="Main pages" title="Start here." />
            <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {mainPages.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-sm font-semibold text-ink-soft hover:text-brand-700">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <SectionHeading eyebrow="Services" title="Service categories." />
            <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {servicesByCategory.map((category) => (
                <li key={category.slug}>
                  <Link href={`/services/category/${category.slug}`} className="text-sm font-semibold text-ink-soft hover:text-brand-700">
                    {category.title} ({category.services.length})
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <SectionHeading eyebrow="All services" title="Individual service pages." />
            <div className="mt-6 columns-1 gap-8 sm:columns-2 lg:columns-3">
              {servicesByCategory.map((category) => (
                <div key={category.slug} className="mb-8 break-inside-avoid">
                  <h3 className="border-b border-line pb-2 font-display text-base font-semibold text-ink">
                    {category.shortTitle}
                  </h3>
                  <ul className="mt-3 space-y-1.5">
                    {category.services.map((service) => (
                      <li key={service.slug}>
                        <Link href={`/services/${service.slug}`} className="text-sm text-ink-soft hover:text-brand-700">
                          {service.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <SectionHeading eyebrow="Industries" title="Sector guides." />
            <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {industries.map((industry) => (
                <li key={industry.slug}>
                  <Link href={`/industries/${industry.slug}`} className="text-sm font-semibold text-ink-soft hover:text-brand-700">
                    {industry.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <SectionHeading eyebrow="Blog" title="Cedar Notes." />
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {blogPosts.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className="text-sm text-ink-soft hover:text-brand-700">
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <SectionHeading eyebrow="Articles" title="In-depth guides." />
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {articles.map((article) => (
                <li key={article.slug}>
                  <Link href={`/articles/${article.slug}`} className="text-sm text-ink-soft hover:text-brand-700">
                    {article.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <SectionHeading eyebrow="Resources" title="Checklists, templates and frameworks." />
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {resources.map((resource) => (
                <li key={resource.slug}>
                  <Link href={`/resources/${resource.slug}`} className="text-sm font-semibold text-ink-soft hover:text-brand-700">
                    {resource.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal>
            <SectionHeading eyebrow="Policies" title="Legal and editorial." />
            <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {legalPages.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-sm font-semibold text-ink-soft hover:text-brand-700">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="Lost?"
        title="Tell us what you are looking for."
        description="If you cannot find a page or a capability, ask directly. We will point you to the right resource."
        primary={{ label: 'Contact us', href: '/contact' }}
        secondary={{ label: 'Browse services', href: '/services' }}
      />
    </>
  )
}
