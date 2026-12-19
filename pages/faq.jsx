import Link from 'next/link'
import { ArrowUpRight, Mail } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import FaqList from '../components/FaqList'
import CTASection from '../components/CTASection'
import { Eyebrow, Reveal } from '../components/ui'
import { faqs, site } from '../data/site'
import { getService } from '../data/services'
import { photos } from '../data/images'

const seo = getService('seo')
const aeo = getService('answer-engine-optimization')
const geo = getService('generative-engine-optimization')
const ads = getService('google-ads')
const meta = getService('meta-ads')
const content = getService('content-strategy')
const social = getService('social-media-management')
const email = getService('email-marketing')
const web = getService('web-design')
const cro = getService('conversion-rate-optimization')
const analytics = getService('marketing-dashboards')

const groups = [
  {
    id: 'working-together',
    title: 'Working together',
    intro: 'Engagements, ownership, pricing and what happens after a programme ends.',
    items: faqs,
  },
  {
    id: 'search-visibility',
    title: 'Search & AI visibility',
    intro: 'SEO, AEO, GEO, timelines and what can honestly be promised.',
    items: [...seo.faqs.slice(0, 3), ...aeo.faqs.slice(0, 2), ...geo.faqs.slice(0, 2)],
  },
  {
    id: 'paid-content',
    title: 'Paid media, content & social',
    intro: 'Budgets, creative, platforms and how the message stays consistent.',
    items: [...ads.faqs.slice(0, 2), ...meta.faqs.slice(0, 2), ...content.faqs.slice(0, 2), ...social.faqs.slice(0, 2)],
  },
  {
    id: 'web-lifecycle',
    title: 'Web, email & conversion',
    intro: 'Websites, lifecycle flows, CRO and the systems behind revenue.',
    items: [...web.faqs.slice(0, 2), ...email.faqs.slice(0, 2), ...cro.faqs.slice(0, 2)],
  },
  {
    id: 'measurement',
    title: 'Measurement & ownership',
    intro: 'Tracking, reporting, data quality and who owns what.',
    items: [...analytics.faqs.slice(0, 2), ...geo.faqs.slice(2, 3)],
  },
]

export default function FaqPage() {
  return (
    <>
      <Seo
        title="Digital Marketing Agency FAQ"
        description="Answers to common questions about working with Cedar Click: services, pricing approach, timelines, ownership, reporting, AI and search visibility."
      />

      <PageHero
        eyebrow="FAQ"
        title="The questions clients actually ask."
        description="Straight answers, including the awkward ones about price, ownership, timelines and what happens when a channel underperforms."
        breadcrumbs={[{ label: 'FAQ' }]}
        image={photos.notes}
        aside={
          <div className="rounded-3xl border border-line bg-white p-6 shadow-soft">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">Still not answered?</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Email a real question and get a real answer from a senior member of the team — usually the same day.
            </p>
            <a href={`mailto:${site.email}`} className="btn btn-primary mt-5 w-full">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Ask us directly
            </a>
          </div>
        }
      />

      <section className="section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <Eyebrow>Topics</Eyebrow>
                <nav aria-label="FAQ topics" className="mt-5 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
                  {groups.map((group, index) => (
                    <a
                      key={group.id}
                      href={`#${group.id}`}
                      className="flex shrink-0 items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 text-sm font-semibold text-ink-soft transition-colors hover:border-brand-200 hover:text-brand-700 lg:shrink"
                    >
                      <span className="font-mono text-[10px] font-semibold text-brand-300">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {group.title}
                    </a>
                  ))}
                </nav>

                <div className="mt-6 hidden rounded-3xl bg-brand-950 p-6 text-cream lg:block">
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-200/70">Prefer a conversation?</p>
                  <p className="mt-2 text-sm leading-relaxed text-brand-100/70">
                    Thirty minutes with a practice lead will answer more than any FAQ page.
                  </p>
                  <Link href="/contact" className="btn btn-amber btn-sm mt-4 w-full">
                    Book a strategy call
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-8">
              <div className="space-y-14">
                {groups.map((group) => (
                  <section key={group.id} id={group.id} className="scroll-mt-28">
                    <Reveal>
                      <h2 className="display-sm">{group.title}</h2>
                      <p className="mt-2 text-sm text-muted">{group.intro}</p>
                      <FaqList items={group.items} className="mt-5" />
                    </Reveal>
                  </section>
                ))}
              </div>

              <Reveal>
                <div className="mt-14 flex flex-col items-start gap-4 rounded-3xl border border-line bg-cream-soft p-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-display text-lg font-semibold text-ink">Your question is not here.</p>
                    <p className="mt-1 text-sm text-muted">Send it over. We answer every serious enquiry.</p>
                  </div>
                  <a href={`mailto:${site.email}`} className="btn btn-primary shrink-0">
                    Email the agency
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Ready when you are"
        title="A clear next step is one message away."
        description="Tell us what you are working on. We will reply with an honest view of whether we can help and how we would start."
        primary={{ label: 'Book a strategy call', href: '/contact' }}
        secondary={{ label: 'How engagement works', href: '/engagement' }}
      />
    </>
  )
}
