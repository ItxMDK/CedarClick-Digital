// Server-side lead endpoint for consultation, contact and website-audit forms.
//
// Pages Router API route (kept as .jsx because next.config.mjs limits
// pageExtensions to ['jsx']). It validates all input, applies a honeypot,
// minimum-fill-time check and per-IP rate limit, then delivers the enquiry by
// email (Resend), webhook or an explicitly configured local store.
//
// Delivery channels are opt-in through environment variables. If none is
// configured the endpoint returns 503 rather than pretending the message was
// delivered; the form then shows an honest failure with direct email fallback.
//
// Environment:
//   RESEND_API_KEY + LEAD_TO_EMAIL (+ optional LEAD_FROM_EMAIL)
//   LEAD_WEBHOOK_URL
//   LEAD_STORE_PATH (local/self-hosted testing only)
//   LEAD_RATE_LIMIT_MAX (default 5), LEAD_RATE_LIMIT_WINDOW_MS (default 600000)

import { appendFile, mkdir } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import path from 'node:path'
import { contactReasons, site } from '../../data/site'

export const config = {
  api: {
    bodyParser: { sizeLimit: '16kb' },
  },
}

const ALLOWED_FORM_TYPES = new Set(['consultation', 'contact', 'website-audit', 'general'])
const ALLOWED_TIMELINES = new Set(['Ready to start', 'Next 1–3 months', '3–6 months', 'Exploring options', ''])
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// In-memory rate limiter. Serverless instances are short-lived, so this is a
// best-effort abuse guard rather than a distributed limiter. Platform-level
// protections (Netlify/WAF) remain the first line of defence.
const attempts = new Map()

function getClientIp(req) {
  const headers = req.headers || {}
  const direct = headers['x-nf-client-connection-ip'] || headers['x-real-ip']
  if (typeof direct === 'string' && direct.trim()) return direct.trim()
  const forwarded = headers['x-forwarded-for']
  if (typeof forwarded === 'string' && forwarded.trim()) return forwarded.split(',')[0].trim()
  return req.socket?.remoteAddress || 'unknown'
}

function isRateLimited(key) {
  const max = Number(process.env.LEAD_RATE_LIMIT_MAX) || 5
  const windowMs = Number(process.env.LEAD_RATE_LIMIT_WINDOW_MS) || 10 * 60 * 1000
  const now = Date.now()
  const current = (attempts.get(key) || []).filter((time) => now - time < windowMs)
  if (current.length >= max) {
    attempts.set(key, current)
    return true
  }
  current.push(now)
  attempts.set(key, current)
  // Opportunistic cleanup so the map does not grow without bound.
  if (attempts.size > 500) {
    for (const [entryKey, times] of attempts) {
      if (!times.some((time) => now - time < windowMs)) attempts.delete(entryKey)
    }
  }
  return false
}

const asString = (value, max = 5000) =>
  typeof value === 'string' ? value.trim().slice(0, max) : ''

function isSafeHttpUrl(value) {
  try {
    const url = new URL(value.startsWith('http') ? value : `https://${value}`)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

function validate(payload) {
  const errors = {}
  const name = asString(payload.name, 120)
  const email = asString(payload.email, 254).toLowerCase()
  const company = asString(payload.company, 120)
  const websiteRaw = asString(payload.website, 300)
  const reasonRaw = asString(payload.reason, 120)
  const timeline = asString(payload.timeline, 60)
  const message = asString(payload.message, 5000)
  const formType = ALLOWED_FORM_TYPES.has(payload.formType) ? payload.formType : 'general'
  const page = asString(payload.page, 200)

  if (name.length < 2) errors.name = 'Please tell us your name.'
  if (!EMAIL_PATTERN.test(email)) errors.email = 'Please enter a valid email address.'
  if (company.length > 120) errors.company = 'Company name is too long.'
  if (formType === 'website-audit' && !websiteRaw) {
    errors.website = 'Please add the website you would like reviewed.'
  } else if (websiteRaw && !isSafeHttpUrl(websiteRaw)) {
    errors.website = 'Please enter a valid website address.'
  }
  if (message.length < 20) errors.message = 'Please add a little more detail (at least 20 characters).'
  if (message.length > 5000) errors.message = 'Please keep the message under 5,000 characters.'

  const reason = contactReasons.includes(reasonRaw) ? reasonRaw : 'Something else'
  const timelineValue = ALLOWED_TIMELINES.has(timeline) ? timeline : ''

  return {
    errors,
    data: {
      name,
      email,
      company,
      website: websiteRaw,
      reason,
      timeline: timelineValue,
      message,
      formType,
      page: page.startsWith('/') ? page : '',
    },
  }
}

function buildEmailText(data, meta) {
  return [
    `New ${data.formType} enquiry from ${site.url}`,
    '',
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    data.company ? `Company: ${data.company}` : null,
    data.website ? `Website: ${data.website}` : null,
    data.timeline ? `Timeline: ${data.timeline}` : null,
    `Reason: ${data.reason}`,
    data.page ? `Submitted from: ${data.page}` : null,
    `Received: ${meta.receivedAt}`,
    '',
    'Message:',
    data.message,
  ]
    .filter(Boolean)
    .join('\n')
}

async function sendWithResend(data, meta) {
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.LEAD_TO_EMAIL
  if (!apiKey || !to) return false
  const from = process.env.LEAD_FROM_EMAIL || 'Cedar Click Website <onboarding@resend.dev>'
  const subject = `New ${data.formType} enquiry — ${data.name.replace(/[\r\n]+/g, ' ')}`
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: to.split(',').map((item) => item.trim()).filter(Boolean),
      reply_to: data.email,
      subject,
      text: buildEmailText(data, meta),
    }),
  })
  if (!response.ok) {
    const detail = await response.text().catch(() => '')
    throw new Error(`Resend delivery failed (${response.status}): ${detail.slice(0, 200)}`)
  }
  return true
}

async function sendWithWebhook(data, meta) {
  const url = process.env.LEAD_WEBHOOK_URL
  if (!url) return false
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ event: 'lead_submitted', ...meta, ...data }),
  })
  if (!response.ok) throw new Error(`Webhook delivery failed (${response.status})`)
  return true
}

async function storeLocally(data, meta) {
  const target = process.env.LEAD_STORE_PATH
  if (!target) return false
  await mkdir(path.dirname(target), { recursive: true })
  await appendFile(target, `${JSON.stringify({ ...meta, ...data })}\n`, 'utf8')
  return true
}

async function deliver(data, meta) {
  if (await sendWithResend(data, meta)) return 'resend'
  if (await sendWithWebhook(data, meta)) return 'webhook'
  if (await storeLocally(data, meta)) return 'store'
  return null
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, code: 'method_not_allowed', message: 'Use POST.' })
  }

  const payload = req.body && typeof req.body === 'object' ? req.body : {}
  const ip = getClientIp(req)

  if (isRateLimited(ip)) {
    return res.status(429).json({
      ok: false,
      code: 'rate_limited',
      message: `Too many attempts. Please wait a few minutes or email ${site.email}.`,
    })
  }

  // Honeypot: return success to bots without delivering or logging anything.
  if (asString(payload.fax, 200)) {
    return res.status(200).json({ ok: true, id: 'accepted' })
  }

  // Minimum fill time. Real visitors take far longer than a second to write a
  // message; automated submissions usually do not. Missing timestamps are
  // treated as invalid so clients cannot bypass the check by omitting it.
  const startedAt = Number(payload.startedAt)
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < 1200) {
    return res.status(400).json({
      ok: false,
      code: 'too_fast',
      message: 'Please take a moment to complete the message and try again.',
    })
  }

  const { errors, data } = validate(payload)
  if (Object.keys(errors).length) {
    return res.status(400).json({ ok: false, code: 'validation_failed', errors })
  }

  const meta = {
    id: randomUUID(),
    receivedAt: new Date().toISOString(),
    formType: data.formType,
  }

  try {
    const channel = await deliver(data, meta)
    if (!channel) {
      return res.status(503).json({
        ok: false,
        code: 'delivery_not_configured',
        message: `Our form delivery is temporarily unavailable. Please email ${site.email} directly and we will reply within one business day.`,
      })
    }
    // Minimal operational log — no message body or personal details.
    console.info(`[lead] received form=${data.formType} id=${meta.id} channel=${channel}`)
    return res.status(200).json({ ok: true, id: meta.id })
  } catch (error) {
    console.error(`[lead] delivery error id=${meta.id}: ${error.message}`)
    return res.status(502).json({
      ok: false,
      code: 'delivery_failed',
      message: `We could not send your message right now. Please try again or email ${site.email}.`,
    })
  }
}
