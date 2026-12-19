#!/usr/bin/env node
/**
 * Link and route audit for the Cedar Click site.
 *
 * Usage:
 *   node scripts/check-links.mjs            # internal routes + data references
 *   node scripts/check-links.mjs --external # also fetch external links
 *
 * The site is a Next.js Pages Router project, so routes are derived from
 * pages/*.jsx and expanded with the slug sets in data/. No Next runtime is
 * needed and the script has no dependencies.
 */

import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const checkExternal = process.argv.includes('--external')

const files = []
function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry)
    const stat = statSync(full)
    if (stat.isDirectory()) walk(full)
    else files.push(full)
  }
}
walk(path.join(root, 'pages'))
walk(path.join(root, 'components'))
walk(path.join(root, 'data'))
walk(path.join(root, 'lib'))

const read = (relative) => readFileSync(path.join(root, relative), 'utf8')
const sourceFiles = files.filter((file) => /\.(jsx?|mjs)$/.test(file))

function lineAt(source, index) {
  return source.slice(0, index).split('\n').length
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

// ---------------------------------------------------------------------------
// Route catalogue
// ---------------------------------------------------------------------------

const routePatterns = new Set()
const pageDir = path.join(root, 'pages')

for (const file of files) {
  if (!file.startsWith(pageDir)) continue
  if (!file.endsWith('.jsx')) continue
  let rel = path.relative(pageDir, file).replace(/\\/g, '/')
  if (rel.startsWith('_') || rel === '404.jsx') continue
  let route
  if (rel === 'index.jsx') {
    route = '/'
  } else {
    route = '/' + rel.replace(/\.jsx$/, '').replace(/\/index$/, '')
  }
  routePatterns.add(route)
}

const nextConfig = read('next.config.mjs')
const redirectPatterns = new Set(
  [...nextConfig.matchAll(/source:\s*'([^']+)'/g)].map((match) => match[1])
)

function slugsFrom(relative, { pattern = /^    slug: '([^']+)'/gm } = {}) {
  return [...read(relative).matchAll(pattern)].map((match) => match[1])
}

const serviceFiles = files.filter(
  (file) => file.startsWith(path.join(root, 'data', 'services')) && file.endsWith('.js')
)
const serviceSlugs = new Set()
for (const file of serviceFiles) {
  const source = readFileSync(file, 'utf8')
  // Services are constructed with s('slug', 'Title', { … }).
  for (const match of source.matchAll(/\bs\('([a-z0-9-]+)'/g)) serviceSlugs.add(match[1])
  // Category records still use a plain slug property.
  for (const match of source.matchAll(/^    slug: '([^']+)'/gm)) serviceSlugs.add(match[1])
}

const industrySlugs = slugsFrom('data/industries.js')
const projectSlugs = slugsFrom('data/projects.js')
const blogSlugs = slugsFrom('data/blog.js')
const articleSlugs = slugsFrom('data/articles.js')
const roleSlugs = slugsFrom('data/roles.js')
const serviceCategorySlugs = slugsFrom('data/services/categories.js')
const resourceSlugs = slugsFrom('data/resources.js', { pattern: /^    slug: '([^']+)'/gm })

function categoriesFrom(relative) {
  const values = [...read(relative).matchAll(/^    category: '([^']+)'/gm)].map((match) => match[1])
  return [...new Set(values.map(slugify))]
}

function tagsFrom(relative, mapName) {
  const source = read(relative)
  const start = source.indexOf(`export const ${mapName}`)
  const end = source.indexOf('export const', start + 10)
  const block = source.slice(start, end === -1 ? undefined : end)
  const tags = new Set()
  for (const match of block.matchAll(/\[([^\]]+)\]/g)) {
    for (const tag of match[1].matchAll(/'([^']+)'/g)) tags.add(slugify(tag[1]))
  }
  return [...tags]
}

const expansions = {
  'services/[slug]': [...serviceSlugs],
  'services/category/[slug]': serviceCategorySlugs,
  'industries/[slug]': industrySlugs,
  'work/[slug]': projectSlugs,
  'blog/[slug]': blogSlugs,
  'blog/category/[slug]': categoriesFrom('data/blog.js'),
  'blog/tag/[slug]': tagsFrom('data/taxonomy.js', 'blogTagMap'),
  'articles/[slug]': articleSlugs,
  'articles/category/[slug]': categoriesFrom('data/articles.js'),
  'articles/tag/[slug]': tagsFrom('data/taxonomy.js', 'articleTagMap'),
  'careers/[slug]': roleSlugs,
  'insights/[slug]': [],
  'resources/[slug]': resourceSlugs,
}

const routes = new Set(routePatterns)
for (const [pattern, values] of Object.entries(expansions)) {
  for (const value of values) routes.add('/' + pattern.replace('[slug]', value))
}

// ---------------------------------------------------------------------------
// Internal link extraction
// ---------------------------------------------------------------------------

const ASSET_PATTERN = /^(\/_next\/|\/images\/|\/downloads\/|\/favicon|\/vite\.svg|\/apple-touch|\/site\.webmanifest|\/robots\.txt|\/sitemap\.xml$|\/llms\.txt)/
const publicDir = path.join(root, 'public')

const internal = []
const external = new Set()

for (const file of sourceFiles) {
  const source = readFileSync(file, 'utf8')
  const relative = path.relative(root, file).replace(/\\/g, '/')

  // Quoted or template strings that start with a single slash.
  for (const match of source.matchAll(/(['"`])(\/[A-Za-z0-9_\-./$\[\]{}]*)\1/g)) {
    const value = match[2]
    if (value.startsWith('//')) continue
    internal.push({ value, relative, line: lineAt(source, match.index) })
  }

  // `href: '/path'` style object properties are covered above. This catches
  // props spread across lines such as href={'/x'}.
  for (const match of source.matchAll(/href=\{\s*['"`]([^'"`]+)['"`]\s*\}/g)) {
    if (match[1].startsWith('/')) {
      internal.push({ value: match[1], relative, line: lineAt(source, match.index) })
    }
  }

  for (const match of source.matchAll(/https:\/\/[^\s'"`<>)]+/g)) {
    const url = match[0].replace(/[.,;]+$/, '')
    // Skip URLs assembled at runtime; they are not fetchable literals.
    if (url.includes('${') || url.includes('+')) continue
    external.add(url)
  }
}

const uniqueInternal = new Map()
for (const link of internal) {
  const key = link.value
  if (!uniqueInternal.has(key)) uniqueInternal.set(key, link)
}

function toRegex(pattern) {
  const escaped = pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp('^' + escaped.replace(/\\\*|\\\$\\\{[^}]*\\\}/g, '[^/]+') + '$')
}

function normaliseWildcard(value) {
  return value.replace(/\$\{[^}]*\}/g, '*')
}

const broken = []
const checkedRoutes = new Set()

for (const link of uniqueInternal.values()) {
  const value = link.value.split('?')[0].split('#')[0]
  if (!value || value === '/') continue
  if (ASSET_PATTERN.test(value)) {
    const assetPath = value.split('?')[0]
    if (!existsSync(path.join(publicDir, assetPath))) {
      broken.push({ ...link, reason: 'missing public asset' })
    }
    continue
  }
  if (value.includes('${')) {
    const pattern = normaliseWildcard(value)
    const regex = toRegex(pattern)
    const matches = [...routes].some((route) => regex.test(route))
    const redirectMatch = [...redirectPatterns].some((source) => toRegex(source.replace(/:[^/]+/g, '*')).test(value))
    if (!matches && !redirectMatch) {
      broken.push({ ...link, reason: 'no route matches this template' })
    }
    continue
  }
  if (value.includes(':') && !value.startsWith('/')) continue
  checkedRoutes.add(value)
  if (!routes.has(value) && !redirectPatterns.has(value)) {
    broken.push({ ...link, reason: 'route does not exist' })
  }
}

// ---------------------------------------------------------------------------
// Data integrity checks
// ---------------------------------------------------------------------------

const dataIssues = []

function checkServiceSlug(slug, where, line) {
  if (!serviceSlugs.has(slug)) {
    dataIssues.push({ where, line, message: `unknown service slug "${slug}"` })
  }
}

const industriesSource = read('data/industries.js')
for (const match of industriesSource.matchAll(/serviceSlugs: \[([^\]]+)\]/g)) {
  const line = lineAt(industriesSource, match.index)
  for (const slug of match[1].matchAll(/'([^']+)'/g)) {
    checkServiceSlug(slug[1], 'data/industries.js', line)
  }
}

for (const file of serviceFiles) {
  const source = readFileSync(file, 'utf8')
  const relative = path.relative(root, file).replace(/\\/g, '/')
  for (const match of source.matchAll(/^\s+related: \[([^\]]+)\]/gm)) {
    const line = lineAt(source, match.index)
    for (const slug of match[1].matchAll(/'([^']+)'/g)) {
      checkServiceSlug(slug[1], relative, line)
    }
  }
}

// Glossary entries link to service slugs via g(term, definition, category, slug).
const glossarySource = read('data/glossary.js')
for (const match of glossarySource.matchAll(/g\('[^']*',\s*'[^']*',\s*'[^']*',\s*'([^']+)'\)/g)) {
  checkServiceSlug(match[1], 'data/glossary.js', lineAt(glossarySource, match.index))
}

// getService('x') / getProject('x') style lookups must resolve to real data.
const lookupChecks = [
  ['getService', serviceSlugs],
  ['getIndustry', industrySlugs],
  ['getProject', projectSlugs],
  ['getBlogPost', blogSlugs],
  ['getArticle', articleSlugs],
  ['getCategory', serviceCategorySlugs],
]

for (const file of sourceFiles) {
  const source = readFileSync(file, 'utf8')
  const relative = path.relative(root, file).replace(/\\/g, '/')
  for (const [fn, set] of lookupChecks) {
    for (const match of source.matchAll(new RegExp(`${fn}\\('([^']+)'\\)`, 'g'))) {
      if (!set.has(match[1])) {
        dataIssues.push({
          where: relative,
          line: lineAt(source, match.index),
          message: `${fn}('${match[1]}') has no matching record`,
        })
      }
    }
  }
}

// Icon names used in data must exist in ServiceIcon's map.
const iconSource = read('components/ServiceIcon.jsx')
const iconKeys = new Set(
  [...iconSource.matchAll(/^\s+'?([a-z-]+)'?:/gm)].map((match) => match[1])
)
for (const file of sourceFiles) {
  if (!file.includes(path.sep + 'data' + path.sep)) continue
  const source = readFileSync(file, 'utf8')
  const relative = path.relative(root, file).replace(/\\/g, '/')
  for (const match of source.matchAll(/^\s+icon: '([^']+)'/gm)) {
    if (!iconKeys.has(match[1]) && match[1] !== 'icon' && match[1] !== 'Map') {
      dataIssues.push({
        where: relative,
        line: lineAt(source, match.index),
        message: `unknown icon key "${match[1]}" (ServiceIcon falls back to Sparkles)`,
      })
    }
  }
}

// ---------------------------------------------------------------------------
// External link checks
// ---------------------------------------------------------------------------

async function checkExternalLinks() {
  const results = []
  const urls = [...external]
  let cursor = 0

  async function worker() {
    while (cursor < urls.length) {
      const url = urls[cursor++]
      try {
        const controller = new AbortController()
        const timer = setTimeout(() => controller.abort(), 15000)
        let response = await fetch(url, {
          redirect: 'follow',
          signal: controller.signal,
          headers: { 'user-agent': 'CedarClickLinkCheck/1.0' },
        })
        if (response.status === 405 || response.status === 403) {
          response = await fetch(url, {
            redirect: 'follow',
            signal: controller.signal,
            headers: { 'user-agent': 'Mozilla/5.0 (compatible; CedarClickLinkCheck/1.0)' },
          })
        }
        clearTimeout(timer)
        results.push({ url, status: response.status })
      } catch (error) {
        results.push({ url, status: 0, error: error.message })
      }
    }
  }

  await Promise.all(Array.from({ length: 6 }, worker))
  return results
}

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------

const internalCount = [...checkedRoutes].length
const dynamicCount = [...uniqueInternal.keys()].filter((value) => value.includes('${')).length

console.log('Cedar Click link audit')
console.log('---------------------')
console.log(`Routes known:       ${routes.size}`)
console.log(`Links found:        ${uniqueInternal.size} unique internal, ${external.size} unique external`)
console.log(`Routes checked:     ${internalCount} literal, ${dynamicCount} template`)
console.log(`Redirect sources:   ${redirectPatterns.size}`)

if (broken.length) {
  console.log(`\nBroken internal links (${broken.length}):`)
  for (const item of broken) {
    console.log(`  ✗ ${item.value} — ${item.reason} (${item.relative}:${item.line})`)
  }
} else {
  console.log('\n✓ No broken internal links found.')
}

if (dataIssues.length) {
  console.log(`\nData reference problems (${dataIssues.length}):`)
  for (const issue of dataIssues) {
    console.log(`  ✗ ${issue.message} (${issue.where}:${issue.line})`)
  }
} else {
  console.log('✓ All data references resolve.')
}

if (checkExternal) {
  console.log('\nChecking external links…')
  const results = await checkExternalLinks()
  const failed = results.filter((result) => result.status < 200 || result.status >= 400)
  if (failed.length) {
    console.log(`\nExternal links needing attention (${failed.length}):`)
    for (const item of failed) {
      console.log(`  ✗ ${item.url} — ${item.status || item.error}`)
    }
  } else {
    console.log(`✓ All ${results.length} external links responded 2xx/3xx.`)
  }
  if (failed.length) process.exitCode = 1
}

if (broken.length || dataIssues.length) process.exitCode = 1
