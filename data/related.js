// Editorial mapping: commercial category → supporting guides and notes.
//
// These are used to build "Related reading" blocks on service, category and
// industry pages. They are deliberately hand-picked rather than generated so
// every internal link is genuinely relevant.

import { articles } from './articles'
import { blogPosts } from './blog'
import { getService } from './services'

const guidesByCategory = {
  search: [
    'seo-complete-guide-2026',
    'answer-engine-optimization-guide',
    'generative-engine-optimization-guide',
    'technical-seo-checklist-javascript',
    'local-seo-multi-location-playbook',
  ],
  paid: ['google-ads-structure-creative-measurement'],
  content: ['content-strategy-in-ai-search-era', 'brand-positioning-framework'],
  social: ['digital-marketing-a-to-z'],
  lifecycle: ['email-lifecycle-revenue-guide'],
  web: ['cro-90-day-experimentation'],
  ai: ['generative-engine-optimization-guide', 'analytics-measurement-stack-2026'],
  creative: ['content-strategy-in-ai-search-era'],
  strategy: ['brand-positioning-framework', 'digital-marketing-a-to-z'],
  analytics: ['analytics-measurement-stack-2026'],
  reputation: ['brand-positioning-framework'],
  industries: ['local-seo-multi-location-playbook'],
}

const notesByCategory = {
  search: [
    'google-ai-mode-changed-the-click',
    'five-blocks-of-an-answer-ready-page',
    'stop-reporting-average-position',
    'tracking-ai-answer-visibility',
  ],
  paid: ['landing-page-test-before-ad-spend'],
  lifecycle: ['email-deliverability-is-revenue-work'],
  ai: ['geo-audit-what-ai-says-about-your-brand'],
  strategy: ['100-services-is-a-diagnostic'],
  content: ['100-services-is-a-diagnostic'],
  analytics: ['stop-reporting-average-position', 'tracking-ai-answer-visibility'],
  reputation: ['geo-audit-what-ai-says-about-your-brand'],
}

const articleBySlug = Object.fromEntries(articles.map((article) => [article.slug, article]))
const noteBySlug = Object.fromEntries(blogPosts.map((post) => [post.slug, post]))

export function guidesForCategory(categorySlug, limit = 3) {
  return (guidesByCategory[categorySlug] || [])
    .map((slug) => articleBySlug[slug])
    .filter(Boolean)
    .slice(0, limit)
}

export function notesForCategory(categorySlug, limit = 3) {
  return (notesByCategory[categorySlug] || [])
    .map((slug) => noteBySlug[slug])
    .filter(Boolean)
    .slice(0, limit)
}

// Editorial mapping: guide or note → commercial service pages that solve the
// problem the reader just learned about. Keeps every article connected to the
// services it supports.
const servicesByPost = {
  'digital-marketing-a-to-z': ['seo', 'answer-engine-optimization', 'generative-engine-optimization'],
  'seo-complete-guide-2026': ['seo', 'seo-audit', 'technical-seo'],
  'answer-engine-optimization-guide': ['answer-engine-optimization', 'featured-snippet-optimization', 'voice-search-optimization'],
  'generative-engine-optimization-guide': ['generative-engine-optimization', 'google-ai-overviews-optimization', 'ai-answer-visibility-audit'],
  'technical-seo-checklist-javascript': ['technical-seo', 'website-speed-optimization', 'seo-audit'],
  'local-seo-multi-location-playbook': ['multi-location-seo', 'local-seo', 'google-business-profile'],
  'google-ads-structure-creative-measurement': ['google-ads', 'ppc-audit', 'landing-page-design'],
  'content-strategy-in-ai-search-era': ['content-strategy', 'seo-content-writing', 'ai-search-content-optimization'],
  'cro-90-day-experimentation': ['conversion-rate-optimization', 'ab-testing', 'landing-page-design'],
  'email-lifecycle-revenue-guide': ['email-marketing', 'customer-journey-automation', 'email-automation'],
  'analytics-measurement-stack-2026': ['marketing-dashboards', 'conversion-tracking', 'google-analytics-4'],
  'brand-positioning-framework': ['brand-strategy', 'messaging-positioning', 'competitor-analysis'],
  'google-ai-mode-changed-the-click': ['google-ai-overviews-optimization', 'ai-search-content-optimization', 'generative-engine-optimization'],
  'five-blocks-of-an-answer-ready-page': ['answer-engine-optimization', 'featured-snippet-optimization', 'people-also-ask-optimization'],
  'stop-reporting-average-position': ['marketing-dashboards', 'conversion-tracking', 'seo-monitoring'],
  'geo-audit-what-ai-says-about-your-brand': ['generative-search-audit', 'ai-brand-mention-monitoring', 'generative-engine-optimization'],
  'landing-page-test-before-ad-spend': ['landing-page-design', 'ab-testing', 'conversion-rate-optimization'],
  'email-deliverability-is-revenue-work': ['email-marketing', 'email-automation', 'customer-journey-automation'],
  '100-services-is-a-diagnostic': ['marketing-audit', 'seo-audit', 'growth-strategy'],
  'tracking-ai-answer-visibility': ['ai-answer-visibility-audit', 'ai-brand-mention-monitoring', 'generative-engine-optimization'],
}

export function servicesForPost(slug) {
  return (servicesByPost[slug] || [])
    .map((serviceSlug) => getService(serviceSlug))
    .filter(Boolean)
    .slice(0, 3)
    .map((service) => ({
      href: `/services/${service.slug}`,
      label: service.title,
      meta: `Service · ${service.category}`,
    }))
}

/**
 * Returns ready-to-render link objects for RelatedReading.
 */
export function relatedReadingForCategory(categorySlug, limit = 4) {
  const guides = guidesForCategory(categorySlug, limit).map((article) => ({
    href: `/articles/${article.slug}`,
    label: article.title,
    meta: `Guide · ${article.category} · ${article.readTime}`,
  }))
  const notes = notesForCategory(categorySlug, limit).map((post) => ({
    href: `/blog/${post.slug}`,
    label: post.title,
    meta: `Note · ${post.category} · ${post.readTime}`,
  }))
  return [...guides, ...notes].slice(0, limit)
}
