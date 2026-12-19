#!/usr/bin/env node
/**
 * Pulls genuine Google Search Console data and writes data/search-console.json
 * for the internal /dashboard page.
 *
 * Requires a Google Cloud service account with the Search Console API enabled
 * and read access to the property:
 *
 *   GSC_SERVICE_ACCOUNT_JSON  path to the service-account JSON key file
 *                             (or the JSON itself in an env var)
 *   GSC_SITE_URL              property, e.g. sc-domain:cedarclick.com
 *                             or https://cedarclick.netlify.app/
 *   GSC_DAYS                  optional, default 28
 *
 * Usage: npm run gsc:report
 *
 * No third-party dependencies: uses node:crypto for the JWT and global fetch.
 */
import { createSign } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SCOPE = 'https://www.googleapis.com/auth/webmasters.readonly'

function loadCredentials() {
  const raw = process.env.GSC_SERVICE_ACCOUNT_JSON
  if (!raw) throw new Error('GSC_SERVICE_ACCOUNT_JSON is not set.')
  const text = raw.trim().startsWith('{') ? raw : null
  if (text) return JSON.parse(text)
  return readFile(path.resolve(root, raw), 'utf8').then(JSON.parse)
}

function base64url(input) {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=+$/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
}

async function getAccessToken(credentials) {
  const now = Math.floor(Date.now() / 1000)
  const header = base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))
  const claim = base64url(
    JSON.stringify({
      iss: credentials.client_email,
      scope: SCOPE,
      aud: 'https://oauth2.googleapis.com/token',
      iat: now,
      exp: now + 3600,
    })
  )
  const unsigned = `${header}.${claim}`
  const signer = createSign('RSA-SHA256')
  signer.update(unsigned)
  const signature = signer
    .sign(credentials.private_key)
    .toString('base64')
    .replace(/=+$/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
  const assertion = `${unsigned}.${signature}`

  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }),
  })
  if (!response.ok) {
    throw new Error(`Token exchange failed (${response.status}): ${await response.text()}`)
  }
  const data = await response.json()
  return data.access_token
}

function isoDate(date) {
  return date.toISOString().slice(0, 10)
}

async function query(token, siteUrl, body) {
  const response = await fetch(
    `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    }
  )
  if (!response.ok) {
    throw new Error(`Search Console query failed (${response.status}): ${await response.text()}`)
  }
  return response.json()
}

const sum = (rows, key) => rows.reduce((total, row) => total + (row[key] || 0), 0)

async function main() {
  const siteUrl = process.env.GSC_SITE_URL
  if (!siteUrl) throw new Error('GSC_SITE_URL is not set.')
  const days = Number(process.env.GSC_DAYS) || 28
  const credentials = await loadCredentials()
  const token = await getAccessToken(credentials)

  const end = new Date()
  end.setUTCDate(end.getUTCDate() - 1)
  const start = new Date(end)
  start.setUTCDate(start.getUTCDate() - (days - 1))
  const dateRange = { start: isoDate(start), end: isoDate(end) }
  const base = { ...dateRange, rowLimit: 1000 }

  const [totalsRes, pageRes, queryRes, deviceRes] = await Promise.all([
    query(token, siteUrl, { ...dateRange, dimensions: [] }),
    query(token, siteUrl, { ...base, dimensions: ['page'] }),
    query(token, siteUrl, { ...base, dimensions: ['query'] }),
    query(token, siteUrl, { ...base, dimensions: ['device'] }),
  ])

  const totalsRow = totalsRes.rows?.[0] || {}
  const impressions = totalsRow.impressions || 0
  const clicks = totalsRow.clicks || 0

  const pages = (pageRes.rows || []).map((row) => ({
    path: String(row.keys?.[0] || '').replace(/^https?:\/\/[^/]+/, '') || '/',
    impressions: row.impressions || 0,
    clicks: row.clicks || 0,
    ctr: row.ctr || 0,
    position: row.position ?? null,
  }))
  const queries = (queryRes.rows || []).map((row) => ({
    query: row.keys?.[0] || '',
    impressions: row.impressions || 0,
    clicks: row.clicks || 0,
    ctr: row.ctr || 0,
    position: row.position ?? null,
  }))
  const devices = (deviceRes.rows || []).map((row) => ({
    device: row.keys?.[0] || 'unknown',
    impressions: row.impressions || 0,
    clicks: row.clicks || 0,
    ctr: row.ctr || 0,
    position: row.position ?? null,
  }))

  const payload = {
    generatedAt: new Date().toISOString(),
    source: 'Google Search Console API',
    siteUrl,
    dateRange,
    totals: {
      impressions,
      clicks,
      ctr: impressions ? clicks / impressions : 0,
      averagePosition: totalsRow.position ?? null,
      queriesReported: queries.length,
    },
    dimensions: {
      averagePosition: totalsRow.position != null,
      device: devices.length > 0,
      searchAppearance: false,
      queryRows: queries.length > 0,
      indexCoverage: false,
    },
    note:
      'Search appearance and index-coverage counts are not exposed by this basic query and are shown as unavailable. Device and query rows reflect the API response for the selected date range.',
    pages: pages.sort((a, b) => b.impressions - a.impressions),
    queries: queries.sort((a, b) => b.impressions - a.impressions),
    devices,
    pageTotals: { impressions: sum(pages, 'impressions'), clicks: sum(pages, 'clicks') },
  }

  const outFile = path.join(root, 'data', 'search-console.json')
  await writeFile(outFile, `${JSON.stringify(payload, null, 2)}\n`, 'utf8')
  console.log(`Wrote ${outFile}`)
  console.log(
    `Period ${dateRange.start} → ${dateRange.end}: ${clicks} clicks / ${impressions} impressions (${queries.length} queries, ${pages.length} pages)`
  )
}

main().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
