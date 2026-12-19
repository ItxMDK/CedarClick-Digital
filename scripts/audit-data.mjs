#!/usr/bin/env node
/**
 * Data-integrity audit.
 *
 * Checks the service catalogue for the problems that damage SEO silently:
 * duplicate slugs, duplicate or missing metadata, missing summaries, thin
 * records and duplicate FAQ questions. Runs without a build so it can be part
 * of any CI step.
 *
 * Usage: node scripts/audit-data.mjs
 */

import { existsSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { services, serviceCount, serviceCategories } from '../data/services/index.js'
import { articles } from '../data/articles.js'
import { blogPosts } from '../data/blog.js'
import { industries } from '../data/industries.js'
import { resources } from '../data/resources.js'
import { keywordClusters } from '../data/keyword-map.js'
import { stats } from '../data/site.js'
import {
  faqs,
  contactFaqs,
  consultationFaqs,
  servicesFaqs,
  homeFaqs,
  processFaqs,
  engagementFaqs,
} from '../data/site.js'

let problems = 0
const fail = (msg) => {
  problems += 1
  console.log(`  ✗ ${msg}`)
}

console.log(`\nServices: ${serviceCount}`)

// 1. Duplicate slugs
const bySlug = new Map()
for (const service of services) {
  if (!bySlug.has(service.slug)) bySlug.set(service.slug, [])
  bySlug.get(service.slug).push(service.title)
}
const duplicates = [...bySlug.entries()].filter(([, titles]) => titles.length > 1)
if (duplicates.length) {
  for (const [slug, titles] of duplicates) {
    fail(`duplicate slug "${slug}" defined ${titles.length}×: ${titles.join(' | ')}`)
  }
} else {
  console.log('  ✓ no duplicate slugs')
}

// 2. Metadata
const titles = new Map()
const descriptions = new Map()
let missingSummary = 0
let missingDescription = 0
let longTitle = 0

for (const service of services) {
  const seoTitle = service.seoTitle || `${service.title} Services`
  const seoDescription = service.seoDescription || service.summary || ''

  if (!service.summary || service.summary.length < 60) missingSummary += 1
  if (!seoDescription) missingDescription += 1
  if (`${seoTitle} | Cedar Click`.length > 65) longTitle += 1

  if (!titles.has(seoTitle)) titles.set(seoTitle, [])
  titles.get(seoTitle).push(service.slug)
  if (seoDescription) {
    if (!descriptions.has(seoDescription)) descriptions.set(seoDescription, [])
    descriptions.get(seoDescription).push(service.slug)
  }
}

if (missingDescription) fail(`${missingDescription} service pages have no meta description`)
if (missingSummary) fail(`${missingSummary} services have a summary under 60 characters`)
if (longTitle) console.log(`  ! ${longTitle} service titles exceed 65 characters after branding`)

for (const [title, slugs] of titles) {
  if (slugs.length > 1) fail(`duplicate title "${title}" used by ${slugs.join(', ')}`)
}
for (const [description, slugs] of descriptions) {
  if (slugs.length > 1) fail(`duplicate description (${description.slice(0, 60)}…) used by ${slugs.join(', ')}`)
}

// 3. Content depth
const thin = services.filter((service) => !service.sections?.length)
const withFaqs = services.filter((service) => (service.faqs || []).length >= 2)
console.log(`  · ${services.length - thin.length} services have unique body sections`)
console.log(`  · ${thin.length} services rely on shared scaffolding only`)
console.log(`  · ${withFaqs.length} services render at least 2 FAQs`)

// 4. Duplicate FAQ questions within a page
let dupFaqs = 0
for (const service of services) {
  const seen = new Set()
  for (const faq of service.faqs || []) {
    const key = faq.q.toLowerCase().trim()
    if (seen.has(key)) {
      dupFaqs += 1
      fail(`duplicate FAQ "${faq.q}" on /services/${service.slug}`)
    }
    seen.add(key)
  }
}

// 4b. Near-duplicate questions on one page.
//
// `data/services/index.js` de-duplicates FAQs by exact question text. Two
// questions that ask the same thing in slightly different words therefore both
// survive into the rendered page, which looks careless to a reader and splits
// the page's own answer targeting. Flag high word-overlap pairs.
const stopWords = new Set([
  'a','an','the','is','are','do','does','we','you','your','our','it','to','of','for','and','or',
  'be','can','how','what','which','who','when','why','should','would','will','with','on','in',
  'that','this','if','not','have','has','was','were','from','at','by','as','us','i','my',
])
const words = (q) =>
  new Set(
    q
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, '')
      .split(/\s+/)
      .filter((w) => w && !stopWords.has(w))
  )
const overlapRatio = (a, b) => {
  const A = words(a)
  const B = words(b)
  if (!A.size || !B.size) return 0
  let shared = 0
  for (const w of A) if (B.has(w)) shared += 1
  return shared / Math.min(A.size, B.size)
}

for (const service of services) {
  const list = service.faqs || []
  for (let i = 0; i < list.length; i += 1) {
    for (let j = i + 1; j < list.length; j += 1) {
      const ratio = overlapRatio(list[i].q, list[j].q)
      if (ratio >= 0.6) {
        fail(
          `near-duplicate FAQs on /services/${service.slug} — "${list[i].q}" vs "${list[j].q}" (${Math.round(ratio * 100)}% overlap)`
        )
      }
    }
  }
}

// 5. Rendered <title> collisions across page types.
//
// The Seo component appends " | Cedar Click" only when the result stays under
// 65 characters, so the comparison has to mirror that rule rather than compare
// raw strings.
const brand = ' | Cedar Click'
const renderTitle = (title) => {
  if (!title) return ''
  if (title.includes('Cedar Click')) return title
  return title.length + brand.length <= 65 ? `${title}${brand}` : title
}

const renderedTitles = new Map()
const addTitle = (title, route) => {
  const rendered = renderTitle(title)
  if (!rendered) return
  if (!renderedTitles.has(rendered)) renderedTitles.set(rendered, [])
  renderedTitles.get(rendered).push(route)
}

for (const service of services) {
  addTitle(service.seoTitle || `${service.title} Services`, `/services/${service.slug}`)
}
for (const industry of industries) {
  addTitle(industry.seoTitle || `${industry.title} Agency Services`, `/industries/${industry.slug}`)
}
for (const category of serviceCategories) {
  addTitle(category.seoTitle || `${category.title} Services`, `/services/category/${category.slug}`)
}

let titleCollisions = 0
for (const [title, routes] of renderedTitles) {
  if (routes.length > 1) {
    titleCollisions += 1
    fail(`identical rendered <title> on ${routes.length} URLs — "${title}" → ${routes.join(', ')}`)
  }
}
if (!titleCollisions) console.log('  ✓ no rendered title collisions across services, categories and industries')

// 5b. Meta description collisions across the same page types.
const renderedDescriptions = new Map()
const addDescription = (description, route) => {
  if (!description) return
  const key = description.replace(/\s+/g, ' ').trim().slice(0, 158)
  if (!renderedDescriptions.has(key)) renderedDescriptions.set(key, [])
  renderedDescriptions.get(key).push(route)
}
for (const service of services) {
  addDescription(service.seoDescription || service.summary, `/services/${service.slug}`)
}
for (const industry of industries) {
  addDescription(industry.seoDescription || industry.description, `/industries/${industry.slug}`)
}
for (const category of serviceCategories) {
  addDescription(category.seoDescription, `/services/category/${category.slug}`)
}
let descriptionCollisions = 0
for (const [description, routes] of renderedDescriptions) {
  if (routes.length > 1) {
    descriptionCollisions += 1
    fail(`identical meta description on ${routes.join(', ')} — "${description.slice(0, 70)}…"`)
  }
}
if (!descriptionCollisions) console.log('  ✓ no meta description collisions across services, categories and industries')

// 6. FAQ overlap between the shared question set and page-specific sets.
//
// A question answered identically on several URLs competes with itself and
// duplicates FAQPage markup. Overlap is measured on the question text.
const normaliseQuestion = (q) => q.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim()
const sharedQuestions = new Set(faqs.map((item) => normaliseQuestion(item.q)))

for (const [name, set] of [
  ['/contact', contactFaqs],
  ['/consultation', consultationFaqs],
  ['/services', servicesFaqs],
  ['/', homeFaqs],
  ['/process', processFaqs],
  ['/engagement', engagementFaqs],
]) {
  const clashes = set.filter((item) => sharedQuestions.has(normaliseQuestion(item.q)))
  if (clashes.length) {
    fail(`${name} repeats ${clashes.length} question(s) from the shared /faq set: ${clashes.map((c) => c.q).join('; ')}`)
  }
  const seen = new Set()
  for (const item of set) {
    const key = normaliseQuestion(item.q)
    if (seen.has(key)) fail(`${name} repeats its own question "${item.q}"`)
    seen.add(key)
  }
  for (let i = 0; i < set.length; i += 1) {
    for (let j = i + 1; j < set.length; j += 1) {
      const ratio = overlapRatio(set[i].q, set[j].q)
      if (ratio >= 0.6) {
        fail(`${name} has near-duplicate questions "${set[i].q}" vs "${set[j].q}" (${Math.round(ratio * 100)}% overlap)`)
      }
    }
  }
}

console.log(
  `  · ${homeFaqs.length} home, ${servicesFaqs.length} services, ${contactFaqs.length} contact, ${consultationFaqs.length} consultation, ${processFaqs.length} process, ${engagementFaqs.length} engagement FAQs`
)

// 7. Editorial
const postSlugs = new Set()
for (const post of [...articles, ...blogPosts]) {
  if (postSlugs.has(post.slug)) fail(`duplicate post slug "${post.slug}"`)
  postSlugs.add(post.slug)
  if (!post.excerpt || post.excerpt.length < 80) fail(`short excerpt on post "${post.slug}"`)
}

// 8. Service count consistency.
//
// The homepage, About page, services hub and schema derive their numbers from
// the catalogue, but the stats array is hand-maintained. Fail if it drifts.
const statsCount = stats.find((stat) => stat.label === 'services offered')
if (statsCount && statsCount.value !== String(serviceCount)) {
  fail(`data/site.js stats says "${statsCount.value} services offered" but catalogue has ${serviceCount}`)
}
const categoryTotal = serviceCategories.reduce(
  (total, category) => total + services.filter((service) => service.categorySlug === category.slug).length,
  0
)
if (categoryTotal !== serviceCount) {
  fail(`${serviceCount - categoryTotal} service(s) are not assigned to a known category`)
}

// 9. Resources integrity.
const resourceSlugs = new Set()
const allServiceSlugs = new Set(services.map((service) => service.slug))
const allArticleSlugs = new Set(articles.map((article) => article.slug))
for (const resource of resources) {
  if (resourceSlugs.has(resource.slug)) fail(`duplicate resource slug "${resource.slug}"`)
  resourceSlugs.add(resource.slug)
  if (!resource.summary || resource.summary.length < 80) fail(`short resource summary "${resource.slug}"`)
  if (!resource.sections?.length) fail(`resource "${resource.slug}" has no sections`)
  if (!resource.faqs?.length) fail(`resource "${resource.slug}" has no FAQs`)
  for (const slug of resource.relatedServices || []) {
    if (!allServiceSlugs.has(slug)) fail(`resource "${resource.slug}" links unknown service "${slug}"`)
  }
  for (const slug of resource.relatedArticles || []) {
    if (!allArticleSlugs.has(slug)) fail(`resource "${resource.slug}" links unknown article "${slug}"`)
  }
  for (const slug of resource.relatedResources || []) {
    if (!resourceSlugs.has(slug) && !resources.some((item) => item.slug === slug)) {
      fail(`resource "${resource.slug}" links unknown resource "${slug}"`)
    }
  }
  if (resource.download) {
    const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
    const file = path.join(root, 'public', resource.download.href)
    try {
      if (!existsSync(file) || statSync(file).size < 100) fail(`resource "${resource.slug}" download missing or empty: ${file}`)
    } catch {
      fail(`resource "${resource.slug}" download check failed: ${file}`)
    }
  }
}
console.log(`  · ${resources.length} resources checked`)

// 10. Keyword-to-URL map integrity.
for (const cluster of keywordClusters) {
  const url = cluster.primaryUrl
  if (url.startsWith('/services/')) {
    const slug = url.split('/')[2]
    if (!allServiceSlugs.has(slug)) fail(`keyword cluster "${cluster.id}" primary URL ${url} does not resolve to a service`)
  }
  if (url.startsWith('/articles/')) {
    const slug = url.split('/')[2]
    if (!allArticleSlugs.has(slug)) fail(`keyword cluster "${cluster.id}" primary URL ${url} does not resolve to an article`)
  }
  for (const support of cluster.supportingUrls || []) {
    if (support.startsWith('/resources/')) {
      const slug = support.split('/')[2]
      if (!resources.some((item) => item.slug === slug)) fail(`keyword cluster "${cluster.id}" supporting URL ${support} unknown resource`)
    }
  }
}
console.log(`  · ${keywordClusters.length} keyword clusters mapped`)

console.log(`\n${problems ? `${problems} problem(s) found` : 'No problems found'}\n`)
process.exitCode = problems ? 1 : 0
