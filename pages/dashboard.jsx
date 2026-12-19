import Link from 'next/link'
import { ArrowUpRight, BarChart3 } from 'lucide-react'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import { gscBaseline } from '../data/gsc-baseline'

const pct = (value) => (value == null ? null : `${(value * 100).toFixed(2)}%`)
const num = (value) => (value == null ? null : Number(value).toLocaleString('en-US'))
const pos = (value) => (value == null ? null : Number(value).toFixed(1))

function MetricCard({ label, value, note }) {
  const unavailable = value == null
  return (
    <div className="rounded-2xl border border-line bg-white p-5">
      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">{label}</p>
      <p
        className={`mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl ${
          unavailable ? 'text-muted' : 'text-brand-800'
        }`}
      >
        {unavailable ? 'Unavailable' : value}
      </p>
      {note ? <p className="mt-1.5 text-xs leading-relaxed text-muted">{note}</p> : null}
    </div>
  )
}

export default function DashboardPage({ data, live }) {
  const pages = data.pages || []
  const queries = data.queries || []
  const devices = data.devices || []
  const totals = data.totals || {}
  const dims = data.dimensions || {}
  const range = data.dateRange || data.period || { start: '—', end: '—' }

  return (
    <>
      <Seo
        title="Organic Search Dashboard"
        description="Internal Cedar Click reporting view for Google Search Console performance and conversion events. Not indexed."
        noIndex
      />

      <PageHero
        eyebrow="Internal reporting"
        title="Organic search dashboard."
        description="Genuine Search Console and website data only. Metrics that are not available from a connected source are labelled Unavailable — nothing here is estimated or filled in."
        breadcrumbs={[{ label: 'Dashboard' }]}
        aside={
          <div className="rounded-3xl border border-line bg-white p-6 shadow-soft">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-muted">
              <BarChart3 className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
              Data source
            </div>
            <p className="mt-3 font-display text-xl font-semibold leading-tight text-brand-800">
              {live ? 'Search Console API' : 'Manual GSC export'}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted">{data.source}</p>
            <dl className="mt-4 space-y-2 border-t border-line pt-4 text-xs">
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Period</dt>
                <dd className="font-bold text-ink">
                  {range.start} → {range.end}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Generated</dt>
                <dd className="font-bold text-ink">{data.generatedAt ? data.generatedAt.slice(0, 10) : '—'}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Indexing</dt>
                <dd className="font-bold text-ink">noindex, not in sitemap</dd>
              </div>
            </dl>
          </div>
        }
      />

      <section className="section">
        <div className="shell space-y-10">
          <div
            className={`rounded-3xl border p-5 text-sm leading-relaxed ${
              live ? 'border-emerald-200 bg-emerald-50/70 text-ink-soft' : 'border-amber-300 bg-amber-50/70 text-ink-soft'
            }`}
          >
            <p className="font-bold text-ink">
              {live ? 'Live Search Console data connected.' : 'Search Console API is not connected.'}
            </p>
            <p className="mt-1">
              {live
                ? 'Figures below come from the Google Search Console API for the selected date range. Conversion metrics still require an analytics/CRM connection.'
                : 'This view shows the manually supplied 6–16 December 2026 export. Average position, device split, query rows, search appearance and indexed URL counts were not part of that export and are shown as Unavailable. Run the GSC report script with a service account to populate live API data.'}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <MetricCard
              label="Organic clicks"
              value={num(totals.clicks)}
              note={totals.clicks == null ? 'Not in supplied export.' : 'Google Search clicks for the period.'}
            />
            <MetricCard
              label="Organic impressions"
              value={num(totals.impressions)}
              note={totals.impressions == null ? 'Not in supplied export.' : 'Google Search impressions for the period.'}
            />
            <MetricCard
              label="Average CTR"
              value={pct(totals.ctr)}
              note="Clicks ÷ impressions."
            />
            <MetricCard
              label="Average position"
              value={pos(totals.averagePosition)}
              note={
                totals.averagePosition == null
                  ? 'Not included in the supplied export. Never estimated.'
                  : 'Blended average position — diagnostic only.'
              }
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <MetricCard
              label="Queries reported"
              value={num(totals.queriesReported)}
              note="Distinct queries Google reported for the period."
            />
            <MetricCard
              label="Indexed URLs"
              value={dims.indexCoverage ? num(totals.indexedUrls) : null}
              note="Requires URL Inspection API / index coverage connection."
            />
            <MetricCard
              label="Consultation submissions"
              value={null}
              note={data.conversions?.note || 'Analytics/CRM not connected.'}
            />
            <MetricCard
              label="Organic conversion events"
              value={null}
              note="Requires GA4/GTM/CRM connection. Events are instrumented in code but not readable here."
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="rounded-3xl border border-line bg-white p-6 sm:p-7">
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-500">Landing pages</p>
                    <h2 className="mt-1 font-display text-2xl font-semibold text-ink">Top pages by impressions</h2>
                  </div>
                  <span className="text-xs text-muted">Period: {range.start} → {range.end}</span>
                </div>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[560px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-line text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                        <th className="py-2 pr-3">Page</th>
                        <th className="py-2 pr-3 text-right">Impressions</th>
                        <th className="py-2 pr-3 text-right">Clicks</th>
                        <th className="py-2 pr-3 text-right">CTR</th>
                        <th className="py-2 text-right">Avg position</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                      {pages.map((page) => {
                        const ctr = page.ctr != null ? page.ctr : page.impressions ? page.clicks / page.impressions : null
                        return (
                          <tr key={page.path}>
                            <td className="py-3 pr-3">
                              <Link href={page.path} className="font-semibold text-ink hover:text-brand-700">
                                {page.label || page.path}
                              </Link>
                              {page.label ? <span className="block text-xs text-muted">{page.path}</span> : null}
                            </td>
                            <td className="py-3 pr-3 text-right font-semibold text-ink">{num(page.impressions)}</td>
                            <td className="py-3 pr-3 text-right text-ink-soft">{num(page.clicks)}</td>
                            <td className="py-3 pr-3 text-right text-ink-soft">{ctr == null ? '—' : pct(ctr)}</td>
                            <td className="py-3 text-right text-muted">
                              {page.position == null ? (dims.averagePosition ? '—' : 'Unavailable') : pos(page.position)}
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-muted">
                  {pages.length} page{pages.length === 1 ? '' : 's'} shown, accounting for{' '}
                  {num(pages.reduce((total, page) => total + (page.impressions || 0), 0))} of{' '}
                  {num(totals.impressions)} reported impressions. CTR is calculated as clicks ÷ impressions.
                </p>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-4">
              <div className="rounded-3xl border border-line bg-white p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-500">Device breakdown</p>
                <h2 className="mt-1 font-display text-xl font-semibold text-ink">Mobile, desktop, tablet</h2>
                {devices.length ? (
                  <ul className="mt-4 space-y-3 border-t border-line pt-4 text-sm">
                    {devices.map((row) => (
                      <li key={row.device} className="flex items-center justify-between gap-3">
                        <span className="capitalize text-ink-soft">{row.device}</span>
                        <span className="font-semibold text-ink">
                          {num(row.clicks)} clicks · {num(row.impressions)} imp
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 rounded-2xl bg-cream-soft p-4 text-sm leading-relaxed text-muted">
                    Unavailable — device rows were not included in the supplied export. Run the API report to populate this section.
                  </p>
                )}
              </div>

              <div className="rounded-3xl border border-line bg-white p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-500">Search appearance</p>
                <h2 className="mt-1 font-display text-xl font-semibold text-ink">Rich results &amp; AI features</h2>
                <p className="mt-3 rounded-2xl bg-cream-soft p-4 text-sm leading-relaxed text-muted">
                  Unavailable — search appearance filters are not exposed by the basic Search Console query used here. Check the Search Console Performance report directly if this dimension is needed.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-line bg-white p-6 sm:p-7">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-500">Search queries</p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-ink">Top queries by impressions</h2>
                {queries.length ? (
                  <div className="mt-4 max-h-96 overflow-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-line text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                          <th className="py-2 pr-3">Query</th>
                          <th className="py-2 pr-3 text-right">Imp.</th>
                          <th className="py-2 pr-3 text-right">Clicks</th>
                          <th className="py-2 text-right">Position</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {queries.slice(0, 30).map((row) => (
                          <tr key={row.query}>
                            <td className="py-2.5 pr-3 text-ink-soft">{row.query}</td>
                            <td className="py-2.5 pr-3 text-right font-semibold text-ink">{num(row.impressions)}</td>
                            <td className="py-2.5 pr-3 text-right text-ink-soft">{num(row.clicks)}</td>
                            <td className="py-2.5 text-right text-muted">{pos(row.position) ?? '—'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="mt-3 rounded-2xl bg-cream-soft p-4 text-sm leading-relaxed text-muted">
                    Unavailable — the supplied export reported {num(totals.queriesReported)} queries in total but did not include a query-level table. Run the API report to populate queries.
                  </p>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-line bg-white p-6 sm:p-7">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-500">Data rules</p>
                <h2 className="mt-1 font-display text-xl font-semibold text-ink">How this dashboard reports</h2>
                <ul className="mt-4 space-y-3 border-t border-line pt-4 text-sm leading-relaxed text-muted">
                  <li>Search Console figures are first-party Google data. Nothing is modelled or estimated.</li>
                  <li>CTR is always shown as clicks ÷ impressions for the same period and filter.</li>
                  <li>Average position is labelled a diagnostic, not a business outcome.</li>
                  <li>Missing dimensions are shown as Unavailable with the reason, never as zero or a guess.</li>
                  <li>Conversion events only appear once an analytics or CRM source is connected.</li>
                  <li>To refresh live data: configure the service account, set GSC_SITE_URL and run npm run gsc:report, then rebuild.</li>
                </ul>
                <Link href="/resources/search-console-reporting-template" className="link-arrow mt-5">
                  Search Console reporting template
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export async function getStaticProps() {
  let live = null
  try {
    // Server-only modules are loaded inside getStaticProps so they never enter
    // the browser bundle. If the optional search-console.json file is absent,
    // the page falls back to the manual GSC baseline.
    const fs = await import('node:fs')
    const path = await import('node:path')
    const file = path.join(process.cwd(), 'data', 'search-console.json')
    if (fs.existsSync(file)) {
      const parsed = JSON.parse(fs.readFileSync(file, 'utf8'))
      if (parsed && Array.isArray(parsed.pages)) live = parsed
    }
  } catch {
    live = null
  }

  if (live) return { props: { data: live, live: true }, revalidate: 300 }
  return { props: { data: gscBaseline, live: false } }
}
