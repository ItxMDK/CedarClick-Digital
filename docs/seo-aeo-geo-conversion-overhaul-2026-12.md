# CedarClick Digital — SEO, AEO, GEO & Conversion Overhaul Report

Date: 19 December 2026
Site: https://cedarclick.netlify.app
Repository: D:\Games\New folder-web\Cedar Click Digital
Baseline period (Search Console): 6–16 December 2026

---

## 0. Validation status — read this first

During this session the command runner (shell classifier) was intermittently
unavailable, so **`npm run build`, `node scripts/audit-data.mjs`,
`node scripts/check-links.mjs`, `node scripts/verify-seo.mjs` and
`node scripts/test-lead-endpoint.mjs` could not be completed after the final
edits.** Every file was reviewed by reading it and data shapes were checked by
hand. Run, in order, before deploying:

```bash
npm run check:data
npm run check:links
npm run build
npx next start -p 3100
node scripts/verify-seo.mjs http://localhost:3100
node scripts/test-lead-endpoint.mjs http://localhost:3100
```

Treat the code changes below as **reviewed-but-unbuilt** until those pass.

---

## 1. Original condition

- Next.js 16 Pages Router, static generation for all marketing routes, 170
  service pages in 12 categories, 12 industries, 12 articles, 8 blog notes,
  6 engagement models, ~350 routes.
- A prior audit (15 Dec 2026, `docs/seo-audit-and-implementation-2026-12.md`)
  had already added unique metadata/sections to 14 priority services and a
  multi-location SEO page, but had not been built or verified.
- GSC baseline supplied: 1,611 impressions, 3 clicks, ~0.19% CTR, 263 queries
  reported, average position / device / query rows not supplied.
- Eight priority landing pages accounted for ~1,092 impressions and 0 clicks:
  voice search (275), migration (215), SEO guide (199), AI Overviews (128),
  multi-location playbook (112), ORM (69), LinkedIn branding (47), Shopify SEO
  (47).
- Consultation/contact/audit forms did not submit to a server: they opened a
  `mailto:` hand-off after local validation.
- Service count was inconsistent: `data/site.js` said "100+" while the
  catalogue and README said 170; copy on the homepage, services hub, footer,
  navbar, 404 and blog note also said "100+".
- FAQPage JSON-LD was emitted on ~10 page types despite Google restricting FAQ
  rich results to eligible government/health sites.
- Blog `Article.image` values were relative paths in JSON-LD; articles lacked an
  `inLanguage`; there was no reviewer field.
- No original downloadable resources existed; no keyword-to-URL map existed;
  no SEO reporting dashboard existed.

## 2. Problems discovered and fixed

| # | Issue | Severity | Cause | Fix |
|---|-------|----------|-------|-----|
| 1 | Forms relied on email-app hand-off | High (conversion) | No server endpoint | Added `pages/api/lead.jsx` + rewrote `components/LeadForm.jsx` to POST and show honest success/failure. |
| 2 | No conversion tracking on form submit or CTA | High (measurement) | Handoff model only fired "prepared" events | Events `consultation_submit`, `website_audit_request`, `primary_cta_click`, `contact_email_click` now fire only after real actions; global listener in `Analytics.jsx`. |
| 3 | Voice / migration / AI Overviews / ORM / LinkedIn / Shopify pages lacked required structure | High (content) | Only summary + deliverables + 2–3 FAQs | Rebuilt each with target customer, scope, deliverables, method, timeline & dependencies, illustrative sample, measurement, limitations, 5–6 FAQs, sources, custom CTA. |
| 4 | FAQPage schema on non-eligible pages | Medium | Legacy markup | Removed FAQPage emission from service, category, industry, contact, consultation, website-audit, global, faq and homepage. `faqNode` kept in `lib/schema.js` for future eligible use. |
| 5 | Service count "100+" vs 170 | Medium (trust) | Hard-coded strings | Replaced with `serviceCount`/170 everywhere; audit script now fails if `data/site.js` drifts. |
| 6 | Blog JSON-LD image was a relative URL; Article missing `inLanguage` and reviewer | Low | Template omission | Absolute URL handling, `inLanguage`, `reviewedBy`, author attribution line with publish/update dates. |
| 7 | `blogSources` did not exist; blog notes had no Further reading | Low (E-E-A-T) | Missing data | Added `blogSources` map in `data/taxonomy.js` wired into blog pages. |
| 8 | Homepage `stats` imported from `site.js` said 100+ | Medium | Stale | Updated to 170 and enforced by audit. |
| 9 | `/dashboard` not gated | Low | New page | `noindex`, not in sitemap, `Disallow: /dashboard` in both robots.txt copies. |
| 10 | Internal-link checker did not know `/resources` routes or `/downloads` assets | Low (tooling) | Script gap | `check-links.mjs` extended. |

## 3. Files modified

Modified (core):
- `data/services/priority.js` — rebuilt 6 priority service enhancements.
- `data/services/index.js` — exposes `deliverables` override, `sources`, `lastReviewed`, `cta`; passes through some new sections.
- `data/services/search-visibility.js` — small FAQ wording tweak to avoid duplication with the AI Overviews enhancement.
- `data/site.js` — `stats` set to 170 with audit note.
- `data/articles.js` — retitled `seo-complete-guide-2026` ("SEO Complete Guide 2026: A Practical Playbook", updated 2026-12-18) and `local-seo-multi-location-playbook` ("Multi-Location Local SEO Playbook"), added answer-first sections and FAQs.
- `data/blog.js` — retitled `100-services-is-a-diagnostic` to "170 services is not a menu. It is a diagnostic."
- `data/taxonomy.js` — added article sources and `blogSources`.
- `pages/services/[slug].jsx` — Resource links, primary sources block, last-reviewed note, no FAQPage, per-service CTA, `data-cta-explicit`.
- `pages/services/category/[slug].jsx`, `pages/industries/[slug].jsx`, `pages/faq.jsx`, `pages/global.jsx` — FAQPage removed.
- `pages/index.jsx`, `pages/contact.jsx`, `pages/consultation.jsx`, `pages/website-audit.jsx`, `pages/services/index.jsx`, `pages/404.jsx`, `pages/about.jsx`, `pages/privacy.jsx`, `pages/editorial-policy.jsx`, `pages/content-corrections.jsx`, `pages/authors/cedar-click.jsx`, `pages/articles/index.jsx`, `pages/articles/[slug].jsx`, `pages/blog/index.jsx`, `pages/blog/[slug].jsx`, `pages/sitemap.jsx`, `pages/sitemap-index.xml.jsx`.
- `components/LeadForm.jsx`, `components/ContactForm.jsx`, `components/Analytics.jsx`, `components/CTASection.jsx`, `components/Navbar.jsx`, `components/Footer.jsx`, `components/PostDetail.jsx`.
- `lib/schema.js` — `publishingPrinciples`, `correctionsPolicy` on Organization.
- `public/robots.txt`, `robots.txt`, `public/llms.txt`, `.env.example`, `package.json`, `README.md`, `SETUP.md`.
- `scripts/check-links.mjs`, `scripts/audit-data.mjs`, `scripts/verify-seo.mjs`.

New:
- `data/resources.js`, `pages/resources/index.jsx`, `pages/resources/[slug].jsx`.
- `public/downloads/` — 6 downloadable files (4 MD, 2 CSV + prompt tracker CSV + reporting template CSV).
- `data/keyword-map.js` — 9 clusters, 6 intent classes, GSC evidence.
- `data/gsc-baseline.js` — supplied GSC snapshot.
- `scripts/gsc-report.mjs` — Search Console API puller (no deps, JWT with node:crypto).
- `pages/dashboard.jsx` — noindex internal reporting dashboard.
- `pages/api/lead.jsx` — server-side form endpoint.
- `scripts/test-lead-endpoint.mjs` — endpoint + page smoke test.

## 4. Pages improved

Rebuilt priority service pages:
1. `/services/voice-search-optimization`
2. `/services/website-migration-seo`
3. `/services/google-ai-overviews-optimization`
4. `/services/online-reputation-management`
5. `/services/linkedin-branding`
6. `/services/shopify-seo`

Expanded guides:
- `/articles/seo-complete-guide-2026` (retitled to match "SEO Complete Guide 2026" query; answer-first sections; 2026 checklist; FAQ sections; sources)
- `/articles/local-seo-multi-location-playbook` (retitled to "Multi-Location Local SEO Playbook"; added answer-first definition and 3 FAQs; updated date)
- `/blog/100-services-is-a-diagnostic` (170 services; updated 2026-12-19)

Trust / editorial:
- `/about` — facts & standards section (entity, contact, links to author/editorial/corrections/case-study standards).
- `/authors/cedar-click` — ProfilePage JSON-LD, review process, latest work with dates.
- `/editorial-policy`, `/content-corrections` — reviewer/correction wording, dates updated.
- `/privacy` — server-side form handling disclosure, transactional email processor, date updated.
- `/contact` — data-handling card.
- `/consultation`, `/website-audit` — now submit to real endpoint.
- `/articles`, `/blog` — links to `/resources`.
- `/sitemap` (HTML) — resources included.
- `/faq`, `/global`, `/industries/[slug]`, `/services/category/[slug]`, `/` — unnecessary FAQPage markup removed.

New pages:
- `/resources` (hub)
- `/resources/seo-migration-checklist`
- `/resources/technical-seo-audit-checklist`
- `/resources/voice-search-query-research-template`
- `/resources/multi-location-seo-framework`
- `/resources/ai-visibility-measurement-methodology`
- `/resources/search-console-reporting-template`
- `/dashboard` (noindex)

## 5. Titles and descriptions updated

| URL | New rendered title | Description |
|-----|-------------------|-------------|
| `/blog` | Digital Marketing Insights: SEO & AI Search \| Cedar Click | Rewritten |
| `/services` | SEO, AEO & GEO Digital Marketing Services \| Cedar Click | Rewritten around 170 services |
| `/services/seo` | SEO Services & Search Strategy \| Cedar Click | Unchanged |
| `/website-audit` | Free Website & SEO Audit Service \| Cedar Click | Unchanged |
| `/articles/seo-complete-guide-2026` | SEO Complete Guide 2026: A Practical Playbook \| Cedar Click | "SEO in 2026 means combining technical health..." |
| `/articles/local-seo-multi-location-playbook` | Multi-Location Local SEO Playbook \| Cedar Click | Rewritten |
| `/blog/100-services-is-a-diagnostic` | 170 services is not a menu. It is a diagnostic. \| Cedar Click | Unchanged |
| `/services/voice-search-optimization` | Voice Search SEO Services & Optimization Agency \| Cedar Click | Trimmed to ≤158 |
| `/services/website-migration-seo` | SEO Website Migration Services & Consultant \| Cedar Click | Trimmed to ≤158 |
| `/services/google-ai-overviews-optimization` | AI Overviews SEO Services & Google AI Optimization \| Cedar Click | Trimmed to ≤158 |
| `/services/online-reputation-management` | Online Reputation Management Services \| Cedar Click | Trimmed to ≤158 |
| `/services/linkedin-branding` | LinkedIn Personal Branding Services \| Cedar Click | Trimmed to ≤158 |
| `/services/shopify-seo` | Shopify SEO Services for Stores & Collections \| Cedar Click | Trimmed to ≤158 |
| `/resources/*` | Six unique SEO titles (≤65 with brand) | Six unique descriptions (≤158) |
| `/dashboard` | Organic Search Dashboard \| Cedar Click (noindex) | Internal |

## 6. Technical fixes implemented

- Removed FAQPage structured data across the site (Google rich-result eligibility restriction).
- Absolute `Article.image` URLs; added `inLanguage`, `reviewedBy`, `datePublished`/`dateModified` consistency.
- Added `ProfilePage` JSON-LD on the author page.
- Organization schema: `publishingPrinciples` + `correctionsPolicy`.
- `robots.txt` (public and root copy): `Disallow: /dashboard`.
- Sitemap: added `/resources`, six `/resources/:slug` pages; `/dashboard` excluded.
- Internal link checker: `/resources/[slug]` expansion and `/downloads/` asset pattern.
- Data audit extended: resources integrity (sections, FAQs, related slugs, download files), keyword-map URL resolution, service-count consistency, unassigned service detection.
- `verify-seo.mjs`: covers 9 new URLs, noindex assertion on `/dashboard`, sitemap inclusion and exclusion checks, robots Disallow check.
- Lead endpoint: JSON body size limit 16kb, server-side field validation, honeypot, minimum fill time (1.2s), per-IP in-memory rate limit (5 / 10 min), explicit 503 when no delivery channel is configured, 502 on delivery failure, minimal logs (no PII).
- Privacy copy updated to match server handling.
- Common typos in service copy resolved (`replatforms` was `replatforms`, etc.) and an internal duplicated FAQ question ("Is this different from SEO?") reworded to avoid overlap with the new enhancement FAQs.

## 7. Content improvements

Each of the six priority service pages now has:
- Search-intent title, unique H1, answer-first summary.
- "Who this service is for" (target customer + fit/not-fit guidance).
- Detailed scope / what is covered / what is not covered.
- Actual deliverables.
- Implementation methodology (numbered steps).
- Timeline and dependencies (phases + access needed).
- An explicit illustrative sample deliverable (labelled as illustrative).
- Measurement framework (honest about proxies and unavailable data).
- Limitations and realistic expectations (no guaranteed rankings/AI citations).
- 5–6 FAQs written to distinct search intent (near-duplicate checked).
- Primary sources (official documentation, FTC, web.dev, etc.).
- Related services, related guides, related resources.
- Custom consultation CTA.

The SEO Complete Guide and Multi-Location Playbook were rewritten for their
exact GSC query intent with answer-first openings and new Q&A sections.

## 8. Internal linking changes

- Service pages → related resources (`RelatedReading`), primary sources, related services, guides, industry chips.
- Resource pages → related services, related guides, related resources.
- Article and blog pages → related resources (computed in `getStaticProps` and passed serialised).
- Homepage → `/resources`.
- Blog and articles index → `/resources`.
- Footer → `Free resources` in Resources column and corrected service count.
- `/services` → fixed self-referential CTA button; "Back to catalogue A–Z".
- No existing URL removed; redirects untouched.

## 9. AEO / GEO improvements

- Answer-first intros and question-led H2/H3 headings on the six priority services, the two key guides and all six resources.
- Concise 40–70 word definitions in `AnswerBox` and section paragraphs.
- Named author/reviewer ("Cedar Click Editorial", editorial team, dates) with `reviewedBy` in Article JSON-LD.
- Consistent entity facts (`site.js` → Organization schema, `llms.txt`, About facts section).
- External primary-source citations on articles, blog notes, services and resources.
- Removed FAQPage schema (ineligible) — visible FAQ content retained.
- No speculative "AI ranking" markup added.
- Updated `public/llms.txt` with priority services, guides, resources, proof policy and FAQ-schema note.

## 10. Conversion improvements

- Server-side `POST /api/lead` with:
  - required-field validation (name, valid email, website for audit, 20+ char message);
  - honeypot + min fill time + per-IP rate limit;
  - email delivery via Resend (`RESEND_API_KEY`, `LEAD_TO_EMAIL`, `LEAD_FROM_EMAIL`), webhook (`LEAD_WEBHOOK_URL`) or local store (`LEAD_STORE_PATH`);
  - honest 503/502 error states with direct email fallback;
  - privacy-compliant minimal logs; reply-to is the enquirer.
- Accessible form: labels, `aria-required`, `aria-invalid`, `aria-describedby`, error alert with `role="alert"`, disabled states while submitting, character counter/hint.
- Success state shows "Message sent" only after server confirmation.
- Tracking events implemented in `lib/analytics.js` usage:
  - `consultation_submit` (consultation and contact forms, with `form_type`)
  - `website_audit_request`
  - `primary_cta_click` (hero/nav/CTA sections via explicit handlers + global listener fallback)
  - `contact_email_click` (global mailto listener with `data-track-location`)
- `Analytics.jsx` loads nothing unless GA/GTM/Plausible env vars are set.
- Test script `scripts/test-lead-endpoint.mjs` covers 405, validation, honeypot, too-fast, valid delivery/503, and 18 page smoke checks.

## 11. Build and test results

**Not executed in this session after final edits** — the command runner was
unavailable for most of the implementation window. Earlier, a single baseline
command (`node --version`) succeeded after a later temporary recovery; no
build/test output was obtained for the final tree.

Expected checks once run:
- `npm run check:data` — verifies 170 services, metadata uniqueness, FAQ near-duplicates, resource files exist, keyword-map URLs resolve, service count consistency.
- `npm run check:links` — verifies all internal route templates including `/resources/[slug]` and `/downloads/*`.
- `npm run build` — Next.js static generation for all routes including new `/resources/*` and `/dashboard`.
- `npm run verify:seo http://localhost:3100` — 39 priority URLs.
- `node scripts/test-lead-endpoint.mjs http://localhost:3100` — form endpoint and page smoke checks.

Known prerequisite before real form delivery: set `RESEND_API_KEY` + `LEAD_TO_EMAIL` (or `LEAD_WEBHOOK_URL`) in Netlify environment. Without it the endpoint honestly returns 503.

## 12. Remaining issues / outside the codebase

1. **No live GSC API connection.** Average position, device split, query-level rows, search appearance and indexed URL count were not in the supplied export. The `/dashboard` shows them as "Unavailable". Connect a service account and run `npm run gsc:report`, or export the missing dimensions manually.
2. **Form delivery needs credentials/secrets** in Netlify (Resend or webhook). Until configured, submissions fail honestly with an email fallback.
3. **Domain and email** remain `cedarclick.netlify.app` and `ItxMDK@proton.me` (business decision, unchanged).
4. **156 of 170 service pages** still use shared scaffolding only (flagged by `audit-data.mjs`); no new thin pages were created. Consolidation/expansion is a content decision.
5. **No real case studies/testimonials** — proof policy preserved; illustrative samples are labelled.
6. **Core Web Vitals** were not measured with field data; run PageSpeed Insights on the priority service template after deploy.
7. **Python/Node verification** must be run by the user (`npm run build`, etc.) because the automated runner was unavailable.
8. **Redirects** to `/dashboard` are not needed; it is noindex and disallowed.

## 13. Before-and-after SEO score (100-point internal rubric)

Scoring rubric (internal, evidence-based):
- Technical SEO & indexability — 20
- On-page metadata & structured data — 15
- Content depth, intent match & E-E-A-T — 25
- Internal linking & architecture — 10
- AEO/GEO readiness — 10
- Conversion & measurement — 10
- Trust, accuracy & policy consistency — 10

| Area | Before | After (estimated pending build) | Why |
|------|--------|----------------------------------|-----|
| Technical SEO & indexability | 12/20 | 16/20 | FAQPage removed, robots/dashboard, sitemap, link checker; CWV not field-tested. |
| On-page metadata & structured data | 9/15 | 12/15 | Six priority services + guides + resources retitled/described; Article fixes; unique checks automated. |
| Content depth, intent & E-E-A-T | 10/25 | 19/25 | Six pages rebuilt to full brief structure; two guides expanded; 126 other services unchanged. |
| Internal linking & architecture | 6/10 | 8/10 | Resource links, sources, related services, fixed services CTA, index links. |
| AEO/GEO readiness | 4/10 | 8/10 | Answer-first blocks, sources, consistent entity facts, llms.txt, no ineligible schema. |
| Conversion & measurement | 2/10 | 7/10 | Real server endpoint, spam controls, four tracked events, smoke test; delivery needs env secrets. |
| Trust, accuracy & policy consistency | 5/10 | 8/10 | 170 count enforced, About facts, author profile, editorial/correction/privacy updated, no invented proof. |
| **Total** | **48/100** | **78/100** | Estimated; verify by running the build and audit scripts. |

No ranking, traffic or AI-citation improvement is claimed or fabricated.
