import Link from 'next/link'
import { ArrowUpRight, Check, Clock3, Globe2, Languages, MapPin, ShieldCheck } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import AnswerBox from '../components/AnswerBox'
import RelatedReading from '../components/RelatedReading'
import FaqList from '../components/FaqList'
import CTASection from '../components/CTASection'
import { ArrowLink, Eyebrow, Reveal, SectionHeading } from '../components/ui'
import { photos } from '../data/images'
import { site } from '../data/site'
import { ORG_ID } from '../lib/schema'

const changes = [
  {
    icon: Languages,
    title: 'Language is not the same as country',
    description:
      'A page in English can serve the US, UK, Australia and India, but intent, spelling, currency and proof differ. Decide whether you need one global English site, regional English variants, or fully localized languages.',
  },
  {
    icon: Globe2,
    title: 'Hreflang and canonical discipline',
    description:
      'Country and language variants need self-referencing hreflang, correct canonicals and no near-duplicate pages competing for the same query. One wrong signal can suppress an entire market.',
  },
  {
    icon: MapPin,
    title: 'Local intent and local proof',
    description:
      'Commercial searches carry local expectations: delivery, compliance, pricing, availability and reviews. Country pages need genuine local evidence, not a city name swapped into a template.',
  },
  {
    icon: Clock3,
    title: 'Platform mix changes by market',
    description:
      'Google dominates many English markets, but social, marketplace and answer-engine behaviour varies. Budget follows the platform where the buyer actually decides, not the one that is familiar.',
  },
  {
    icon: ShieldCheck,
    title: 'Compliance and consent',
    description:
      'Consent rules, advertising restrictions and data-transfer requirements differ by region. Tracking and lead handling are designed to be defensible in the markets you operate in.',
  },
  {
    icon: Check,
    title: 'Measurement split by market',
    description:
      'A global average hides everything. Reporting separates markets, languages and currencies so investment can move toward the countries that create qualified demand.',
  },
]

const steps = [
  {
    title: 'Prioritise markets',
    description:
      'We rank markets by existing demand, margin, competition, operational readiness and language cost. The first release targets the two or three markets where evidence supports investment.',
  },
  {
    title: 'Design the architecture',
    description:
      'URL structure, hreflang, canonicals, internal linking and language strategy are agreed before content is produced. The goal is one understandable site, not a set of competing clones.',
  },
  {
    title: 'Localize what earns rankings',
    description:
      'Commercial pages are localized with native review where the language or market requires it. Informational content stays lean unless it has a clear role in the buying journey.',
  },
  {
    title: 'Measure and expand',
    description:
      'Each market is reviewed on its own baseline: qualified demand, answer visibility, conversion quality and revenue. Budget expands only where the evidence holds.',
  },
]

const regions = [
  {
    title: 'North America',
    note: 'High competition and comparison-led buying. Strong need for evidence, pricing clarity, platform coverage and fast, accessible pages.',
  },
  {
    title: 'UK & Europe',
    note: 'UK English differs from US English. Consent and privacy expectations are stricter, and multilingual EU markets usually need hreflang plus native review.',
  },
  {
    title: 'Middle East',
    note: 'English and Arabic often coexist. Mobile-first journeys, WhatsApp enquiry flows and seasonal calendars (for example Ramadan) change the plan.',
  },
  {
    title: 'South Asia',
    note: 'Mobile-first, price-sensitive and messaging-led. Local search, marketplaces and trust signals often matter more than a global brand page.',
  },
  {
    title: 'Asia-Pacific',
    note: 'The most fragmented region. Some markets use different search engines and platforms; native-language expertise is scoped before any commitment.',
  },
  {
    title: 'Worldwide / English-first',
    note: 'One English site can serve global buyers when the offer is location-independent. It still needs clear proof, consistent entity facts and market-level reporting.',
  },
]

const noGuarantees = [
  'No doorway pages or near-duplicate city pages built to capture queries.',
  'No machine-translated pages published without native-language review.',
  'No invented local addresses, phone numbers or regional case studies.',
  'No keyword-stuffed country pages that exist only for search engines.',
  'No promises of number-one rankings in any market — nobody controls the results.',
  'No bought links or manipulative schemes that put the domain at risk.',
]

const globalFaqs = [
  {
    q: 'Do you work with businesses outside your home market?',
    a: 'Yes. Cedar Click is remote-first and works with clients worldwide. Meetings are scheduled to overlap with your time zone, and communication is async-friendly. Delivery is in English unless a market requires localized content.',
  },
  {
    q: 'Can you target a specific country without a local office?',
    a: 'Often, yes — through localized content, local proof, correct technical signals and market-specific campaigns. Some markets require local registration, local phone numbers or native-language support; we tell you honestly when that is the case.',
  },
  {
    q: 'Do we need a separate website for every country?',
    a: 'Usually not. Many businesses perform best with one well-structured global site plus language or region sections and correct hreflang. Separate domains or country sites are justified by operational, legal or brand requirements — not by SEO fashion.',
  },
  {
    q: 'How do you handle hreflang and localized URLs?',
    a: 'Hreflang is planned alongside canonicals and internal links, with self-referencing tags and an x-default. Every variant must have a genuine purpose; thin translations that duplicate the English page are consolidated instead.',
  },
  {
    q: 'Can you improve visibility inside AI answers in multiple languages?',
    a: 'We can improve the evidence AI systems use: clear entity facts, consistent company details, original content, named expertise and independent corroboration. Answers vary by model, language and day, so we measure patterns and direction rather than promising specific citations.',
  },
  {
    q: 'Do you guarantee top rankings in a country?',
    a: 'No. Search engines and AI systems control their own results. We commit to market research, a clear plan, correct technical implementation, transparent reporting and measurable progress against agreed baselines.',
  },
]

export default function GlobalPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${site.url}/global#service`,
        name: 'International digital marketing',
        serviceType: 'International SEO, AEO and GEO',
        description:
          'International search visibility programmes for companies that sell across borders: market prioritisation, localized architecture, content, measurement and entity clarity.',
        url: `${site.url}/global`,
        provider: { '@id': ORG_ID },
        areaServed: 'Worldwide',
        availableLanguage: 'English',
      },
    ],
  }

  return (
    <>
      <Seo
        title="International Digital Marketing Agency"
        description="International SEO, AEO and GEO for companies selling across borders: market prioritisation, hreflang, localized content, regional intent and measurement by market."
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        eyebrow="Global coverage"
        title="International search visibility, built for how each market searches."
        description="Cedar Click runs SEO, AEO and GEO programmes for companies that sell across borders. We plan the market, the language, the architecture and the measurement before writing a single page."
        breadcrumbs={[{ label: 'Global coverage' }]}
        image={photos.travel}
        actions={
          <>
            <Link href="/consultation" className="btn btn-primary">
              Request a consultation
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href="/services/international-seo" className="btn btn-outline">
              International SEO service
            </Link>
          </>
        }
        aside={
          <div className="grid grid-cols-2 gap-4 rounded-3xl border border-line bg-white p-6 shadow-soft">
            <div>
              <div className="font-display text-3xl font-semibold text-brand-800">Worldwide</div>
              <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">coverage</div>
            </div>
            <div>
              <div className="font-display text-3xl font-semibold text-brand-800">English</div>
              <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">first language</div>
            </div>
            <div>
              <div className="font-display text-3xl font-semibold text-brand-800">Async</div>
              <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">friendly delivery</div>
            </div>
            <div>
              <div className="font-display text-3xl font-semibold text-brand-800">Per market</div>
              <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">measurement</div>
            </div>
          </div>
        }
      />

      <section className="border-b border-line bg-cream-soft">
        <div className="shell py-8 sm:py-10">
          <AnswerBox
            id="international-answer"
            question="Can one website rank internationally?"
            answer="A single English site can rank in English-speaking markets, but it will rarely win country-specific commercial searches on its own. Durable international visibility usually needs market prioritisation, localized page architecture, correct hreflang and canonical signals, local proof, and measurement split by market. A global site can still be the hub — it just needs the right structure."
            facts={[
              ['Approach', 'Market by market'],
              ['Languages', 'English-first, native review where needed'],
              ['Delivery', 'Remote-first, time-zone aware'],
              ['Measurement', 'Split by market and language'],
            ]}
            note={
              <>
                Reviewed by the Cedar Click editorial team ·{' '}
                <Link href="/editorial-policy" className="font-semibold text-brand-700 underline underline-offset-2">
                  editorial standards
                </Link>
              </>
            }
          />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="What changes across borders"
              title="Six things that decide whether a global programme works."
              description="International SEO is not domestic SEO with a country name added. These are the decisions that usually determine whether a market compounds or stalls."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {changes.map((item, index) => {
              const Icon = item.icon
              return (
                <Reveal key={item.title} delay={(index % 3) * 50} className="h-full">
                  <div className="h-full rounded-3xl border border-line bg-white p-6">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h2 className="mt-5 font-display text-lg font-semibold leading-snug text-ink">{item.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                  </div>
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
              eyebrow="How a global programme runs"
              title="Four decisions before four hundred pages."
              description="Architecture first, content second. That order is what stops an international site from competing with itself."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 60} className="h-full">
                <div className="h-full rounded-3xl border border-line bg-cream-soft p-6">
                  <span className="font-mono text-xs font-semibold text-brand-500">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className="mt-3 font-display text-lg font-semibold text-ink">{step.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="Regional context"
              title="What we plan for in each region."
              description="These are starting points, not stereotypes. The actual plan is built from your data, competitors and operating constraints."
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {regions.map((region, index) => (
              <Reveal key={region.title} delay={(index % 3) * 50} className="h-full">
                <div className="h-full rounded-3xl border border-line bg-white p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-lg font-semibold text-ink">{region.title}</h2>
                    <Globe2 className="h-4 w-4 text-brand-400" aria-hidden="true" />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{region.note}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-brand-950">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow light>What we will not do</Eyebrow>
                <h2 className="display-md mt-4 text-cream">Global reach without global shortcuts.</h2>
                <p className="mt-5 text-base leading-relaxed text-brand-100/70">
                  International SEO attracts shortcuts that work briefly and then damage the domain. These are the rules we hold to, in every market.
                </p>
                <Link href="/editorial-policy" className="link-arrow mt-6 text-amber-300 hover:text-amber-200">
                  Read the editorial standards
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <ul className="space-y-3">
                {noGuarantees.map((item, index) => (
                  <Reveal key={item} delay={index * 40}>
                    <li className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-relaxed text-brand-100/80">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                      {item}
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <SectionHeading
                  eyebrow="Questions"
                  title="International engagements, answered."
                  description="The practical questions that come up before a global programme starts."
                />
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Reveal delay={80}>
                <FaqList items={globalFaqs} />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-cream">
        <div className="shell">
          <RelatedReading
            title="International reading"
            description="The guides and services behind a cross-border search programme."
            links={[
              { href: '/services/international-seo', label: 'International SEO services', meta: 'Service' },
              { href: '/services/local-seo', label: 'Local SEO services', meta: 'Service' },
              { href: '/articles/local-seo-multi-location-playbook', label: 'The multi-location local SEO playbook', meta: 'Guide · Local SEO' },
              { href: '/articles/seo-complete-guide-2026', label: 'The complete SEO guide for 2026', meta: 'Guide · SEO' },
              { href: '/articles/generative-engine-optimization-guide', label: 'Generative engine optimization explained', meta: 'Guide · GEO' },
              { href: '/industries', label: 'Industry marketing guides', meta: 'Hub' },
            ]}
          />
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/services" className="btn btn-outline">
              Browse all services
            </Link>
            <ArrowLink href="/contact">Talk to us about a market</ArrowLink>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Start with one market"
        title="Tell us where you want to grow."
        description="Bring the market, the offer and the constraint. We will tell you honestly what it takes to compete there, and what we would do first."
        primary={{ label: 'Request a consultation', href: '/consultation' }}
        secondary={{ label: 'See engagement models', href: '/work' }}
      />
    </>
  )
}
