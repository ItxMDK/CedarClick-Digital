import { useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, CircleCheck, Mail } from 'lucide-react'
import { contactReasons, site } from '../data/site'
import { trackEvent } from '../lib/analytics'

export const timelines = ['Ready to start', 'Next 1–3 months', '3–6 months', 'Exploring options']

function buildInitialForm(defaultReason) {
  return {
    name: '',
    email: '',
    company: '',
    website: '',
    reason: defaultReason || contactReasons[0],
    timeline: timelines[0],
    message: '',
    // Honeypot: real users never fill this.
    fax: '',
  }
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function LeadForm({
  defaultReason,
  showWebsite = false,
  websiteLabel = 'Website',
  messageLabel = 'Tell us about the business goal',
  messagePlaceholder = 'What are you trying to grow, what is getting in the way, and what would a good outcome look like?',
  submitLabel = 'Send enquiry',
  submitEvent = 'consultation_submit',
  formType = 'consultation',
}) {
  const [form, setForm] = useState(() => buildInitialForm(defaultReason))
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [serverError, setServerError] = useState('')
  const startedAtRef = useRef(Date.now())

  const busy = status === 'submitting'

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
    if (serverError) setServerError('')
  }

  const validate = () => {
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Please tell us your name.'
    if (!EMAIL_PATTERN.test(form.email.trim())) next.email = 'Please enter a valid email address.'
    if (showWebsite && !form.website.trim()) next.website = 'Please add the website you would like reviewed.'
    if (form.message.trim().length < 20) next.message = 'A little more detail helps us reply usefully (20+ characters).'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    if (form.fax) return // Honeypot triggered; do nothing.
    if (busy) return
    if (!validate()) return

    setStatus('submitting')
    setServerError('')

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          startedAt: startedAtRef.current,
          formType,
          page: typeof window !== 'undefined' ? window.location.pathname : '',
        }),
      })
      const data = await response.json().catch(() => ({}))

      if (response.ok && data.ok) {
        setStatus('success')
        // Fire only after the server confirms receipt and delivery.
        trackEvent(submitEvent, { form_type: formType, reason: form.reason })
        return
      }

      if (data.errors && typeof data.errors === 'object') {
        setErrors((current) => ({ ...current, ...data.errors }))
      }
      setServerError(
        data.message ||
          `We could not send your message. Please try again or email ${site.email} directly.`
      )
      setStatus('error')
    } catch {
      setServerError(
        `We could not reach the server. Check your connection and try again, or email ${site.email} directly.`
      )
      setStatus('error')
    }
  }

  const resetForm = () => {
    setForm(buildInitialForm(defaultReason))
    setErrors({})
    setServerError('')
    setStatus('idle')
    startedAtRef.current = Date.now()
  }

  if (status === 'success') {
    return (
      <div className="rounded-3xl border border-brand-200 bg-white p-8 sm:p-10" role="status" aria-live="polite">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
          <CircleCheck className="h-7 w-7" aria-hidden="true" />
        </span>
        <h2 className="mt-6 font-display text-2xl font-semibold text-ink">Message sent.</h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
          Thanks{form.name.trim() ? `, ${form.name.trim().split(' ')[0]}` : ''}. Your enquiry has been delivered to Cedar Click.
          A senior member of the team will reply within one business day.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn btn-primary">
            Back to home
            <ArrowUpRight aria-hidden="true" />
          </Link>
          <button type="button" className="btn btn-outline" onClick={resetForm}>
            Send another message
          </button>
        </div>
        <p className="mt-5 text-xs text-muted">
          Need to add something? Email{' '}
          <a
            className="font-semibold text-brand-700 underline underline-offset-4"
            href={`mailto:${site.email}?subject=${encodeURIComponent('Follow-up to website enquiry')}`}
            data-track-location="lead_form_success"
          >
            {site.email}
          </a>
          .
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      data-form-type={formType}
      className="rounded-3xl border border-line bg-white p-6 shadow-soft sm:p-8"
      aria-busy={busy}
    >
      {serverError ? (
        <div
          role="alert"
          className="mb-6 rounded-2xl border border-coral-200 bg-coral-50 p-4 text-sm leading-relaxed text-coral-800"
        >
          <p className="font-bold">Your message was not sent.</p>
          <p className="mt-1">{serverError}</p>
          <p className="mt-2">
            You can retry below or email{' '}
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent('Website enquiry')}`}
              className="font-semibold underline underline-offset-2"
              data-track-location="lead_form_error"
            >
              {site.email}
            </a>{' '}
            directly.
          </p>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="lead-name" className="field-label">
            Your name <span className="text-coral-500">*</span>
          </label>
          <input
            id="lead-name"
            name="name"
            value={form.name}
            onChange={update('name')}
            autoComplete="name"
            maxLength={120}
            disabled={busy}
            className={`field ${errors.name ? 'field-error' : ''}`}
            placeholder="Your name"
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'lead-name-error' : undefined}
          />
          {errors.name ? <p id="lead-name-error" className="error-text">{errors.name}</p> : null}
        </div>

        <div>
          <label htmlFor="lead-email" className="field-label">
            Work email <span className="text-coral-500">*</span>
          </label>
          <input
            id="lead-email"
            name="email"
            type="email"
            value={form.email}
            onChange={update('email')}
            autoComplete="email"
            maxLength={254}
            disabled={busy}
            className={`field ${errors.email ? 'field-error' : ''}`}
            placeholder="you@company.com"
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'lead-email-error' : undefined}
          />
          {errors.email ? <p id="lead-email-error" className="error-text">{errors.email}</p> : null}
        </div>

        <div>
          <label htmlFor="lead-company" className="field-label">
            Company
          </label>
          <input
            id="lead-company"
            name="company"
            value={form.company}
            onChange={update('company')}
            autoComplete="organization"
            maxLength={120}
            disabled={busy}
            className="field"
            placeholder="Company or project name"
          />
        </div>

        {showWebsite ? (
          <div>
            <label htmlFor="lead-website" className="field-label">
              {websiteLabel} <span className="text-coral-500">*</span>
            </label>
            <input
              id="lead-website"
              name="website"
              type="url"
              value={form.website}
              onChange={update('website')}
              maxLength={300}
              disabled={busy}
              className={`field ${errors.website ? 'field-error' : ''}`}
              placeholder="https://example.com"
              aria-required="true"
              aria-invalid={Boolean(errors.website)}
              aria-describedby={errors.website ? 'lead-website-error' : undefined}
            />
            {errors.website ? <p id="lead-website-error" className="error-text">{errors.website}</p> : null}
          </div>
        ) : null}

        <div>
          <label htmlFor="lead-timeline" className="field-label">
            Timeline
          </label>
          <select id="lead-timeline" name="timeline" value={form.timeline} onChange={update('timeline')} disabled={busy} className="field">
            {timelines.map((timeline) => (
              <option key={timeline} value={timeline}>
                {timeline}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="lead-reason" className="field-label">
            What do you need help with?
          </label>
          <select id="lead-reason" name="reason" value={form.reason} onChange={update('reason')} disabled={busy} className="field">
            {contactReasons.map((reason) => (
              <option key={reason} value={reason}>
                {reason}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="lead-message" className="field-label">
            {messageLabel} <span className="text-coral-500">*</span>
          </label>
          <textarea
            id="lead-message"
            name="message"
            rows={5}
            value={form.message}
            onChange={update('message')}
            maxLength={5000}
            disabled={busy}
            className={`field resize-none ${errors.message ? 'field-error' : ''}`}
            placeholder={messagePlaceholder}
            aria-required="true"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'lead-message-error' : 'lead-message-hint'}
          />
          {errors.message ? (
            <p id="lead-message-error" className="error-text">{errors.message}</p>
          ) : (
            <p id="lead-message-hint" className="mt-2 text-xs text-muted">
              No formal brief needed. A few sentences is plenty. {form.message.length}/5000
            </p>
          )}
        </div>

        {/* Honeypot */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="lead-fax">Leave this field empty</label>
          <input id="lead-fax" name="fax" tabIndex={-1} autoComplete="off" value={form.fax} onChange={update('fax')} />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs leading-relaxed text-muted">
          Your details are sent securely to Cedar Click and used only to respond to this enquiry. We never sell or share them. By submitting you agree to our{' '}
          <Link href="/privacy" className="font-semibold text-brand-700 underline underline-offset-2">
            privacy policy
          </Link>
          .
        </p>
        <button type="submit" className="btn btn-primary btn-lg shrink-0" disabled={busy}>
          {busy ? 'Sending…' : submitLabel}
          <ArrowUpRight aria-hidden="true" />
        </button>
      </div>

      <div className="mt-6 flex items-center gap-2 border-t border-line pt-4 text-xs text-muted">
        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
        Prefer email? Reach us at{' '}
        <a
          href={`mailto:${site.email}`}
          className="font-semibold text-brand-700 hover:underline"
          data-track-location="lead_form_footer"
        >
          {site.email}
        </a>
      </div>
    </form>
  )
}
