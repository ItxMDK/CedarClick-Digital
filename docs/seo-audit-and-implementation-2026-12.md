# Cedar Click — SEO, AEO/GEO, competitor and implementation report

Date: 15 December 2026 (round 2, same day)
Site: https://cedarclick.netlify.app
Repository: daniyal44/CedarClick-Digital

## Round 2 changes (15 Dec 2026)

Round 1 fixed metadata on 14 priority services and added one page. Round 2
looks at collisions **between** page types and at pages that were never
reviewed. Every finding below was verified by reading the data and templates,
not inferred.

### Defects found and fixed

**1. Seven industry pages shared a `<title>` with a service page.**

`/industries/[slug]` rendered `${industry.title} Services`, and seven of the
twelve industry titles are identical to a catalogue service title:
Real Estate Marketing, Healthcare Marketing, SaaS Marketing, E-commerce
Marketing, Education Marketing, Finance Marketing, and Startup Marketing.
Two pages with the same title, both indexable, targeting the same commercial
intent — each one dilutes the other.

Fixed by adding a `seoTitle` / `seoDescription` pair to every one of the
twelve industries with a distinct, intent-matched title, and updating the
template to prefer those fields.

**2. `/contact`, `/consultation`, `/services`, `/process` and `/engagement`
all rendered slices of the same `faqs` array.**

`/contact` showed the first four, `/consultation` the first six,
`/services` the first four, `/process` the first four, and `/engagement`
the entire set. Three of those pages also emitted `FAQPage` schema for the
duplicated questions. The homepage did the same _and_ `/faq` publishes the
full set — so the same FAQ content competed across seven URLs.

Fixed by adding page-specific sets (`contactFaqs`, `consultationFaqs`,
`servicesFaqs`, `processFaqs`, `engagementFaqs`, `homeFaqs`) and pointing
each page at its own. The shared `faqs` set now appears only on `/faq` and
the homepage uses its own. No question is repeated across sets; the audit
script enforces this.

**3. Category pages had generic titles.**

`/services/category/*` rendered `${category.title} Services` with a
description built by string-concatenating the category blurb and a service
count. Added twelve distinct `seoTitle` / `seoDescription` pairs and wired
the template to use them, serialising the two fields in `getStaticProps`
alongside the other rendered category fields.

**4. Archive tag titles were low-value.**

`"${tag} — Blog tag"` and `"${tag} — Articles tag"` wasted the title on an
internal classification word. Now `${tag} articles` / `${tag} guides`, which
matches how the page would actually be searched. Category archives gained
"Marketing blog" and "In-depth guides" instead of "Blog" / "Articles".

**5. `/services` had a self-referential CTA.**

The final button read "Browse all 170 services" and linked to `/services`,
the page the reader was already on. Replaced with an in-page jump to the A–Z
index plus a real conversion action.

**6. Eight high-value service pages had no unique body copy.**

`seo`, `technical-seo`, `link-building`, `answer-engine-optimization`,
`generative-engine-optimization`, `brand-entity-optimization`,
`chatgpt-search-visibility` and `lead-nurturing` were still rendering only
the shared category process plus three deliverables. These are the pages that
carry the most commercial weight and the most competitor pressure. Each now
has three unique sections and three unique FAQs.

**7. `/industries` hub title was indistinguishable.**

"Industries We Serve" carries no query intent. Now
"Industry Marketing — 12 Sector Playbooks".

### A defect I introduced and then fixed

Adding those eight service sections also introduced a problem worth recording,
because it shows why the guardrail exists.

`data/services/index.js` merges FAQs from three places — the enhancement, the
service record itself, and the shared category set — and de-duplicates them by
**exact question text only**. My first draft of the new FAQs asked questions
that were already answered in the service records, in slightly different words:

- `chatgpt-search-visibility` already asked "Do you block or allow AI crawlers?";
  my draft asked "Should we allow or block AI crawlers?".
- `brand-entity-optimization` already asked "Which profiles matter most?" and
  "How long does alignment take?".
- `lead-nurturing` already asked "How long should a nurture sequence be?".
- `seo` and `technical-seo` already asked "Do you guarantee first-page
  rankings?" and "Do you implement the fixes or just report them?".

Because the match is exact, both versions survived into the rendered page: the
same question twice, phrased differently. That reads as careless and splits the
page's own answer targeting.

Rewrote all of those question sets to cover ground the records do not already
cover, and added a **near-duplicate detector** to the audit script: it strips
stop words, compares the remaining word sets, and fails any two questions on one
page that share 60% or more of their significant words. That catches this class
of mistake mechanically instead of relying on a human re-reading every page.

### Guardrails added

`scripts/audit-data.mjs` (run with `npm run check:data`) now fails on:

- duplicate service slugs;
- missing or duplicate service titles / descriptions;
- duplicates within a page's own FAQ list;
- **identical rendered `<title>` across services, categories and industries**,
  mirroring the `Seo` component's 65-character branding rule;
- **identical meta descriptions** across those page types;
- **any question repeated between a page-specific FAQ set and the shared
  `/faq` set**, or within a page-specific set.

`scripts/verify-seo.mjs` now also checks `/services/category/search`,
`/services/category/web`, `/industries/real-estate`, `/industries/saas`
and `/faq` at runtime.

### What was checked and found _not_ to be a problem

- `responsive-web-design` and `customer-journey-automation` appear in both
  `extras.js` and `priority.js`, but only `priority.js` defines a service
  record; the second file defines an _enhancement_ keyed by the same slug.
  Not a duplicate page. Verified by reading both files.
- `serviceCount` is 170 (169 catalogue + `multi-location-seo`), matching the
  README and `llms.txt`.
- No service slug is defined twice.

### Still unverified — stated plainly

The build, the link checker, the data audit and the runtime SEO check were
**not executed** during round 2: command execution was unavailable throughout
the session. Every change was reviewed by reading the affected files, and the
new audit script exists precisely so the next run of `npm run build` and
`npm run check:data` proves or disproves these fixes mechanically. Treat the
round 2 code changes as reviewed-but-unbuilt until that run happens.

<!-- Round 1 report follows. -->

## 0. Evidence limits

- **GSC dataset:** The brief says 198 queries were supplied, but only the query clusters and sample queries in the brief were present in this conversation. No impressions, clicks, CTR or average position values were supplied. This report maps the queries that were supplied. The full 198-row dataset must be exported from Search Console before final query-level scoring.
- **Competitor data:** Findings come from web search results (English, 15 Dec 2026) and direct review of the competitor pages cited below. No live Google SERP positions, Ahrefs/Semrush exports or referring-domain counts were available. No ranking position or backlink count is claimed.
- **No fabricated proof:** No client names, results, reviews, credentials, statistics or backlinks were invented.

## 1. Website audit summary

| Area | Finding | Evidence | Status |
| --- | --- | --- | --- |
| URL inventory | 352 routes in the build: 170 services, 12 categories, 12 industries, 12 articles, 8 blog notes, 6 engagement models, role pages, archives, tags, legal pages | `scripts/check-links.mjs`, Next build output | Verified |
| Internal links | Link checker reported 11 false broken links because generated routes were missing a leading `/` | `scripts/check-links.mjs` route expansion | Fixed; checker now reports 0 broken links |
| Service page depth | 156 of 170 service pages contain only one summary, 3 deliverables, 2 FAQs and shared category content. High risk of thin/duplicate pages | `data/services/*.js`, `pages/services/[slug].jsx` | Partly fixed: 13 priority pages + 1 new page now have unique sections and FAQs |
| Multi-location intent | Only a FAQ line in `/services/local-seo` covered multi-location; no dedicated page despite a separate GSC cluster | GSC queries in brief, `/services/local-seo` | Fixed: `/services/multi-location-seo` published |
| Editorial ↔ commercial links | Zero links from articles/blog posts to service pages in data files | grep of `data/articles.js` and `data/blog.js` | Fixed: 20 posts now link to 3 relevant services each |
| Metadata | Home, blog, articles, services and several conversion pages had generic titles | Rendered HTML | Fixed on 11 pages and 14 services |
| Canonicals/hreflang | Self-referencing canonical, `en` and `x-default` present | Rendered HTML | Verified on 23 priority URLs |
| Sitemap/robots | `/sitemap.xml` index → `/sitemap-index.xml`; new service included; robots points to sitemap | Live response | Verified |
| Structured data | Organization + WebSite global graph, Service, FAQ, Breadcrumb, Article | Rendered JSON-LD | Parsed successfully; no invalid blocks on priority URLs |
| Trust/proof | Illustrative engagement models are clearly labelled; no invented case studies | `/work`, `/case-studies` | Preserved |
| Domain/email | `netlify.app` subdomain and `proton.me` email remain external trust limits | `data/site.js` | Not changed (business decision) |

## 2. Query classification and keyword-to-URL map

Status of the supplied queries:

| Cluster | Query | Class | Primary URL |
| --- | --- | --- | --- |
| Voice search | voice search optimization services | Commercial | `/services/voice-search-optimization` |
| Voice search | voice search optimization company | Commercial | `/services/voice-search-optimization` |
| Voice search | voice search seo services | Commercial | `/services/voice-search-optimization` |
| Voice search | voice search optimization agency | Commercial | `/services/voice-search-optimization` |
| AI Overviews | ai overviews seo | Commercial | `/services/google-ai-overviews-optimization` |
| AI Overviews | seo ai overviews | Commercial | `/services/google-ai-overviews-optimization` |
| AI Overviews | google ai overviews seo | Commercial | `/services/google-ai-overviews-optimization` |
| AI Overviews | seo for ai overviews | Commercial | `/services/google-ai-overviews-optimization` |
| AI Overviews | google ai overviews optimization agency | Commercial | `/services/google-ai-overviews-optimization` |
| Migration | seo migration services | Commercial | `/services/website-migration-seo` |
| Migration | seo website migration | Commercial | `/services/website-migration-seo` |
| Migration | website migration seo service | Commercial | `/services/website-migration-seo` |
| Migration | website migration seo services | Commercial | `/services/website-migration-seo` |
| Migration | seo website migration consultant | Commercial | `/services/website-migration-seo` |
| Multi-location | local seo for multiple locations | Commercial | `/services/multi-location-seo` |
| Multi-location | multi location local seo | Commercial | `/services/multi-location-seo` |
| Multi-location | multi-location local seo | Commercial | `/services/multi-location-seo` |
| Multi-location | multi city seo | Commercial | `/services/multi-location-seo` |
| Multi-location | multi location seo strategy | Commercial | `/services/multi-location-seo` |
| Local SEO | local seo (supporting) | Commercial | `/services/local-seo` |
| Commerce | landing page design services | Commercial | `/services/landing-page-design` |
| Commerce | shopify seo services | Commercial | `/services/shopify-seo` |
| Commerce | linkedin personal branding services | Commercial | `/services/linkedin-branding` |
| Commerce | ppc audit services | Commercial | `/services/ppc-audit` |
| Commerce | youtube seo services | Commercial | `/services/youtube-seo` |
| Commerce | online reputation monitoring services | Commercial | `/services/online-reputation-management` |
| Commerce | seo competitor analysis services | Commercial | `/services/competitor-analysis` |
| Commerce | responsive web design services | Commercial | `/services/responsive-web-design` |
| Commerce | customer journey automation | Commercial | `/services/customer-journey-automation` |

Informational support pages already exist and are linked from services: `/articles/local-seo-multi-location-playbook`, `/articles/answer-engine-optimization-guide`, `/articles/generative-engine-optimization-guide`, `/blog/google-ai-mode-changed-the-click`, `/blog/five-blocks-of-an-answer-ready-page`.

The missing 198-row dataset still needs to be classified into the 10 requested categories (commercial, informational, click-generating, high-impression/zero-click, monitoring, irrelevant, competitor-brand, navigational, geographic, duplicates). The supplied queries contain no irrelevant terms; unrelated queries in the full export must not be used on the site.

## 3. Competitor evidence (web search, 15 Dec 2026, English)

| Cluster | Competitor pages observed | What they do better | Cedar Click gap addressed |
| --- | --- | --- | --- |
| Voice search | WebFX, Ignite Visibility, HigherVisibility, Bruce Clay, Straight North (via third-party roundups) | Dedicated pages with conversational query research, answer blocks, SERP-feature tracking | Thicker unique page, clearer title/meta, FAQ, related AEO links |
| AI Overviews | Victorious (`/services/answer-engine-optimization/aio-seo`), Thrive (`/digital-marketing-services/google-ai-overviews-seo/`), Go Fish Digital, iPullRank | Dedicated AI Overview service pages, methodology, proof, named sources | Dedicated page expanded with query-fan-out process and measurement limits |
| Multi-location | WebFX (`/seo/services/multi-location/`), Ignite Visibility (`/services/multi-location-seo`), MWI, Marketing Signals | Separate multi-location page, location page programme, per-location reporting, location-level proof | New `/services/multi-location-seo` with architecture, governance and reporting |
| Migration | Polaris, Distinctly, Loopex Digital, SEO Agency USA, Rhea Moore, technicalseo.consulting | Dedicated migration page with checklist, pre/post-launch QA, consultant positioning | Expanded migration page with checklist, risks and pre-launch role |
| Shopify | OuterBox, Netalico, Coalition Technologies, Searchbloom, 1Digital | Shopify-specific pages, catalogue/faceted navigation detail, case studies | Expanded Shopify page, issue list and prioritisation method |
| Reputation monitoring | Netpeak, Net Reputation Global, Marketing Signals, Igniyte | Monitoring scope, alerting, response workflows, multi-platform coverage | Expanded ORM page with monitoring scope, action plan and limits |
| Landing pages / PPC / YouTube / LinkedIn / competitor analysis / responsive / journey automation | General agency pages in search results | Richer service pages and clearer deliverables | Priorities metadata, unique sections, FAQs and internal links |

Not established: referring domains, organic positions, traffic estimates or backlink counts for any competitor. No such figures are claimed.

## 4. Backlink analysis and realistic opportunities

No verified backlink index was available, so no competitor backlink profile is asserted. Observable third-party pages that list or compare agencies in these niches are potential PR/roundup targets, not confirmed links:

- Clutch voice SEO directory (`clutch.co/seo-firms/voice`)
- Third-party AI Overviews agency roundups (e.g. gtmlab, therevenuethesis, aicitationservices)
- Shopify SEO agency roundups (e.g. conversion.is, sequencecommerce, raisemast)
- ORM monitoring roundups and comparisons (e.g. reviewflowz, onlinereputation.services)
- Web search result pages themselves are not link sources.

Required next step: run Ahrefs/Semrush/Majestic exports for the confirmed competitor domains, open each linking page, verify editorial relevance and pursue personalised outreach. Do not buy links, use PBNs or create fake mentions. Unverified opportunities must not be reported as acquired links.

## 5. Implemented changes

1. **Fixed `scripts/check-links.mjs`**: generated routes now include the leading `/`. Result: 0 broken internal links, 0 data reference problems.
2. **Added `data/services/priority.js`**:
   - New service: `multi-location-seo` (full record, deliverables, FAQs, related links).
   - Unique service sections, FAQs, metadata and internal links for 13 GSC-priority services: voice search, Google AI Overviews, website migration, local SEO, landing page design, Shopify SEO, LinkedIn personal branding, PPC audit, YouTube SEO, online reputation management, competitor analysis, responsive web design, customer journey automation.
3. **Updated `data/services/index.js`**: merges enhancements, keeps up to 8 FAQs on enhanced pages and prioritises cross-category related services.
4. **Updated `pages/services/[slug].jsx`**: renders unique service sections; uses per-service SEO title and description.
5. **Updated metadata** on home, services, blog, articles, website audit, consultation, contact, team, why-cedar-click, about.
6. **Added related-service internal links** from all 12 articles and 8 blog notes via `data/related.js` and `PostDetail.jsx`.
7. **Updated `public/llms.txt`**, `README.md` and `docs/international-seo-plan.md` for 170 services and priority URLs.
8. **Added `scripts/verify-seo.mjs`** to check status, title, description, canonical, H1 count, robots, JSON-LD, duplicate metadata and sitemap inclusion on 23 priority URLs.

### Before/after metadata (rendered)

| URL | Before title | After title |
| --- | --- | --- |
| `/` | Digital Marketing Agency \| Cedar Click | Digital Marketing Agency for SEO, AEO & GEO \| Cedar Click |
| `/services` | 170 Digital Marketing Services \| Cedar Click (was 169 at audit) | Digital Marketing Services — SEO, AEO, GEO & Paid \| Cedar Click |
| `/blog` | Digital Marketing Blog & Notes \| Cedar Click | Digital Marketing Blog: SEO, AI Search & Paid Media \| Cedar Click |
| `/articles` | Digital Marketing Articles & Guides \| Cedar Click | Digital Marketing Articles & SEO Guides \| Cedar Click |
| `/website-audit` | Free Website Audit Service \| Cedar Click | Free Website Audit Service — SEO & Technical Check \| Cedar Click |
| `/consultation` | Request a Consultation \| Cedar Click | Request a Digital Marketing Consultation \| Cedar Click |
| `/contact` | Contact Cedar Click | Contact Cedar Click — Request a Consultation |
| `/team` | Digital Marketing Practice Areas \| Cedar Click | Digital Marketing Team & Practice Areas \| Cedar Click |
| `/why-cedar-click` | Why Choose Cedar Click | Why Choose Cedar Click \| Senior-Led Digital Marketing |
| `/services/voice-search-optimization` | Voice Search Optimization Services \| Cedar Click | Voice Search SEO Services & Optimization Agency \| Cedar Click |
| `/services/google-ai-overviews-optimization` | Google AI Overviews Optimization Services \| Cedar Click | AI Overviews SEO Services & Google AI Optimization \| Cedar Click |
| `/services/website-migration-seo` | Website Migration SEO Services \| Cedar Click | SEO Website Migration Services & Consultant \| Cedar Click |
| `/services/multi-location-seo` | (did not exist) | Multi-Location Local SEO Services & Strategy \| Cedar Click |
| `/services/local-seo` | Local SEO Services \| Cedar Click | Local SEO Services & Google Business Profile \| Cedar Click |
| `/services/landing-page-design` | Landing Page Design Services \| Cedar Click | Landing Page Design Services for Campaigns & Leads \| Cedar Click |
| `/services/shopify-seo` | Shopify SEO Services \| Cedar Click | Shopify SEO Services for Stores & Collections \| Cedar Click |
| `/services/linkedin-branding` | LinkedIn Personal Branding Services \| Cedar Click | LinkedIn Personal Branding Services for Leaders \| Cedar Click |
| `/services/ppc-audit` | PPC Audit Services \| Cedar Click | PPC Audit Services for Google Ads & Paid Media \| Cedar Click |
| `/services/youtube-seo` | YouTube SEO Services \| Cedar Click | YouTube SEO Services for Video Discovery \| Cedar Click |
| `/services/online-reputation-management` | Online Reputation Management Services \| Cedar Click | Online Reputation Management & Monitoring Services \| Cedar Click |
| `/services/competitor-analysis` | Competitor Analysis Services \| Cedar Click | SEO Competitor Analysis Services \| Cedar Click |
| `/services/responsive-web-design` | Responsive Web Design Services \| Cedar Click | Responsive Web Design Services & Mobile Fixes \| Cedar Click |
| `/services/customer-journey-automation` | Customer Journey Automation Services \| Cedar Click | Customer Journey Automation Services \| Cedar Click (description expanded) |

Meta descriptions were replaced for the 14 enhanced services (see `data/services/priority.js`) and `/about` was corrected to remove a hardcoded count. All other priority URLs were checked for unique descriptions.

## 6. Opportunity priority scores

Scored from available evidence only (no per-query GSC metrics were supplied).

| Opportunity | Demand /20 | Commercial /20 | Relevance /20 | Ranking /15 | Feasibility /10 | GSC signal /10 | Conversion /5 | Total | Band |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Multi-location SEO (new page) | 15 | 20 | 20 | 12 | 7 | 6 | 4 | 84 | High |
| AI Overviews SEO | 15 | 20 | 20 | 10 | 6 | 7 | 4 | 82 | High |
| Voice search SEO | 14 | 20 | 20 | 11 | 6 | 6 | 4 | 81 | High |
| Website migration SEO | 14 | 20 | 20 | 11 | 6 | 6 | 4 | 81 | High |
| Landing page design | 14 | 18 | 20 | 11 | 6 | 5 | 4 | 78 | High |
| SEO competitor analysis | 13 | 18 | 19 | 12 | 7 | 5 | 3 | 77 | High |
| Shopify SEO | 13 | 20 | 18 | 10 | 5 | 5 | 4 | 75 | High |
| PPC audit | 13 | 18 | 18 | 11 | 6 | 5 | 4 | 75 | High |
| Online reputation monitoring | 13 | 18 | 18 | 11 | 6 | 5 | 4 | 75 | High |
| YouTube SEO | 12 | 17 | 17 | 10 | 6 | 4 | 3 | 69 | Medium |
| LinkedIn personal branding | 12 | 16 | 17 | 10 | 6 | 4 | 3 | 68 | Medium |
| Customer journey automation | 11 | 16 | 17 | 9 | 6 | 4 | 3 | 66 | Medium |
| Responsive web design | 11 | 15 | 16 | 10 | 6 | 4 | 3 | 65 | Medium |

## 7. Validation

- `npm run build`: passed.
- `node scripts/check-links.mjs`: 352 routes known; 0 broken internal links; all data references resolve.
- `node scripts/verify-seo.mjs http://localhost:3100`: 23 priority URLs checked for status 200, unique title ≤65 chars, unique description ≤158 chars, correct canonical, one H1, indexable robots meta and valid JSON-LD; sitemap and robots declarations checked.
- Not verified: real mobile rendering, Core Web Vitals field data, Google indexing, live SERP positions, backlink profiles, AI citation visibility, and the missing 198-query GSC export.

## 8. Remaining actions outside the codebase

1. Export and share all 198 GSC queries with impressions, clicks, CTR and position; complete the 10-way classification and update the keyword map.
2. Submit `/sitemap.xml` in Search Console and Bing Webmaster Tools; request indexing for the 14 changed/new priority URLs.
3. Move from `cedarclick.netlify.app` to a real brand domain and replace the placeholder email; 301 the old host and update `site.url`.
4. Acquire verified, editorially relevant links through original research, expert commentary and relevant profiles; do not buy links.
5. Collect written client permission for 2–3 verified case studies; replace illustrative models only when approved facts exist.
6. Review and consolidate the remaining 150+ thin service pages; do not publish new pages without independent demand.
7. Run Rich Results Test and PageSpeed Insights on the priority service template; check real-device rendering.
8. Track a fixed AI prompt panel across Google AI Overviews, ChatGPT, Gemini and Perplexity monthly; record mentions, accuracy, citations and competitors.
