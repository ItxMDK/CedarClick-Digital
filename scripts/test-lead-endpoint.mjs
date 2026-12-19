#!/usr/bin/env node
/**
 * Production smoke tests for the Cedar Click site.
 *
 * Usage: node scripts/test-lead-endpoint.mjs [baseUrl]
 * Default baseUrl: http://localhost:3100
 *
 * Tests:
 *   1. GET /api/lead -> 405 method_not_allowed
 *   2. POST invalid payload -> 400 validation_failed with field errors
 *   3. POST with honeypot filled -> 200 (silently accepted, not delivered)
 *   4. POST too fast (startedAt in the future/recent) -> 400 too_fast
 *   5. POST valid payload -> 200 and delivery channel configured, or 503/502
 *      with an honest failure message when no channel is configured.
 *   6. A sample of key pages return 200 with canonical, single H1 and valid JSON-LD.
 *
 * Exit code 0 only when all non-conditional checks pass. When the server has no
 * delivery channel configured, test 5 reports "not configured" and does not fail
 * the build — but it also does not claim a lead was delivered.
 */
const base = (process.argv[2] || 'http://localhost:3100').replace(/\/$/, '')

let failures = 0
const check = (label, condition, detail = '') => {
  if (condition) {
    console.log(`  ✓ ${label}`)
  } else {
    failures += 1
    console.log(`  ✗ ${label}${detail ? ` — ${detail}` : ''}`)
  }
}

async function postLead(body) {
  const response = await fetch(`${base}/api/lead`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const json = await response.json().catch(() => ({}))
  return { status: response.status, json }
}

console.log(`\nLead endpoint tests against ${base}`)

// 1. Wrong method
{
  const response = await fetch(`${base}/api/lead`)
  const json = await response.json().catch(() => ({}))
  check('GET /api/lead returns 405', response.status === 405, `got ${response.status}`)
  check('405 body uses method_not_allowed code', json.code === 'method_not_allowed', JSON.stringify(json))
}

const validBase = {
  name: 'Test Visitor',
  email: 'test.visitor@example.com',
  company: 'Example Ltd',
  website: 'https://example.com',
  reason: 'SEO, AEO or GEO',
  timeline: 'Ready to start',
  message: 'This is an automated smoke-test message that is long enough to pass validation.',
  formType: 'consultation',
  page: '/consultation',
  fax: '',
}

// 2. Validation errors
{
  const { status, json } = await postLead({
    ...validBase,
    name: 'A',
    email: 'not-an-email',
    message: 'too short',
    startedAt: Date.now() - 5000,
  })
  check('invalid payload returns 400', status === 400, `got ${status}`)
  check('validation error names the failing fields', json.code === 'validation_failed' && Boolean(json.errors?.name && json.errors?.email && json.errors?.message), JSON.stringify(json))
}

// 3. Honeypot filled is silently accepted
{
  const { status, json } = await postLead({ ...validBase, fax: 'bot-filled', startedAt: Date.now() - 5000 })
  check('honeypot submission is silently accepted (200, no id)', status === 200 && json.ok === true && json.id === 'accepted', JSON.stringify(json))
}

// 4. Too-fast submission
{
  const { status, json } = await postLead({ ...validBase, startedAt: Date.now() })
  check('instant submission returns 400 too_fast', status === 400 && json.code === 'too_fast', JSON.stringify(json))
}

// 5. Valid submission — must either deliver or honestly say delivery is not configured
{
  const { status, json } = await postLead({ ...validBase, startedAt: Date.now() - 5000 })
  if (status === 200 && json.ok && json.id && json.id !== 'accepted') {
    console.log(`  ✓ valid payload accepted and delivered (id ${json.id})`)
  } else if (status === 503 && json.code === 'delivery_not_configured') {
    console.log('  ! valid payload rejected honestly with 503 delivery_not_configured (no email/webhook configured for this test run)')
  } else if (status === 502 && json.code === 'delivery_failed') {
    failures += 1
    console.log(`  ✗ delivery channel configured but delivery failed: ${json.message}`)
  } else {
    failures += 1
    console.log(`  ✗ unexpected response for valid payload: ${status} ${JSON.stringify(json)}`)
  }
}

// 6. Key page smoke checks
const pages = [
  '/',
  '/services',
  '/services/voice-search-optimization',
  '/services/website-migration-seo',
  '/articles/seo-complete-guide-2026',
  '/services/google-ai-overviews-optimization',
  '/articles/local-seo-multi-location-playbook',
  '/services/online-reputation-management',
  '/services/linkedin-branding',
  '/services/shopify-seo',
  '/resources',
  '/resources/seo-migration-checklist',
  '/about',
  '/authors/cedar-click',
  '/consultation',
  '/contact',
  '/website-audit',
  '/dashboard',
]

console.log('\nPage smoke checks')
for (const path of pages) {
  const response = await fetch(`${base}${path}`)
  const html = await response.text()
  const h1s = (html.match(/<h1\b/gi) || []).length
  const canonical = (html.match(/<link rel="canonical" href="([^"]*)"/i) || [])[1] || ''
  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  let ldValid = ldBlocks.length > 0
  for (const block of ldBlocks) {
    try {
      JSON.parse(block[1])
    } catch {
      ldValid = false
    }
  }
  const expected = `https://cedarclick.netlify.app${path === '/' ? '' : path}`
  const ok = response.status === 200 && h1s === 1 && canonical === expected && ldValid
  check(
    `${path} returns 200 with one H1, correct canonical and valid JSON-LD`,
    ok,
    `status=${response.status} h1=${h1s} canonical=${canonical} ld=${ldValid}`
  )
  if (path === '/dashboard') {
    check('/dashboard is noindex', /<meta name="robots" content="noindex/i.test(html))
  }
  if (path === '/resources/seo-migration-checklist') {
    check('resource page links its Markdown download', html.includes('/downloads/seo-migration-checklist.md'))
  }
}

console.log(`\n${failures ? `${failures} failure(s)` : 'All smoke checks passed'}`)
process.exitCode = failures ? 1 : 0
