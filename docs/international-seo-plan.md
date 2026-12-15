# International SEO, AEO and GEO plan

This document is the working playbook for Cedar Click's global visibility. It separates **what is already implemented in the codebase** from **what still has to happen outside it** (Search Console, links, brand, content cadence).

---

## 1. Honest objective

A technically perfect site is necessary but not sufficient for number-one rankings. Rankings in each market also depend on:

- domain age, authority and backlinks,
- brand demand and mentions,
- content depth and freshness,
- local relevance and proof,
- competition in that specific market,
- crawl budget and indexation.

The site can win long-tail commercial queries and AI citations first. Head terms like “digital marketing agency” are dominated by high-authority domains and take months of links, PR and content to contest. Anyone promising instant #1 rankings is selling something they cannot control.

### Critical prerequisites

1. **Move to a real brand domain.** A `*.netlify.app` subdomain is technically indexable but caps brand trust, email credibility and link equity. Point `cedarclick.com` (or the chosen domain) at the site, keep `site.url` in `data/site.js` in sync, 301 the old host and resubmit the sitemap.
2. **Use a domain email.** `hello@<domain>` beats a placeholder address for trust and entity consistency.
3. **Verify the domain property in Search Console** (DNS record), not only the URL-prefix property.
4. **Keep entity facts identical** across the site, Google Business Profile (if eligible), LinkedIn, directories and press mentions — same name, description, services, contact.

---

## 2. What is implemented in the codebase

### International signals

- Self-referencing `hreflang="en"` and `hreflang="x-default"` on every page (`components/Seo.jsx`).
- `lang="en"` on the document.
- `Organization` schema with `areaServed: Worldwide`, `knowsLanguage: English`, `availableLanguage: English`.
- Every `Service` schema declares `areaServed: Worldwide`.
- `/global` page: international architecture, regional context, cross-border process and honest limits.
- Currency-neutral copy: no public prices, no fake local offices or phone numbers.

### Indexation

- `pages/sitemap-index.xml.jsx` lists every static page, service, category, industry, engagement model, role, blog post, article, category and tag.
- The XML sitemap now includes **image entries** (`image:image`) for services, categories, industries, engagement models and editorial content.
- `public/sitemap.xml` is the sitemap index; `public/robots.txt` points to it.
- Every page has a canonical URL; query strings are stripped from canonicals.
- Only the 404 page is `noindex`.
- `public/llms.txt` gives AI crawlers an entity summary and a curated URL map.

### On-page structure

- One `H1` per page and question-led `H2`s.
- Answer-first blocks (`components/AnswerBox.jsx`) on service, category and industry pages, wired to `SpeakableSpecification`.
- FAQs visible and matched by `FAQPage` schema.
- `BreadcrumbList` schema from `PageHero`, plus custom breadcrumbs on posts, work and role pages.
- `Related reading` blocks (`data/related.js`) connect commercial pages to editorial depth.
- Service pages link to the industries that use them; industry pages link to service categories and guides.

### AEO / GEO

- Stable `Organization` and `WebSite` `@id`s on every page (`lib/schema.js`, `_app.jsx`).
- Article schema with author URL, publisher `@id`, dates, section, keywords, citations and speakable selectors.
- `DefinedTermSet` glossary with every definition.
- `HowTo` schema on the process page.
- `ItemList` schema on services, categories, work, industries, blog and articles.
- Social share image, descriptive alt text and image sitemap entries.

---

## 3. Indexation checklist (do once, then monthly)

1. **Google Search Console**
   - Verify the domain property (DNS) as well as the URL-prefix property.
   - Submit `https://<domain>/sitemap.xml`.
   - Check “Page indexing” for excluded pages; fix anything other than intentional redirects/404s.
   - URL-inspect the home page, `/services`, `/global`, three service pages, three guides and one industry page.
2. **Bing Webmaster Tools** — add the site, submit the sitemap, enable IndexNow if available.
3. **Robots** — confirm `https://<domain>/robots.txt` returns 200 and lists the sitemap.
4. **Canonicals** — confirm every page’s canonical is self-referencing and absolute.
5. **Hreflang** — confirm `en` and `x-default` are present and point to the same canonical.
6. **Redirects** — legacy URLs return permanent redirects, not soft 404s.
7. **Core Web Vitals** — check LCP, INP and CLS in Search Console after launch; image sizes and font loading are already configured.
8. **Structured data** — run key templates through the Rich Results Test.
9. **Sitemap freshness** — articles and notes use their real `updated` dates; static pages use the build date.
10. **Orphans** — run `npm run check:links` and confirm every route is reachable from navigation, footer or an internal link.

---

## 4. International architecture decisions

| Decision | Recommendation |
| --- | --- |
| Global English site | Keep one well-structured site for English-speaking markets. |
| Language variants | Add `/es`, `/de`, `/ar`, etc. only when there is native review and a real market case. Never publish machine-only translations. |
| Country variants | Prefer language variants over country duplicates unless operations, pricing or legal requirements demand a country site. |
| URL structure | Subdirectories (`/en-gb/`, `/es/`) for most cases; separate domains only for strong operational/brand reasons. |
| Hreflang | Self-referencing, reciprocal, with `x-default`; never rely on hreflang alone to fix duplicate content. |
| Local proof | Real local reviews, delivery information, staff and case evidence — never invented addresses or city-page clones. |
| Currency | Keep scoping currency-neutral; quote in the client’s currency at proposal stage. |
| Measurement | Separate GA4/Search Console views or segments by country and language. |

---

## 5. Keyword and intent map

Use this as the starting brief for content and internal links. Validate volumes and difficulty in Ahrefs/Semrush for the target markets.

### Commercial / money pages

| Cluster | Primary page | Supporting pages |
| --- | --- | --- |
| digital marketing agency | `/` | `/about`, `/global`, `/why-cedar-click` |
| international digital marketing agency | `/global` | `/services/international-seo`, `/about` |
| global SEO agency / worldwide SEO | `/services/international-seo` | `/global`, `/services/seo` |
| answer engine optimization agency | `/services/answer-engine-optimization` | `/articles/answer-engine-optimization-guide` |
| generative engine optimization agency | `/services/generative-engine-optimization` | `/articles/generative-engine-optimization-guide` |
| local SEO agency | `/services/local-seo` | `/articles/local-seo-multi-location-playbook` |
| multi-location / multi-city SEO | `/services/multi-location-seo` | `/services/local-seo`, `/articles/local-seo-multi-location-playbook` |
| ecommerce marketing agency | `/industries/ecommerce` | `/services/ecommerce-marketing`, `/work/ecommerce-paid-and-lifecycle` |
| SaaS marketing agency | `/industries/saas` | `/services/saas-marketing` |
| healthcare marketing agency | `/industries/healthcare` | `/services/healthcare-marketing` |
| real estate marketing agency | `/industries/real-estate` | `/services/real-estate-marketing` |
| B2B content marketing agency | `/services/content-strategy` | `/articles/content-strategy-in-ai-search-era` |
| PPC / paid media agency | `/services/paid-media` (category) | `/services/google-ads`, `/services/meta-ads` |

### Informational / AEO assets

- What is answer engine optimization?
- What is generative engine optimization?
- How to rank in AI overviews / ChatGPT / Gemini / Perplexity.
- International SEO checklist and hreflang guide.
- Local SEO for multi-location businesses.
- Technical SEO checklist for JavaScript sites.
- Conversion rate optimization 90-day plan.
- Email lifecycle revenue guide.
- Analytics measurement stack.

Most of these already exist under `/articles`. The next step is to **refresh dates, add original examples and earn links** — not to publish more thin pages.

### AI-answer prompts to monitor

Build a fixed quarterly panel and record brand presence, accuracy, links and position:

- “best international digital marketing agency”
- “what is answer engine optimization”
- “how do I rank in ChatGPT answers”
- “multi-location local SEO agency”
- “ecommerce marketing agency for Shopify”
- “B2B SaaS SEO agency”
- “generative engine optimization services”
- “digital marketing agency for healthcare”

Record results across Google AI Overviews, ChatGPT, Gemini, Perplexity and Copilot. Treat them as directional, not deterministic.

---

## 6. Competitor benchmark

Live competitor data could not be fetched in this environment. Use the matrix below with 5–8 competitors (global networks, SEO/AEO specialists, regional boutiques and freelancers), then prioritise gaps.

| Dimension | Weight | Cedar Click (current) | Competitor A | Competitor B | Competitor C |
| --- | --- | --- | --- | --- | --- |
| Positioning clarity (who, what, for whom) | 10 | Strong: senior-led, honest proof | | | |
| Service breadth and depth | 10 | 170 services, 12 categories | | | |
| Content depth and topical authority | 15 | 12 long guides, 8 notes, glossary | | | |
| Technical SEO and schema | 10 | Canonicals, hreflang, JSON-LD, image sitemap | | | |
| International / multilingual capability | 10 | Global English; localization scoped | | | |
| Proof and E-E-A-T | 10 | No invented proof; editorial policy, dates, authors | | | |
| Pricing transparency approach | 5 | Scoped per engagement, explained | | | |
| Conversion journey | 5 | Consultation, audit, contact, lead forms | | | |
| Page speed / Core Web Vitals | 5 | Optimised images, fonts, static pages | | | |
| AI visibility (answer panel) | 10 | Entity graph + llms.txt + answer blocks | | | |
| Backlinks / domain authority | 10 | Authority still being built | | | |

**How to score:** 1 = absent, 3 = adequate, 5 = best-in-class. Multiply by weight. Review quarterly.

**Where to get the data:**

- Structure, titles, schema: view source and Rich Results Test.
- Content gaps: crawl competitor sitemaps and compare topic coverage.
- Backlinks/authority: Ahrefs or Semrush.
- Speed: PageSpeed Insights and CrUX.
- AI visibility: the fixed prompt panel above.
- Positioning: homepage, service pages, pricing page and about page.

**Likely gaps to close first (based on this site's current state):**

1. **Backlinks and brand mentions** — the content and technical base are stronger than the domain authority.
2. **Original evidence** — publish one proprietary data study or benchmark per quarter; it earns citations and AI mentions.
3. **Comparison and alternatives content** — honest, updated pages for “X vs Y” and “best agency for Z” queries.
4. **Localized market pages** — only where a real market case exists; never doorway pages.
5. **Review and proof assets** — verified references, approved case studies and third-party mentions.

---

## 7. 90-day execution plan

### Weeks 1–2 — Technical and indexation

- Verify Google Search Console and Bing Webmaster Tools; submit the sitemap.
- Fix any excluded pages that should be indexed.
- Validate canonicals, hreflang, schema and redirects on the live domain.
- Confirm Core Web Vitals and mobile usability.

### Weeks 3–6 — International structure

- Publish and internally link `/global`.
- Decide the language/region roadmap with the client.
- Implement hreflang and localized URL structure only for approved languages.
- Add market segments to reporting.

### Weeks 7–10 — Content moat

- Refresh the 6 highest-intent guides with current dates and original examples.
- Publish 4 honest comparison or decision pages targeting commercial queries.
- Add internal links from service pages to the strongest guide in each cluster.
- Strengthen industry pages with real sector examples where approved.

### Weeks 11–13 — Authority and AI visibility

- Run a digital PR sprint: original data, expert commentary, relevant directories.
- Fix entity inconsistencies across profiles and directories.
- Record the first AI-answer panel and baseline scores.
- Review Search Console queries by country; expand only where evidence holds.

### Monthly thereafter

- Refresh one guide and one service cluster.
- Review index coverage, Core Web Vitals and AI citations.
- Add one original asset (data, template or teardown).
- Re-score the competitor matrix.

---

## 8. What not to do

- No doorway or city-clone pages.
- No machine-translated content without native review.
- No purchased links or PBNs.
- No fake addresses, phone numbers, reviews or local case studies.
- No keyword stuffing or hidden text.
- No promises of guaranteed rankings or AI citations.
