// Manually supplied Google Search Console snapshot for 6–16 December 2026.
//
// Only the figures supplied in the brief are recorded here. Average position,
// device breakdown, query-level rows and search appearance were not supplied,
// so they are null and the dashboard renders them as "Unavailable". This file
// is the fallback view when the Search Console API is not connected.

export const gscBaseline = {
  source: 'Search Console export (manually supplied)',
  site: 'https://cedarclick.netlify.app',
  period: { start: '2026-12-06', end: '2026-12-16' },
  totals: {
    impressions: 1611,
    clicks: 3,
    ctr: 3 / 1611,
    queriesReported: 263,
    averagePosition: null,
    indexedUrls: null,
  },
  dimensions: {
    averagePosition: false,
    device: false,
    searchAppearance: false,
    queryRows: false,
    indexCoverage: false,
  },
  pages: [
    { path: '/services/voice-search-optimization', label: 'Voice Search Optimization', impressions: 275, clicks: 0 },
    { path: '/services/website-migration-seo', label: 'Website Migration SEO', impressions: 215, clicks: 0 },
    { path: '/articles/seo-complete-guide-2026', label: 'SEO Complete Guide 2026', impressions: 199, clicks: 0 },
    { path: '/services/google-ai-overviews-optimization', label: 'Google AI Overviews Optimization', impressions: 128, clicks: 0 },
    { path: '/articles/local-seo-multi-location-playbook', label: 'Multi-location Local SEO Playbook', impressions: 112, clicks: 0 },
    { path: '/services/online-reputation-management', label: 'Online Reputation Management', impressions: 69, clicks: 0 },
    { path: '/services/linkedin-branding', label: 'LinkedIn Branding', impressions: 47, clicks: 0 },
    { path: '/services/shopify-seo', label: 'Shopify SEO', impressions: 47, clicks: 0 },
  ],
  conversions: {
    available: false,
    note: 'Analytics and CRM are not connected to this dashboard, so consultation submissions and organic conversion events cannot be reported here.',
  },
}
