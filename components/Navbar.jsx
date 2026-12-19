import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { ArrowUpRight, ChevronDown, Menu, X, Mail, Phone, Sparkles } from 'lucide-react'
import Logo from './Logo'
import ServiceIcon from './ServiceIcon'
import { featuredServices, serviceCategories, serviceCount, servicesByCategory } from '../data/services'
import { navLinks, site } from '../data/site'
import { trackEvent } from '../lib/analytics'
import { tone } from './tones'

function isPathActive(pathname, href) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function Navbar() {
  const router = useRouter()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const servicesRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setServicesOpen(false)
  }, [router.asPath])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setMobileOpen(false)
      setServicesOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = original
    }
  }, [mobileOpen])

  useEffect(() => {
    if (!servicesOpen) return
    const onPointerDown = (event) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target)) {
        setServicesOpen(false)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [servicesOpen])

  const closeMobile = () => setMobileOpen(false)

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? 'border-line bg-cream/95 shadow-soft backdrop-blur-xl'
            : 'border-transparent bg-cream/80 backdrop-blur-md'
        }`}
      >
        <div className="shell flex h-[74px] items-center justify-between gap-4 sm:h-20">
          <Link
            href="/"
            aria-label="Cedar Click — home"
            className="rounded-2xl transition-opacity hover:opacity-85"
          >
            <Logo />
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
            {navLinks.map((link) =>
              link.hasMenu ? (
                <div
                  key={link.href}
                  ref={servicesRef}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    className={`nav-link ${isPathActive(router.pathname, link.href) ? 'nav-link-active' : ''}`}
                    aria-expanded={servicesOpen}
                    aria-controls="services-menu"
                    aria-haspopup="true"
                    onClick={() => setServicesOpen(true)}
                  >
                    {link.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>

                  {servicesOpen ? (
                    <div id="services-menu" className="absolute left-0 top-full w-[720px] pt-3">
                      <div className="overflow-hidden rounded-3xl border border-line bg-white p-3 shadow-lift">
                        <div className="grid grid-cols-3 gap-1">
                          {servicesByCategory.map((category) => {
                            const t = tone(category.tone)
                            const iconClass = `inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ring-1 ${t.icon} opacity-80 transition-opacity hover:opacity-100`
                            return (
                              <Link
                                key={category.slug}
                                href={`/services/category/${category.slug}`}
                                className="group flex items-start gap-3 rounded-2xl px-3 py-3 transition-colors hover:bg-cream"
                              >
                                <span className={iconClass}>
                                  <ServiceIcon name={category.icon} className="h-4 w-4 text-brand-600" />
                                </span>
                                <span>
                                  <span className="block text-[13px] font-bold text-ink group-hover:text-brand-700">
                                    {category.title}
                                  </span>
                                  <span className="mt-0.5 block text-[11px] leading-snug text-muted">
                                    {category.services.length} services
                                  </span>
                                </span>
                              </Link>
                            )
                          })}
                        </div>

                        <div className="mt-2 grid gap-2 rounded-2xl bg-cream p-3 sm:grid-cols-3">
                          {featuredServices.slice(0, 3).map((service) => (
                            <Link
                              key={service.slug}
                              href={`/services/${service.slug}`}
                              className="group rounded-xl bg-white px-3 py-2.5 ring-1 ring-line transition hover:ring-brand-200"
                            >
                              <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-brand-500">
                                Featured
                              </span>
                              <span className="mt-1 block text-xs font-bold leading-snug text-ink group-hover:text-brand-700">
                                {service.title}
                              </span>
                            </Link>
                          ))}
                        </div>

                        <div className="mt-2 flex items-center justify-between gap-4 rounded-2xl px-4 py-2">
                          <p className="text-xs font-semibold text-muted">
                            {serviceCount} services. One accountable team.
                          </p>
                          <Link
                            href="/services"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-700 hover:text-brand-900"
                          >
                            All services
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link ${isPathActive(router.pathname, link.href) ? 'nav-link-active' : ''}`}
                  aria-current={isPathActive(router.pathname, link.href) ? 'page' : undefined}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <Link
              href="/consultation"
              className="btn btn-primary btn-sm"
              data-cta-explicit="true"
              data-track-location="navbar"
              onClick={() =>
                trackEvent('primary_cta_click', {
                  placement: 'navbar',
                  label: 'Book a call',
                  destination: '/consultation',
                })
              }
            >
              Book a call
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink transition hover:border-brand-300 hover:text-brand-700 lg:hidden"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {mobileOpen ? (
        <div className="fixed inset-0 z-[80] lg:hidden">
          <button
            type="button"
            className="absolute inset-0 h-full w-full cursor-default bg-brand-950/55 backdrop-blur-sm"
            aria-label="Close navigation menu"
            tabIndex={-1}
            onClick={closeMobile}
          />
          <div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="absolute inset-y-0 right-0 flex w-full max-w-[430px] flex-col bg-cream shadow-2xl animate-fade-in"
          >
            <div className="flex h-[74px] shrink-0 items-center justify-between border-b border-line px-5">
              <Link href="/" onClick={closeMobile} aria-label="Cedar Click — home">
                <Logo />
              </Link>
              <button
                ref={closeRef}
                type="button"
                onClick={closeMobile}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink transition hover:border-brand-300 hover:text-brand-700"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-6">
              <nav aria-label="Mobile primary" className="space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMobile}
                    aria-current={isPathActive(router.pathname, link.href) ? 'page' : undefined}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-2xl font-semibold tracking-tight transition-colors ${
                      isPathActive(router.pathname, link.href)
                        ? 'bg-brand-50 text-brand-700'
                        : 'text-ink hover:bg-white'
                    }`}
                  >
                    {link.label}
                    <ArrowUpRight className="h-5 w-5 opacity-40" aria-hidden="true" />
                  </Link>
                ))}
                <Link
                  href="/contact"
                  onClick={closeMobile}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-2xl font-semibold tracking-tight transition-colors ${
                    isPathActive(router.pathname, '/contact')
                      ? 'bg-brand-50 text-brand-700'
                      : 'text-ink hover:bg-white'
                  }`}
                >
                  Contact
                  <ArrowUpRight className="h-5 w-5 opacity-40" aria-hidden="true" />
                </Link>
              </nav>

              <div className="mt-8">
                <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
                  Service categories
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {serviceCategories.map((category) => (
                    <Link
                      key={category.slug}
                      href={`/services/category/${category.slug}`}
                      onClick={closeMobile}
                      className="rounded-xl bg-white px-3 py-2.5 text-xs font-semibold text-ink-soft transition hover:text-brand-700"
                    >
                      {category.shortTitle}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-line bg-white p-4">
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-muted">
                  <Sparkles className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                  Search visibility
                </p>
                <div className="mt-3 grid gap-1.5">
                  {['seo', 'answer-engine-optimization', 'generative-engine-optimization'].map((slug) => {
                    const service = featuredServices.find((item) => item.slug === slug)
                    if (!service) return null
                    return (
                      <Link
                        key={slug}
                        href={`/services/${slug}`}
                        onClick={closeMobile}
                        className="rounded-lg px-2 py-1.5 text-xs font-semibold text-ink-soft hover:text-brand-700"
                      >
                        {service.title}
                      </Link>
                    )
                  })}
                </div>
              </div>

              <div className="mt-6 grid gap-1.5">
                {[
                  ['Why Cedar Click', '/why-cedar-click'],
                  ['Process', '/process'],
                  ['Case study policy', '/case-studies'],
                  ['Free website audit', '/website-audit'],
                  ['Request a consultation', '/consultation'],
                ].map(([label, href]) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={closeMobile}
                    className="rounded-xl px-4 py-2.5 text-sm font-semibold text-ink-soft transition hover:bg-white hover:text-brand-700"
                  >
                    {label}
                  </Link>
                ))}
              </div>

              <div className="mt-6 rounded-3xl bg-cream-deep p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted">
                  Start a conversation
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-3 flex items-center gap-2.5 text-sm font-semibold text-ink hover:text-brand-700"
                >
                  <Mail className="h-4 w-4 text-brand-500" aria-hidden="true" />
                  {site.email}
                </a>
                {site.phone ? (
                  <a
                    href={`tel:${site.phoneHref}`}
                    className="mt-2 flex items-center gap-2.5 text-sm font-semibold text-ink hover:text-brand-700"
                  >
                    <Phone className="h-4 w-4 text-brand-500" aria-hidden="true" />
                    {site.phone}
                  </a>
                ) : null}
                <Link href="/consultation" onClick={closeMobile} className="btn btn-primary mt-5 w-full">
                  Request a consultation
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
