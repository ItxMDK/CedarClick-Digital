import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import Seo from '../components/Seo'
import HeroPanel from '../components/HeroPanel'
import LogoMarquee from '../components/LogoMarquee'
import CoverImage, { PhotoStrip } from '../components/CoverImage'
import FaqList from '../components/FaqList'
import ServiceCard from '../components/ServiceCard'
import ProjectCard from '../components/ProjectCard'
import CTASection from '../components/CTASection'
import ServiceIcon, { GlowRing } from '../components/ServiceIcon'
import { ArrowLink, Eyebrow, Reveal, SectionHeading, Stat } from '../components/ui'
import {
  featuredServices,
  servicesByCategory,
  serviceCount,
} from '../data/services'
import { projects } from '../data/projects'
import { blogPosts } from '../data/blog'
import { articles } from '../data/articles'
import { glossaryTerms } from '../data/glossary'
import { homeCollage, postImage } from '../data/images'
import {
  commitments,
  growthPillars,
  homeFaqs,
  principles,
  processSteps,
  stats,
} from '../data/site'
import { industries as industryGuides } from '../data/industries'
import { trackEvent } from '../lib/analytics'
import { tone as getTone } from '../components/tones'

export default function Home() {
  const featuredProjects = projects.filter((project) => project.featured).slice(0, 3)
  const latestBlog = blogPosts.slice(0, 3)
  const latestArticles = articles.slice(0, 3)

  return (
    <>
      <Seo
        title="Digital Marketing Agency for SEO, AEO & GEO"
        description={`Full-service digital marketing agency for SEO, AEO, GEO, paid media, content and web. ${serviceCount} services, senior-led delivery, clients worldwide.`}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-cream">
        <div className="pointer-events-none absolute inset-0 paper-texture" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 line-grid opacity-50" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -left-44 top-24 h-[440px] w-[440px] rounded-full border border-brand-100/70"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-24 top-44 h-[240px] w-[240px] rounded-full bg-amber-200/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="shell relative py-14 sm:py-20 lg:py-24">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-line bg-white/75 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-soft backdrop-blur sm:text-[11px]">
                <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                Full-service agency · {serviceCount} services
                <span className="text-line" aria-hidden="true">/</span>
                <span className="text-brand-700">SEO · AEO · GEO</span>
              </div>

              <h1 className="display-xl mt-6 relative inline-block">
                A digital marketing
                <br className="hidden sm:block" /> agency that{' '}
                <span className="accent-underline">clicks</span>.
                <span className="absolute top-1/2 -right-6 text-amber-400 text-xs font-bold opacity-60 transform -translate-y-1/2"></span>
              </h1>

              <p className="lede mt-6 max-w-xl">
                Cedar Click is a full-service digital marketing agency delivering {serviceCount} services across search, paid media, content, social, web and analytics. We build growth programmes measured on pipeline and revenue — not on how busy the month looked. Local businesses, e-commerce stores, SaaS teams and professional practices all welcome.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/consultation"
                  className="btn btn-primary btn-lg"
                  data-cta-explicit="true"
                  data-track-location="home_hero"
                  onClick={() =>
                    trackEvent('primary_cta_click', {
                      placement: 'home_hero',
                      label: 'Request a consultation',
                      destination: '/consultation',
                    })
                  }
                >
                  Request a consultation
                  <ArrowUpRight aria-hidden="true" />
                </Link>
                <Link href="/services" className="btn btn-outline btn-lg">
                  Explore all {serviceCount} services
                </Link>
              </div>

              <div className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-6">
                {stats.slice(0, 3).map((stat) => (
                  <div key={stat.label}>
                    <div className="font-display text-2xl font-semibold tracking-tight text-brand-800 sm:text-3xl">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted sm:text-[11px]">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroPanel />
            </div>
          </div>
        </div>
      </section>

      <LogoMarquee />

      {/* Inside the agency */}
      <section className="section border-b border-line bg-white">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Inside the agency"
              title="A small senior team, working in the open."
              description="Strategy, media, content and analytics sit in the same working sessions. You see the thinking as it happens — not a polished summary three weeks later."
              action={<ArrowLink href="/about">How the agency works</ArrowLink>}
            />
            <PhotoStrip
              className="mt-10"
              images={[
                { ...homeCollage[0], caption: 'Weekly working session' },
                { ...homeCollage[1], caption: 'Measurement review' },
                { ...homeCollage[2], caption: 'Planning workshop' },
              ]}
            />
          </Reveal>
        </div>
      </section>

      {/* Search visibility */}
      <section className="section bg-cream">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Search has changed"
              title="Be found. Be the answer. Be cited."
              description="Your buyers now meet you in ranked results, direct answers and AI-generated summaries. We run SEO, AEO and GEO as one visibility programme — because the foundations overlap and the reporting should tell the truth."
              action={<ArrowLink href="/articles/digital-marketing-a-to-z">The A–Z guide</ArrowLink>}
            />
          </Reveal>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {growthPillars.map((pillar, index) => (
              <Reveal key={pillar.key} delay={index * 60} className="h-full">
                <Link
                  href={pillar.href}
                  className="group flex h-full flex-col rounded-3xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex rounded-full border border-brand-100 bg-brand-50 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-brand-700">
                      {pillar.label}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted transition-colors group-hover:text-brand-700" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-ink group-hover:text-brand-700">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{pillar.description}</p>
                  <span className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-brand-600">Explore the service</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Service categories */}
      <section className="section border-y border-line bg-white">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="What we do"
              title={`${serviceCount} services. Twelve disciplines. One plan.`}
              description="Start with the channel that matches the constraint — or combine them into a full growth programme. Every service has a detail page, a clear process and a named senior lead."
              action={<ArrowLink href="/services">All {serviceCount} services</ArrowLink>}
            />
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {servicesByCategory.map((category, index) => {
              const t = getTone(category.tone)
              return (
                <Reveal key={category.slug} delay={(index % 3) * 50} className="h-full">
                  <Link
                    href={`/services/category/${category.slug}`}
                    className="group flex h-full gap-4 rounded-3xl border border-line bg-cream-soft p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:bg-white hover:shadow-lift"
                  >
                    <span className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ring-1 ${t.icon} transition-colors hover:ring-2 hover:ring-brand-500/20`}>
                      <GlowRing><ServiceIcon name={category.icon} className="h-5 w-5 text-brand-600" /></GlowRing>
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-2">
                        <span className="font-display text-base font-semibold text-ink group-hover:text-brand-700">
                          {category.title}
                        </span>
                        <span className="rounded-full bg-white px-1.5 py-0.5 font-mono text-[9px] font-bold text-muted ring-1 ring-line">
                          {category.services.length}
                        </span>
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-muted">{category.tagline}</span>
                    </span>
                  </Link>
                </Reveal>
              )
            })}
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.slice(0, 6).map((service, index) => (
              <Reveal key={service.slug} delay={(index % 3) * 50} className="h-full">
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="section bg-cream">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Engagement models"
              title="How we structure the work."
              description="Illustrative models for common business problems — not invented client results. Each one explains the approach and exactly how success is measured."
              action={<ArrowLink href="/work">All engagement models</ArrowLink>}
            />
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 70} className="h-full">
                <ProjectCard project={project} className="h-full" />
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-xs leading-relaxed text-muted">
            These are illustrative engagement models, not client case studies. Verified case studies are published only with written client permission.
          </p>
        </div>
      </section>

      {/* Process */}
      <section className="section border-y border-line bg-white">
        <div className="shell">
          <Reveal>
            <div className="rounded-4xl border border-line bg-cream-soft p-6 sm:p-10 lg:p-14">
              <SectionHeading
                eyebrow="How we work"
                title="A calm, visible growth process."
                description="No black boxes and no surprise reports at the end of the quarter. You see the work as it happens and know exactly what comes next."
                action={<ArrowLink href="/process">Inside the process</ArrowLink>}
              />

              <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {processSteps.map((step) => (
                  <div key={step.number} className="relative border-t-2 border-brand-100 pt-5">
                    <span className="absolute -top-[2px] left-0 h-[2px] w-10 bg-amber-400" aria-hidden="true" />
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-brand-500">{step.number}</span>
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">{step.duration}</span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-semibold text-ink">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
                    <ul className="mt-4 space-y-1.5">
                      {step.deliverables.map((deliverable) => (
                        <li key={deliverable} className="flex items-start gap-2 text-xs text-ink-soft">
                          <Check className="mt-0.5 h-3 w-3 shrink-0 text-brand-500" aria-hidden="true" />
                          {deliverable}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why us */}
      <section className="section bg-cream">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow>Why Cedar Click</Eyebrow>
                <h2 className="display-md mt-4">Built like an in-house growth team, without the hiring cycle.</h2>
                <p className="lede mt-5">
                  You get senior people who stay for the whole engagement, a shared rhythm with your team, and systems you own outright.
                </p>
                <div className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6">
                  <Stat value={stats[0].value} label={stats[0].label} />
                  <Stat value={stats[3].value} label={stats[3].label} />
                  <Stat value={stats[2].value} label={stats[2].label} />
                  <Stat value="100%" label="account ownership" />
                </div>
                <Link href="/about" className="btn btn-outline mt-8">
                  About the agency
                </Link>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                {principles.map((principle, index) => (
                  <Reveal key={principle.title} delay={index * 60} className="h-full">
                    <div className="flex h-full flex-col rounded-3xl border border-line bg-white p-6">
                      <span className="font-mono text-xs font-semibold text-brand-400">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-ink">
                        {principle.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{principle.description}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client experience */}
      <section className="relative overflow-hidden bg-brand-950 section">
        <div className="pointer-events-none absolute inset-0 line-grid opacity-10" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-brand-500/20 blur-3xl" aria-hidden="true" />

        <div className="shell relative">
          <Reveal>
            <SectionHeading
              light
              eyebrow="Client experience"
              title="What working with us looks like."
              description="No invented testimonials. These are the standards we commit to before a single invoice is issued."
              action={<ArrowLink href="/testimonials" light>Our experience standards</ArrowLink>}
            />
          </Reveal>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {commitments.slice(0, 3).map((item, index) => (
              <Reveal key={item.title} delay={index * 70} className="h-full">
                <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur">
                  <span className="font-mono text-xs font-semibold text-amber-300">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-cream">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-100/70">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Blog + Articles */}
      <section className="section bg-cream">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Latest thinking"
              title="Two feeds, both current."
              description="The blog tracks what changed this week. The articles go deep on the disciplines behind the work. Both are updated when the landscape moves."
            />
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <div className="flex items-end justify-between gap-4 border-b border-line pb-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-500">Cedar Notes</p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-ink">The blog</h3>
                </div>
                <ArrowLink href="/blog">All notes</ArrowLink>
              </div>
              <div className="mt-5 divide-y divide-line">
                {latestBlog.map((post) => (
                  <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex items-center gap-4 py-4">
                    <CoverImage
                      src={postImage(post.slug).src}
                      alt={postImage(post.slug).alt}
                      tone={post.tone}
                      wash={false}
                      className="h-16 w-16 shrink-0 rounded-xl"
                      sizes="64px"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-500">
                        {post.category} · {post.readTime}
                      </p>
                      <p className="mt-1 font-display text-base font-semibold leading-snug text-ink transition-colors group-hover:text-brand-700">
                        {post.title}
                      </p>
                    </div>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-brand-700" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-end justify-between gap-4 border-b border-line pb-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-500">Deep dives</p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-ink">The articles</h3>
                </div>
                <ArrowLink href="/articles">All guides</ArrowLink>
              </div>
              <div className="mt-5 divide-y divide-line">
                {latestArticles.map((article) => (
                  <Link key={article.slug} href={`/articles/${article.slug}`} className="group flex items-center gap-4 py-4">
                    <CoverImage
                      src={postImage(article.slug).src}
                      alt={postImage(article.slug).alt}
                      tone={article.tone}
                      wash={false}
                      className="h-16 w-16 shrink-0 rounded-xl"
                      sizes="64px"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-500">
                        {article.category} · {article.readTime}
                      </p>
                      <p className="mt-1 font-display text-base font-semibold leading-snug text-ink transition-colors group-hover:text-brand-700">
                        {article.title}
                      </p>
                    </div>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-brand-700" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* A–Z + industries */}
      <section className="section border-y border-line bg-white">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="rounded-4xl border border-line bg-cream-soft p-7 sm:p-10">
                  <Eyebrow>Reference</Eyebrow>
                  <h2 className="display-sm mt-4">A–Z, everything explained.</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {glossaryTerms.length}+ marketing terms, from answer engine optimization to zero-click search — defined in plain language and linked to the relevant service. Built for the moment a term appears in a meeting and everyone nods.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {['A', 'B', 'C', 'D', '…', 'X', 'Y', 'Z'].map((letter, index) => (
                      <span
                        key={`${letter}-${index}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-white font-display text-sm font-semibold text-brand-700"
                      >
                        {letter}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link href="/glossary" className="btn btn-primary">
                      Open the glossary
                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                    <Link href="/articles/digital-marketing-a-to-z" className="btn btn-outline">
                      Read the A–Z guide
                    </Link>
                    <Link href="/resources" className="btn btn-outline">
                      Free checklists &amp; templates
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={80}>
                <Eyebrow>Industries</Eyebrow>
                <h2 className="display-sm mt-4">Playbooks for your market.</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  We work across sectors with different buying cycles, regulation and search behaviour. These are the industries we know best.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {industryGuides.map((industry) => (
                    <Link
                      key={industry.slug}
                      href={`/industries/${industry.slug}`}
                      className="chip hover:border-brand-300 hover:text-brand-700"
                    >
                      {industry.shortTitle}
                    </Link>
                  ))}
                </div>
                <Link href="/industries" className="link-arrow mt-6">
                  Industry marketing services
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ — answer-engine surface */}
      <section className="section bg-cream">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <Reveal>
                <SectionHeading
                  eyebrow="Questions"
                  title="What buyers ask first."
                  description="Straight answers on scope, ownership, pricing and proof — the questions that usually decide whether a conversation is worth having."
                  action={<ArrowLink href="/faq">All FAQs</ArrowLink>}
                />
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Reveal delay={80}>
                <FaqList items={homeFaqs} />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Start with the constraint"
        title="Tell us what needs to grow."
        description="We will tell you honestly which channel fits, what we would do first, and what we would deliberately leave alone."
        primary={{ label: 'Request a consultation', href: '/consultation' }}
        secondary={{ label: 'See the services', href: '/services' }}
      />
    </>
  )
}
