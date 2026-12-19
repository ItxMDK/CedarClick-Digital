import Link from 'next/link'
import { ArrowRight, House, Layers, Mail } from 'lucide-react'
import Seo from '../components/Seo'

const links = [
  { href: '/', label: 'Home', description: 'Back to the beginning', icon: House },
  { href: '/services', label: 'Services', description: 'Explore every service', icon: Layers },
  { href: '/work', label: 'Our work', description: 'Outcomes, not just screens', icon: ArrowRight },
  { href: '/contact', label: 'Contact', description: 'Start a conversation', icon: Mail },
]

export default function NotFoundPage() {
  return (
    <>
      <Seo
        title="Page not found"
        description="The page you are looking for does not exist or has moved."
        noIndex
      />

      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 paper-texture" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 line-grid opacity-50" aria-hidden="true" />
        <div className="shell relative py-20 sm:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-soft">
              <span className="h-1.5 w-1.5 rounded-full bg-coral-500" aria-hidden="true" />
              Error 404
            </span>

            <p className="mt-8 font-display text-[7rem] font-semibold leading-none tracking-[-0.06em] text-brand-100 sm:text-[10rem]">
              404
            </p>
            <h1 className="display-md -mt-4">This page left the building.</h1>
            <p className="lede mx-auto mt-4 max-w-xl">
              The link may be old, the page may have moved, or we may have broken something. All three are worth a quick check.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/" className="btn btn-primary">
                Back to home
                <ArrowRight aria-hidden="true" />
              </Link>
              <Link href="/contact" className="btn btn-outline">
                Report a problem
              </Link>
            </div>
          </div>

          <div className="mx-auto mt-16 grid max-w-3xl gap-3 sm:grid-cols-2">
            {links.map((link) => {
              const Icon = link.icon
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-soft"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-ink transition-colors group-hover:text-brand-700">
                      {link.label}
                    </span>
                    <span className="block text-xs text-muted">{link.description}</span>
                  </span>
                  <ArrowRight className="ml-auto h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-brand-700" aria-hidden="true" />
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
