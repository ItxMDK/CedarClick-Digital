#!/usr/bin/env node
/**
 * Runtime SEO verification for priority URLs.
 *
 * Usage: node scripts/verify-seo.mjs [baseUrl]
 * Default baseUrl: http://localhost:3100
 */
const base = (process.argv[2] || 'http://localhost:3100').replace(/\/$/, '')

const priority = [
  '/',
  '/services',
  '/blog',
  '/articles',
  '/website-audit',
  '/consultation',
  '/contact',
  '/services/voice-search-optimization',
  '/services/google-ai-overviews-optimization',
  '/services/website-migration-seo',
  '/services/multi-location-seo',
  '/services/local-seo',
  '/services/landing-page-design',
  '/services/shopify-seo',
  '/services/linkedin-branding',
  '/services/ppc-audit',
  '/services/youtube-seo',
  '/services/online-reputation-management',
  '/services/competitor-analysis',
  '/services/responsive-web-design',
  '/services/customer-journey-automation',
  '/services/category/search',
  '/services/category/web',
  '/industries/real-estate',
  '/industries/saas',
  '/faq',
  '/articles/local-seo-multi-location-playbook',
  '/blog/google-ai-mode-changed-the-click',
  '/resources',
  '/resources/seo-migration-checklist',
  '/resources/technical-seo-audit-checklist',
  '/resources/voice-search-query-research-template',
  '/resources/multi-location-seo-framework',
  '/resources/ai-visibility-measurement-methodology',
  '/resources/search-console-reporting-template',
  '/about',
  '/authors/cedar-click',
  '/dashboard',
]

const decode = (value) =>
  value
    .replace(/&amp;/g, '&')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')

const match = (html, regex) => {
  const result = html.match(regex)
  return result ? decode(result[1]).trim() : ''
}

let failures = 0
const seenTitles = new Map()
const seenDescriptions = new Map()

for (const path of priority) {
  const url = `${base}${path}`
  const response = await fetch(url)
  const html = await response.text()
  const title = match(html, /<title[^>]*>([^<]+)<\/title>/i)
  const description = match(html, /<meta name="description" content="([^"]*)"/i)
  const canonical = match(html, /<link rel="canonical" href="([^"]*)"/i)
  const h1s = (html.match(/<h1\b/gi) || []).length
  const robots = match(html, /<meta name="robots" content="([^"]*)"/i)
  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  let ldValid = true
  for (const block of ldBlocks) {
    try {
      JSON.parse(block[1])
    } catch {
      ldValid = false
    }
  }

  const issues = []
  if (response.status !== 200) issues.push(`status ${response.status}`)
  if (!title) issues.push('missing title')
  if (!description) issues.push('missing description')
  if (title.length > 65) issues.push(`title ${title.length} chars`)
  if (description.length > 158) issues.push(`description ${description.length} chars`)
  const expectedCanonical = `https://cedarclick.netlify.app${path === '/' ? '' : path}`
  if (canonical !== expectedCanonical) issues.push(`canonical ${canonical}`)
  if (h1s !== 1) issues.push(`${h1s} h1 tags`)
  if (path === '/dashboard') {
    if (!robots.includes('noindex')) issues.push('dashboard must be noindex')
  } else if (robots.includes('noindex')) {
    issues.push('unexpected noindex')
  }
  if (!ldValid) issues.push('invalid JSON-LD')
  if (seenTitles.has(title)) issues.push(`duplicate title with ${seenTitles.get(title)}`)
  if (seenDescriptions.has(description)) issues.push(`duplicate description with ${seenDescriptions.get(description)}`)
  seenTitles.set(title, path)
  seenDescriptions.set(description, path)

  if (issues.length) failures += 1
  console.log(`${issues.length ? '✗' : '✓'} ${path}`)
  if (issues.length) console.log(`    ${issues.join('; ')}`)
  console.log(`    title (${title.length}): ${title}`)
  if (path === '/services/multi-location-seo') {
    if (!html.includes('Multi-Location Local SEO Services &amp; Strategy')) {
      failures += 1
      console.log('    ✗ SEO title override not rendered')
    }
    if (!/How (<!-- -->)?Multi-Location SEO(<!-- -->)? works in practice/.test(html)) {
      failures += 1
      console.log('    ✗ service detail section not rendered')
    }
  }
  if (path === '/articles/local-seo-multi-location-playbook') {
    if (!html.includes('/services/multi-location-seo')) {
      failures += 1
      console.log('    ✗ related service link missing')
    }
  }
}

// Sitemap and robots
const sitemap = await (await fetch(`${base}/sitemap.xml`)).text()
const indexXml = await (await fetch(`${base}/sitemap-index.xml`)).text()
const robots = await (await fetch(`${base}/robots.txt`)).text()
const sitemapBundle = `${sitemap}\n${indexXml}`
for (const path of [
  '/services/voice-search-optimization',
  '/services/google-ai-overviews-optimization',
  '/services/website-migration-seo',
  '/services/multi-location-seo',
  '/resources',
  '/resources/seo-migration-checklist',
]) {
  if (!sitemapBundle.includes(path)) {
    failures += 1
    console.log(`✗ sitemap missing ${path}`)
  }
}
if (sitemapBundle.includes('/dashboard')) {
  failures += 1
  console.log('✗ sitemap must not include /dashboard')
}
if (!robots.includes('Sitemap: https://cedarclick.netlify.app/sitemap.xml')) {
  failures += 1
  console.log('✗ robots.txt sitemap declaration missing')
}
if (!robots.includes('Disallow: /dashboard')) {
  failures += 1
  console.log('✗ robots.txt should disallow /dashboard')
}
console.log(`\n${failures ? `${failures} issue(s) found` : 'All priority URLs valid'}`)
process.exitCode = failures ? 1 : 0
