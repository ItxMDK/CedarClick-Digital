import Link from 'next/link'
import { ArrowUpRight, Mail } from 'lucide-react'
import { site } from '../data/site'
import { trackEvent } from '../lib/analytics'
import { Eyebrow, Reveal } from './ui'

export default function CTASection({
  eyebrow = 'Next step',
  title = 'Ready to make marketing click?',
  description = 'Tell us what you are trying to grow and what is getting in the way. We will reply within one business day with a clear view of the next step — no pitch deck required.',
  primary = { label: 'Request a consultation', href: '/consultation' },
  secondary = { label: 'See engagement models', href: '/work' },
}) {
  return (
    <section className="pb-20 sm:pb-24 lg:pb-28">
      <div className="shell">
        <Reveal>
          <div className="panel-dark px-6 py-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
            <div className="pointer-events-none absolute inset-0 line-grid opacity-[0.18]" aria-hidden="true" />
            <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-brand-500/25 blur-3xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl" aria-hidden="true" />

            <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="max-w-2xl">
                <Eyebrow light>{eyebrow}</Eyebrow>
                <h2 className="display-md mt-4 text-cream">{title}</h2>
                <p className="mt-5 text-base leading-relaxed text-brand-100/75 sm:text-lg">{description}</p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200"
                  data-track-location="cta_section"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {site.email}
                </a>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link
                  href={primary.href}
                  className="btn btn-amber btn-lg"
                  data-cta-explicit="true"
                  onClick={() =>
                    trackEvent('primary_cta_click', {
                      placement: 'cta_section',
                      label: primary.label,
                      destination: primary.href,
                    })
                  }
                >
                  <span className="flex items-center gap-2">{primary.label}<ArrowUpRight className="h-4 w-4 text-white" aria-hidden="true" /></span>
                </Link>
                {secondary ? (
                  <Link
                    href={secondary.href}
                    className="btn btn-ghost-light btn-lg"
                    onClick={() => trackEvent('cta_click', { placement: 'cta_section_secondary', label: secondary.label })}
                  >
                    <span className="flex items-center gap-2">{secondary.label}<ArrowUpRight className="h-4 w-4 text-amber-800" aria-hidden="true" /></span>
                  </Link>
                ) : null}
              </div>
            </div>

            <div className="relative mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-xs font-semibold uppercase tracking-[0.18em] text-brand-200/60">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                Accepting new partners
              </span>
              <span>{site.address}</span>
              <span>{site.hours}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
