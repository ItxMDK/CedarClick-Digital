
'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, Check } from 'lucide-react'
import {
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
} from 'react-icons/fa6'

import Logo from './Logo'
import { serviceCategories, serviceCount } from '../data/services'
import { site } from '../data/site'

const socialIcons = {
  LinkedIn: FaLinkedinIn,
  Instagram: FaInstagram,
  'X (Twitter)': FaXTwitter,
  YouTube: FaYoutube,
}

const columns = [
  {
    title: 'Agency',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Global coverage', href: '/global' },
      { label: 'Why Cedar Click', href: '/why-cedar-click' },
      { label: 'Work', href: '/work' },
      { label: 'Case study policy', href: '/case-studies' },
      { label: 'Practice areas', href: '/team' },
      { label: 'Client experience', href: '/testimonials' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'SEO', href: '/services/seo' },
      {
        label: 'AEO (answer engines)',
        href: '/services/answer-engine-optimization',
      },
      {
        label: 'GEO (generative engines)',
        href: '/services/generative-engine-optimization',
      },
      ...serviceCategories.slice(0, 4).map((category) => ({
        label: category.shortTitle,
        href: `/services/category/${category.slug}`,
      })),
      { label: `All ${serviceCount} services`, href: '/services' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', href: '/blog' },
      { label: 'Articles', href: '/articles' },
      { label: 'Free resources', href: '/resources' },
      { label: 'A–Z glossary', href: '/glossary' },
      { label: 'Industries', href: '/industries' },
      { label: 'Process', href: '/process' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Free website audit', href: '/website-audit' },
      { label: 'Request a consultation', href: '/consultation' },
      { label: 'Engagement models', href: '/engagement' },
    ],
  },
]

function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')

  const onSubmit = (event) => {
    event.preventDefault()

    const trimmedEmail = email.trim()
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)

    if (!valid) {
      setStatus('error')
      return
    }

    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
      'Subscribe to Cedar Notes'
    )}&body=${encodeURIComponent(
      `Please add this address to Cedar Notes: ${trimmedEmail}`
    )}`

    setStatus('ready')
    window.location.href = mailto
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mt-4">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>

      <div className="flex flex-col gap-2 sm:flex-row lg:flex-col xl:flex-row">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)

            if (status !== 'idle') {
              setStatus('idle')
            }
          }}
          placeholder="you@company.com"
          autoComplete="email"
          aria-invalid={status === 'error'}
          aria-describedby="newsletter-status"
          className={`w-full rounded-full border bg-white/5 px-4 py-2.5 text-sm text-cream outline-none transition placeholder:text-brand-200/50 focus:border-amber-300 focus:ring-2 focus:ring-amber-300/30 ${
            status === 'error'
              ? 'border-coral-400'
              : 'border-white/15'
          }`}
        />

        <button type="submit" className="btn btn-amber btn-sm shrink-0">
          Subscribe
        </button>
      </div>

      <p
        id="newsletter-status"
        aria-live="polite"
        className={`mt-2.5 flex items-center gap-1.5 text-xs ${
          status === 'ready'
            ? 'text-emerald-300'
            : status === 'error'
              ? 'text-coral-300'
              : 'text-brand-200/50'
        }`}
      >
        {status === 'ready' && (
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
        )}

        {status === 'ready'
          ? 'Your email app should open. Nothing is sent until you send it.'
          : status === 'error'
            ? 'Enter a valid email address.'
            : 'This form prepares an email. No data is stored on the site.'}
      </p>
    </form>
  )
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-950 text-cream">
      <div
        className="pointer-events-none absolute inset-0 line-grid opacity-10"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-28 top-0 h-80 w-80 rounded-full bg-brand-500/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="shell relative">
        {/* Top information bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 py-5 text-xs font-semibold">
          <span className="flex items-center gap-2.5 text-brand-100/80">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>

            Accepting new partners
          </span>

          <span className="text-brand-200/50">
            {site.address} · {site.hours}
          </span>
        </div>

        {/* Main footer content */}
        <div className="grid gap-12 py-14 lg:grid-cols-12 lg:gap-8 lg:py-16">
          {/* Brand section */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Cedar Click — home" className="inline-block">
              <Logo light />
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-relaxed text-brand-100/65">
              A full-service digital marketing agency delivering {serviceCount}{' '}
              services — SEO, AEO, GEO, paid media, content, social, web and
              analytics.
            </p>

            {site.socials.length > 0 && (
              <div className="mt-6 flex items-center gap-2">
                {site.socials.map((social) => {
                  const Icon = socialIcons[social.label] || ArrowUpRight

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Cedar Click on ${social.label}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-brand-100/75 transition hover:border-amber-300/40 hover:bg-white/10 hover:text-amber-300"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )
                })}
              </div>
            )}

            <a
              href={`mailto:${site.email}`}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200"
              data-track-location="footer"
            >
              {site.email}
            </a>
          </div>

          {/* Navigation columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-200/60">
                  {column.title}
                </h2>

                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="footer-link">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter section */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-lg font-semibold text-cream">
              Cedar Notes
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-brand-100/60">
              One useful marketing brief a month: search shifts, creative
              lessons and what is actually working.
            </p>

            <NewsletterForm />
          </div>
        </div>

        {/* Bottom footer */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-7 text-xs text-brand-200/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy" className="transition-colors hover:text-cream">
              Privacy
            </Link>

            <Link href="/terms" className="transition-colors hover:text-cream">
              Terms
            </Link>

            <Link href="/cookie-policy" className="transition-colors hover:text-cream">
              Cookies
            </Link>

            <Link href="/accessibility" className="transition-colors hover:text-cream">
              Accessibility
            </Link>

            <Link href="/disclaimer" className="transition-colors hover:text-cream">
              Disclaimer
            </Link>

            <Link href="/editorial-policy" className="transition-colors hover:text-cream">
              Editorial
            </Link>

            <Link href="/content-corrections" className="transition-colors hover:text-cream">
              Corrections
            </Link>

            <Link href="/sitemap" className="transition-colors hover:text-cream">
              Sitemap
            </Link>

            {/* Back to top */}
            <a
              href="#top"
              aria-label="Back to top"
              title="Back to top"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:border-amber-300/40 hover:bg-white/10"
            >
              <Image
                src="/images/Back_to_top.webp"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5 object-contain"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
