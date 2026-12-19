// Tags and source references are kept in a separate editorial map so content
// files stay focused on the writing. Tag pages and "further reading" blocks are
// generated from these maps.

export const blogTagMap = {
  'google-ai-mode-changed-the-click': ['Google AI', 'Search behaviour', 'Measurement'],
  'five-blocks-of-an-answer-ready-page': ['AEO', 'Featured snippets', 'Content structure'],
  'stop-reporting-average-position': ['Analytics', 'SEO reporting', 'KPIs'],
  'geo-audit-what-ai-says-about-your-brand': ['GEO', 'AI visibility', 'Brand entities'],
  'landing-page-test-before-ad-spend': ['Paid media', 'Landing pages', 'Conversion'],
  'email-deliverability-is-revenue-work': ['Email', 'Deliverability', 'Lifecycle'],
  '100-services-is-a-diagnostic': ['Agency', 'Strategy', 'Positioning'],
  'tracking-ai-answer-visibility': ['GEO', 'AI visibility', 'Measurement'],
}

export const articleTagMap = {
  'digital-marketing-a-to-z': ['Fundamentals', 'SEO', 'AEO', 'GEO', 'Analytics'],
  'seo-complete-guide-2026': ['SEO', 'Technical SEO', 'Content', 'Authority'],
  'answer-engine-optimization-guide': ['AEO', 'Featured snippets', 'Structured data'],
  'generative-engine-optimization-guide': ['GEO', 'AI visibility', 'Brand entities'],
  'technical-seo-checklist-javascript': ['Technical SEO', 'JavaScript', 'Core Web Vitals'],
  'local-seo-multi-location-playbook': ['Local SEO', 'Google Business Profile', 'Reviews'],
  'google-ads-structure-creative-measurement': ['Paid media', 'Google Ads', 'Measurement'],
  'content-strategy-in-ai-search-era': ['Content strategy', 'AEO', 'GEO'],
  'cro-90-day-experimentation': ['CRO', 'Experimentation', 'Analytics'],
  'email-lifecycle-revenue-guide': ['Email', 'Lifecycle', 'Retention'],
  'analytics-measurement-stack-2026': ['Analytics', 'GA4', 'Consent'],
  'brand-positioning-framework': ['Brand', 'Positioning', 'Messaging'],
}

export const articleSources = {
  'digital-marketing-a-to-z': [
    { label: 'Google Search Central documentation', href: 'https://developers.google.com/search/docs' },
    { label: 'Google Search AI features and your website', href: 'https://developers.google.com/search/docs/appearance/ai-features' },
    { label: 'web.dev: Core Web Vitals', href: 'https://web.dev/articles/vitals' },
    { label: 'Google Analytics 4 overview', href: 'https://support.google.com/analytics/answer/10089681' },
  ],
  'seo-complete-guide-2026': [
    { label: 'Google Search Essentials', href: 'https://developers.google.com/search/docs/essentials' },
    { label: 'Creating helpful, reliable, people-first content', href: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' },
    { label: 'AI features and your website', href: 'https://developers.google.com/search/docs/appearance/ai-features' },
    { label: 'Search Console performance report', href: 'https://support.google.com/webmasters/answer/7576553' },
  ],
  'answer-engine-optimization-guide': [
    { label: 'AI features and your website', href: 'https://developers.google.com/search/docs/appearance/ai-features' },
    { label: 'Structured data introduction', href: 'https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data' },
    { label: 'Creating helpful content', href: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' },
  ],
  'generative-engine-optimization-guide': [
    { label: 'Google Search AI features', href: 'https://developers.google.com/search/docs/appearance/ai-features' },
    { label: 'Google Search Central blog', href: 'https://developers.google.com/search/blog' },
    { label: 'OpenAI: ChatGPT Search help', href: 'https://help.openai.com/en/articles/9237897-chatgpt-search' },
  ],
  'technical-seo-checklist-javascript': [
    { label: 'JavaScript SEO basics', href: 'https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics' },
    { label: 'Google Search crawling and indexing', href: 'https://developers.google.com/search/docs/crawling-indexing' },
    { label: 'web.dev: Core Web Vitals', href: 'https://web.dev/articles/vitals' },
  ],
  'local-seo-multi-location-playbook': [
    { label: 'Google Business Profile Help', href: 'https://support.google.com/business' },
    { label: 'Improve local ranking', href: 'https://support.google.com/business/answer/7091' },
    { label: 'Local business structured data', href: 'https://developers.google.com/search/docs/appearance/structured-data/local-business' },
  ],
  'google-ads-structure-creative-measurement': [
    { label: 'Google Ads Help', href: 'https://support.google.com/google-ads' },
    { label: 'About conversion tracking', href: 'https://support.google.com/google-ads/answer/1722054' },
    { label: 'Google Analytics consent settings', href: 'https://support.google.com/analytics/answer/9976101' },
  ],
  'content-strategy-in-ai-search-era': [
    { label: 'Creating helpful content', href: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' },
    { label: 'AI features and your website', href: 'https://developers.google.com/search/docs/appearance/ai-features' },
  ],
  'cro-90-day-experimentation': [
    { label: 'web.dev: Core Web Vitals', href: 'https://web.dev/articles/vitals' },
    { label: 'Google Analytics 4 overview', href: 'https://support.google.com/analytics/answer/10089681' },
  ],
  'email-lifecycle-revenue-guide': [
    { label: 'Email sender guidelines', href: 'https://support.google.com/mail/answer/81126' },
    { label: 'Google Analytics 4 overview', href: 'https://support.google.com/analytics/answer/10089681' },
  ],
  'analytics-measurement-stack-2026': [
    { label: 'Google Analytics 4 overview', href: 'https://support.google.com/analytics/answer/10089681' },
    { label: 'Google Tag Manager Help', href: 'https://support.google.com/tagmanager' },
    { label: 'Google Analytics consent settings', href: 'https://support.google.com/analytics/answer/9976101' },
  ],
  'brand-positioning-framework': [
    { label: 'Creating helpful content', href: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' },
    { label: 'Google Search Essentials', href: 'https://developers.google.com/search/docs/essentials' },
  ],
}

// External sources for blog notes, so every published piece links to the
// primary documentation behind its time-sensitive claims.
export const blogSources = {
  'google-ai-mode-changed-the-click': [
    { label: 'Google Search Central: AI features and your website', href: 'https://developers.google.com/search/docs/appearance/ai-features' },
    { label: 'Search Console performance report', href: 'https://support.google.com/webmasters/answer/7576553' },
  ],
  'five-blocks-of-an-answer-ready-page': [
    { label: 'Google Search Central: AI features and your website', href: 'https://developers.google.com/search/docs/appearance/ai-features' },
    { label: 'Structured data introduction', href: 'https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data' },
  ],
  'stop-reporting-average-position': [
    { label: 'Search Console performance report', href: 'https://support.google.com/webmasters/answer/7576553' },
    { label: 'Creating helpful, reliable, people-first content', href: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' },
  ],
  'geo-audit-what-ai-says-about-your-brand': [
    { label: 'Google Search Central: AI features and your website', href: 'https://developers.google.com/search/docs/appearance/ai-features' },
    { label: 'OpenAI: ChatGPT Search help', href: 'https://help.openai.com/en/articles/9237897-chatgpt-search' },
  ],
  'landing-page-test-before-ad-spend': [
    { label: 'Google Ads Help: Conversion tracking', href: 'https://support.google.com/google-ads/answer/1722054' },
    { label: 'web.dev: Core Web Vitals', href: 'https://web.dev/articles/vitals' },
  ],
  'email-deliverability-is-revenue-work': [
    { label: 'Email sender guidelines', href: 'https://support.google.com/mail/answer/81126' },
  ],
  '100-services-is-a-diagnostic': [
    { label: 'Google Search Essentials', href: 'https://developers.google.com/search/docs/essentials' },
  ],
  'tracking-ai-answer-visibility': [
    { label: 'Google Search Central: AI features and your website', href: 'https://developers.google.com/search/docs/appearance/ai-features' },
    { label: 'OpenAI: ChatGPT Search help', href: 'https://help.openai.com/en/articles/9237897-chatgpt-search' },
  ],
}

export function tagsFor(collection, slug) {
  const map = collection === 'blog' ? blogTagMap : articleTagMap
  return map[slug] || []
}

export function tagToSlug(tag) {
  return tag
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function allTagsFor(collection) {
  const map = collection === 'blog' ? blogTagMap : articleTagMap
  const seen = new Map()
  for (const tags of Object.values(map)) {
    for (const tag of tags) {
      const slug = tagToSlug(tag)
      if (!seen.has(slug)) seen.set(slug, tag)
    }
  }
  return [...seen.entries()].map(([slug, label]) => ({ slug, label }))
}

export function categoryToSlug(category) {
  return category
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}
