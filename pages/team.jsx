import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import ServiceIcon from '../components/ServiceIcon'
import { PhotoStrip } from '../components/CoverImage'
import CTASection from '../components/CTASection'
import { Eyebrow, Reveal, SectionHeading } from '../components/ui'
import { practices, principles, values } from '../data/site'
import { photos } from '../data/images'
import { tone as getTone } from '../components/tones'

export default function TeamPage() {
  return (
    <>
      <Seo
        title="Digital Marketing Team & Practice Areas"
        description="Cedar Click’s practice areas: search and AI visibility, paid media, content and brand, social, lifecycle automation, web, CRO and analytics. Senior-led, remote-first, worldwide."
      />

      <PageHero
        eyebrow="Practice areas"
        title="Senior specialists, organised around the work."
        description="We do not publish invented biographies or credentials. This page explains the disciplines we staff, how engagements are led and what you can expect from the team."
        breadcrumbs={[{ label: 'Practice areas' }]}
        actions={
          <Link href="/careers" className="btn btn-primary">
            Work with us
            <ArrowUpRight aria-hidden="true" />
          </Link>
        }
        aside={
          <div className="rounded-3xl border border-line bg-white p-6 shadow-soft">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">The short version</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Six practice areas, senior-led delivery and a single accountable lead per engagement. No junior bench and no layers of account management.
            </p>
            <div className="mt-5 grid grid-cols-3 gap-4 border-t border-line pt-5">
              <div>
                <div className="font-display text-2xl font-semibold text-brand-800">6</div>
                <div className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted">practices</div>
              </div>
              <div>
                <div className="font-display text-2xl font-semibold text-brand-800">1</div>
                <div className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted">named lead</div>
              </div>
              <div>
                <div className="font-display text-2xl font-semibold text-brand-800">Global</div>
                <div className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted">coverage</div>
              </div>
            </div>
          </div>
        }
      />

      <section className="section border-b border-line bg-white">
        <div className="shell">
          <Reveal>
            <PhotoStrip
              images={[
                { ...photos.teamMeeting, caption: 'Practice leads in a working session' },
                { ...photos.whiteboard, caption: 'Plans made visible' },
                { ...photos.analytics, caption: 'Measurement owned by the team doing the work' },
              ]}
            />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <Reveal>
            <SectionHeading
              eyebrow="What we staff"
              title="Six connected disciplines."
              description="A lead-quality problem is rarely just a bidding problem, and a traffic problem is rarely solved by another blog post. These practices are planned together."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {practices.map((practice, index) => {
              const t = getTone(practice.tone)
              return (
                <Reveal key={practice.title} delay={(index % 3) * 60} className="h-full">
                  <div className="group relative h-full overflow-hidden rounded-3xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift sm:p-7">
                    <span className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${t.gradient}`} aria-hidden="true" />
                    <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${t.icon}`}>
                      <ServiceIcon name={practice.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-semibold text-ink">{practice.title}</h3>
                    <p className={`mt-1 text-xs font-bold uppercase tracking-[0.14em] ${t.text}`}>Practice area</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{practice.description}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-white">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow>How we operate</Eyebrow>
                <h2 className="display-md mt-4">Fewer hand-offs. Better work.</h2>
                <p className="lede mt-5">
                  We keep the team small and the interfaces direct. Search specialists sit with paid media; content sits with analytics; clients talk to the people doing the work.
                </p>
                <div className="mt-8 rounded-3xl bg-brand-950 p-6 text-cream">
                  <p className="font-display text-lg italic leading-relaxed text-brand-100/90">
                    “If you cannot explain a decision in a sentence, it is usually not finished.”
                  </p>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-brand-200/60">
                    Agency principle
                  </p>
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                {values.map((value, index) => (
                  <Reveal key={value.title} delay={index * 50} className="h-full">
                    <div className="h-full rounded-3xl border border-line bg-cream-soft p-6">
                      <span className="font-mono text-xs font-semibold text-brand-400">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className="mt-3 font-display text-lg font-semibold text-ink">{value.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{value.description}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow>The bar</Eyebrow>
                <h2 className="display-md mt-4">What we look for in every hire.</h2>
                <p className="lede mt-5">
                  Skills can be taught. These traits are harder — and they matter more than another framework on a CV.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <div className="space-y-3">
                {principles.map((principle) => (
                  <Reveal key={principle.title}>
                    <div className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5">
                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                        <Check className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-base font-semibold text-ink">{principle.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{principle.description}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-white">
        <div className="shell">
          <Reveal>
            <div className="rounded-4xl border border-line bg-cream-soft p-6 sm:p-10">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <Eyebrow>Careers</Eyebrow>
                  <h2 className="display-sm mt-3">We are always interested in good people.</h2>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                    We do not publish fake vacancies. If you are excellent at search, media, content, lifecycle or analytics, send an introduction and a sample of your work.
                  </p>
                </div>
                <Link href="/careers" className="btn btn-primary shrink-0">
                  See how we hire
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="Work with this team"
        title="A senior team, close to your problem."
        description="Tell us what needs to grow. The first call is with a practice lead, not a salesperson."
        primary={{ label: 'Request a consultation', href: '/consultation' }}
        secondary={{ label: 'Read the articles', href: '/articles' }}
      />
    </>
  )
}
