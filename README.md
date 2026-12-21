# Cedar Click Digital

**A privately held, full-service digital marketing company.** Cedar Click provides every major marketing discipline — search, AI visibility, paid media, content, social, lifecycle, web, analytics and automation — for businesses worldwide.

This repository is the production website: a Next.js (Pages Router) application with React, Tailwind CSS and `next/image` photography.

| | |
| --- | --- |
| **Organisation** | Cedar Click Digital (private company) |
| **Website** | https://cedarclick.netlify.app |
| **Repository** | https://github.com/daniyal44/CedarClick-Digital |
| **Services** | 170 across 12 categories, each with a detail page |
| **Editorial** | Separate blog and articles sections, 12 industry guides, 128+ glossary terms |
| **Code licence** | Apache License 2.0 — see [§16 Licence and ownership](#16-licence-and-ownership) |

### What the site covers

- **170 services** across 12 categories, each with its own detail page.
- Separate **Blog** (`/blog`) and **Articles** (`/articles`) sections with category and tag archives.
- **12 industry guides**, **6 engagement models**, **128+ glossary terms**, editorial and legal policies.
- Real editorial photography, a consistent Lucide icon system, structured data, and an honest proof policy: **no invented clients, testimonials, results or author credentials.**

> **Licensing note.** The *code* is Apache 2.0 (open source). The *brand, written
> content and creative assets* are not. Read [§16](#16-licence-and-ownership)
> before assuming this repository is confidential — and if the intent is a
> proprietary repository, Apache 2.0 is the wrong licence.

---

## Contents

1. [Stack](#1-stack)
2. [Getting started](#2-getting-started)
3. [Scripts](#3-scripts)
4. [Site architecture](#4-site-architecture)
5. [Content model](#5-content-model)
6. [Photography and iconography](#6-photography-and-iconography)
7. [SEO, AEO, GEO and Search Console](#7-seo-aeo-geo-and-search-console)
8. [Forms, analytics and privacy](#8-forms-analytics-and-privacy)
9. [Quality checks](#9-quality-checks)
10. [Deployment](#10-deployment)
11. [Domain and launch checklist](#11-domain-and-launch-checklist)
12. [GitHub automation](#12-github-automation)
13. [Project structure](#13-project-structure)
14. [Testing status](#14-testing-status)
15. [Legacy files](#15-legacy-files)
16. [Licence and ownership](#16-licence-and-ownership)
17. [Repository, account and history](#17-repository-account-and-history)
18. [How this repository works, start to end](#18-how-this-repository-works-start-to-end)

---

## 1. Stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 — Pages Router (`pageExtensions: ['jsx']`) |
| UI | React 19, Tailwind CSS 3 with a custom palette in `tailwind.config.js` |
| Type | Manrope (body), Sora (display), JetBrains Mono (labels) via Google Fonts |
| Icons | `lucide-react`, routed through `components/ServiceIcon.jsx` |
| Photography | `next/image` with Unsplash CDN images registered in `data/images.js` |
| Analytics | Optional GA4 / GTM / Plausible (`components/Analytics.jsx`) |
| Hosting | Netlify (Next.js runtime) — Vercel and Node hosting also supported |

The design language is warm cream, deep cedar green and amber, with editorial spacing, visible focus states and reduced-motion-safe reveal animations.

---

## 2. Getting started

Requires **Node.js 20.9 or newer**.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

On Windows you can also double-click `start.bat`. On Git Bash, Linux or macOS run `bash start.sh`.

---

## 3. Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint across the project |
| `npm run check:links` | Audit internal routes, data references and icon keys |
| `npm run check:links:external` | The same audit plus HTTP checks for external links and photo URLs |

The link audit is dependency-free (`scripts/check-links.mjs`) and exits non-zero when something is broken, so it can run in CI.

---

## 4. Site architecture

**Core**

- `/` — Home
- `/about` — About
- `/global` — International coverage and cross-border search programmes
- `/why-cedar-click` — Why Cedar Click
- `/team` — Practice areas
- `/process` — Process
- `/engagement` — Scoping and engagement models
- `/work` — Engagement models (illustrative, not client results)
- `/work/[slug]` — Engagement-model detail
- `/case-studies` — Case-study publication policy
- `/testimonials` — Client experience standards
- `/faq` — FAQ
- `/contact` — Contact
- `/consultation` — Request a consultation
- `/website-audit` — Free website audit request

**Services**

- `/services` — Full catalogue with search, category filters and A–Z index
- `/services/[slug]` — 170 service detail pages
- `/services/category/[slug]` — 12 category pages

**Industries**

- `/industries` — Industry hub
- `/industries/[slug]` — 12 sector guides

**Editorial**

- `/blog`, `/blog/[slug]`, `/blog/category/[slug]`, `/blog/tag/[slug]`
- `/articles`, `/articles/[slug]`, `/articles/category/[slug]`, `/articles/tag/[slug]`
- `/authors/cedar-click` — Editorial team and standards
- `/glossary` — A–Z glossary

**Careers**

- `/careers` — How the agency hires and the role-profile index
- `/careers/[slug]` — Role profiles (not advertised vacancies)

**Policies and utilities**

- `/privacy`, `/terms`, `/cookie-policy`, `/disclaimer`, `/accessibility`, `/editorial-policy`, `/content-corrections`
- `/sitemap` — human-readable sitemap
- `/sitemap.xml` — generated XML sitemap with all public URLs (server-rendered)
- `/404`
- Legacy URLs (`/portfolio`, `/pricing`, `/insights`, old service slugs, old work slugs) redirect permanently via `next.config.mjs`.

---

## 5. Content model

All content is structured data; pages render it. No CMS is required.

| Content | File |
| --- | --- |
| Services (helper `s(slug, title, options)`) | `data/services/*.js` |
| Categories, shared process, FAQs and stats | `data/services/categories.js` |
| Service normalisation, related services, A–Z | `data/services/index.js` |
| Blog notes | `data/blog.js` |
| Long-form articles | `data/articles.js` |
| Tags and external sources | `data/taxonomy.js` |
| Industries | `data/industries.js` |
| Engagement models | `data/projects.js` |
| Role profiles | `data/roles.js` |
| Glossary | `data/glossary.js` |
| Site identity, navigation, stats, policies | `data/site.js` |
| Photography registry | `data/images.js` |

**Add a service:** create or extend an entry with `s('slug', 'Title', { … })` in the relevant `data/services/*.js` file. `data/services/index.js` adds the category, tone, icon, process, FAQs and related links automatically.

**Add an article or blog note:** append an object to `data/articles.js` or `data/blog.js`, then add its tags to the matching map in `data/taxonomy.js`. Archive pages and tags are generated from that map.

**Add an industry:** append to `data/industries.js` and list existing service slugs in `serviceSlugs`. The detail page validates the rest.

---

## 6. Photography and iconography

### Photography

Photography is centralised in **`data/images.js`** and rendered through **`components/CoverImage.jsx`**. Images are sourced from Unsplash and used under the Unsplash License; they are editorial art direction, not documentation of named clients or staff.

- `photos` — named editorial images (team, analytics, commerce, healthcare, etc.).
- `projectImages`, `postImages`, `industryImages`, `categoryImages` — per-slug mappings.
- `socialImage` — the default 1200 × 630 Open Graph image.
- `homeCollage` — the homepage photo strip.

`CoverImage` renders a responsive `next/image` with:

- a `sizes` hint for every context,
- a brand-tone gradient wash so the card identity survives while the image loads,
- an optional hover zoom for linked cards,
- explicit `alt` text from the registry.

**Swapping a photo:** update the entry in `data/images.js`. Keep the alt text accurate — these are stock editorial photographs, not images of named clients or team members, and should never be captioned as such.

**Allow-listed host:** Unsplash is configured in `next.config.mjs` under `images.remotePatterns`. Add a new host there before referencing it.

`public/images/` is reserved for local assets. Site photography is not stored in the repository.

### Iconography

- All UI icons come from **Lucide** via `components/ServiceIcon.jsx`.
- Data files reference icon **keys** (`icon: 'search'`), not imports, so a service can change its icon without touching JSX.
- Unknown keys fall back to `Sparkles`; `npm run check:links` reports any key that is missing from the map.
- The favicon and maskable app icon are `public/favicon.svg`; the web app manifest is `public/site.webmanifest`.
- Social profile icons appear in the footer only when `site.socials` contains verified profiles. It is intentionally empty, so no fake profiles are shown.

---

## 7. SEO, AEO, GEO and Search Console

The site is optimised as one visibility programme: classic search (SEO), direct answers (AEO) and generative engines (GEO).

**Metadata and page types**

- `components/Seo.jsx` renders the title (length-aware brand suffix), a 158-character clamped description, canonical URL, robots directives, Open Graph/Twitter tags, article dates, section and tags, plus a `WebPage` JSON-LD node on every page.
- Collection hubs use `CollectionPage`; About and Contact use `AboutPage` and `ContactPage`; the FAQ uses `FAQPage`.

**Entity graph (GEO)**

- `lib/schema.js` defines stable `@id`s for the organisation and website.
- `pages/_app.jsx` renders one `Organization` + `WebSite` graph on every page, including `knowsAbout`, `areaServed`, `contactPoint` and a search action. This is what lets answer engines resolve “Cedar Click” to one entity.
- Article schema includes author URL, publisher `@id`, `citation` links, keywords, dates and speakable selectors.

**Answer engine optimisation (AEO)**

- `components/AnswerBox.jsx` adds a visible “short answer” block to every service, service category and industry page: a question-led H2, a direct answer, key facts and an editorial-review note. The block is exposed through `SpeakableSpecification`.
- `FAQPage` schema is emitted on the service, category, industry, FAQ, home, contact, services, consultation and website-audit pages — always matching FAQs that are visibly on the page.
- `ItemList` schema lists category services; the process page emits `HowTo`; the glossary emits `DefinedTermSet` with every definition.

**Crawl, linking and discovery**

- `pages/sitemap.xml.jsx` generates the XML sitemap from the same data that builds the routes; `/sitemap-index.xml` serves the same file.
- `public/robots.txt` allows standard crawlers and major AI/answer-engine crawlers.
- `public/llms.txt` is an assistant-readable map with entity facts, core pages, flagship services and the pricing/proof policy.
- `data/related.js` powers “Related reading” blocks on service, category and industry pages, connecting commercial pages to guides and notes.
- Service pages also link back to the industries that use them; industry pages link to their service categories and relevant guides.
- Breadcrumbs are rendered visually and as `BreadcrumbList` schema; the human-readable `/sitemap` indexes every route.

**International SEO, indexation and competitor benchmarking:** see `docs/international-seo-plan.md`. It covers hreflang decisions, the indexation checklist, keyword/intent clusters, a competitor scoring matrix, the AI-answer prompt panel and a 90-day execution plan.

### Google Search Console verification

The HTML verification file lives at `public/google1ab7400cf65ca469.html` and contains the required one-line token.

Netlify's Next.js runtime can route `.html` requests to the server handler instead of the static file. `netlify.toml` therefore forces a **200 rewrite** from the verification URL to a non-`.html` copy (`public/google-verification-1ab7400cf65ca469.txt`), and disables pretty-URL normalisation. Verify after deploying:

```bash
curl -i https://cedarclick.netlify.app/google1ab7400cf65ca469.html
```

Expected: `200` with `google-site-verification: google1ab7400cf65ca469.html`.

Alternative: a `<meta name="google-site-verification" content="…">` tag is already rendered on every page from `pages/_app.jsx`. If you switch to the meta-tag method, replace that token with the one Search Console gives you. Both methods can coexist.

---

## 8. Forms, analytics and privacy

### Forms

`components/LeadForm.jsx` is shared by contact, consultation and website-audit.

- Client-side validation, accessible errors, a honeypot field and a minimum fill time.
- Submits over HTTPS to the server-side endpoint `pages/api/lead.jsx`.
- Validates and rate-limits on the server, then delivers by email (Resend), webhook or an explicitly configured local store.
- If no delivery channel is configured the endpoint returns `503` and the form shows an honest failure with a direct email fallback. It never reports a submission that did not happen.
- Conversion events (`consultation_submit`, `website_audit_request`, `primary_cta_click`, `contact_email_click`) fire only after the server confirms delivery.

Configure delivery in `.env.local` (see `.env.example`), then test with `node scripts/test-lead-endpoint.mjs http://localhost:3100`.

### Analytics

`components/Analytics.jsx` loads nothing unless configured:

```bash
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_GTM_ID=
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=
```

`lib/analytics.js` exposes a safe `trackEvent` helper. Add a consent mechanism where local law requires one.

Copy `.env.example` to `.env.local` and fill in only the integrations you use.

### Privacy

Legal pages are templates and require review by qualified counsel for the operating jurisdiction. Contact details are centralised in `data/site.js`.

---

## 9. Quality checks

```bash
npm run check:links            # internal routes, data references, icons
npm run check:links:external   # + HTTP status for external links and photos
npm run check:data             # metadata, title/description and FAQ collisions
npm run verify:seo             # runtime check of priority URLs (needs a running server)
npm run lint
npm run build
```

`npm run check:data` runs `scripts/audit-data.mjs` and fails on:

- duplicate service slugs;
- missing or duplicate service titles and descriptions;
- duplicate or near-duplicate FAQ questions on the same page (60%+ word overlap);
- **identical rendered `<title>`** across service, category and industry pages,
  applying the same 65-character branding rule the `Seo` component uses;
- **identical meta descriptions** across those page types;
- any question repeated between a page-specific FAQ set and the shared `/faq` set.

This exists because those collisions are invisible in a browser and silent in
search results, but they split a page's own targeting.

The link audit verifies:

- every literal internal `href`,
- every template link against generated slug sets,
- Next.js redirect sources,
- industry → service and service → related references,
- `getService` / `getIndustry` / `getProject` / `getBlogPost` / `getArticle` / `getCategory` lookups,
- icon keys used in data,
- public assets referenced by the app.

Run it before every deploy. It is fast and requires no network unless `--external` is passed.

---

## 10. Deployment

### Netlify (primary)

`netlify.toml` uses the official Next.js runtime:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

On Windows, `deploy-netlify.bat` builds, links the site, deploys to production and prints live status checks. If the CLI has logged out:

```bash
npx netlify-cli login
```

### Vercel

Import the repository, add the environment variables above and deploy. The site uses server rendering for `/sitemap-index.xml`, so a static-only export is not sufficient.

### Any Node host

```bash
npm run build
npm start
```

Run it behind a process manager and reverse proxy.

---

## 11. Domain and launch checklist

### Search-engine indexation

The technical prerequisites are already in the repository:

| Requirement | Status in repo |
| --- | --- |
| Crawlable pages | Static generation; only `/404` is `noindex` |
| `robots.txt` | Present, allows all crawlers and major AI bots, declares the sitemap |
| XML sitemap | `/sitemap.xml` generated from data (all public URLs) |
| Canonical URLs | Self-referencing canonical on every page via `components/Seo.jsx` |
| Google verification | Both meta tag and HTML file are present |
| Structured data | Organization, WebSite, Service, FAQPage, Article, BreadcrumbList |

Indexation is not something this repository can force: **a human must verify the
property in each search engine and request indexing.** Do this after deploying:

1. **Google Search Console** — add the domain property, verify it, submit
   `https://<domain>/sitemap.xml`, and use URL Inspection → *Request indexing*
   for the home page and each priority service page.
2. **Bing Webmaster Tools** — add the site, import from Search Console, submit
   the same sitemap.
3. **Confirm the sitemap resolves** before submitting:
   `curl -i https://<domain>/sitemap.xml` should return `200`.
4. **Check for accidental blocks** — `curl -i https://<domain>/robots.txt` and
   confirm no `Disallow: /`, and that a real page returns `200` with
   `<meta name="robots" content="index, follow…">`.
5. **Expect a delay.** A brand-new domain can take days to weeks to be crawled
   and longer to rank. Submitting a sitemap is a request, not an instruction.

Indexing cannot be verified from source code alone; it has to be checked in
Search Console or by searching `site:<domain>`.

### Remaining launch steps

1. **Canonical domain.** The site currently uses `https://cedarclick.netlify.app`. A `netlify.app` subdomain is a real limitation for trust and rankings; a custom domain is strongly preferred. To move, update:
   - `data/site.js` (`site.url`),
   - `public/robots.txt`, `public/llms.txt`,
   - `.env.example` / `.env.local`,
   - `next.config.mjs` only if redirects need the new host.
2. **Contact details** in `data/site.js`: the current address is a personal `proton.me` mailbox. A domain-matched address looks more credible to both buyers and search engines.
3. **Legal review** of privacy, terms, cookie policy, disclaimer, accessibility and editorial pages.
4. **Analytics and consent** if required in your market.
5. **Forms** — connect a backend if server-side delivery is required.
6. **Case studies and references** — publish only with written client permission and verified facts.
7. **Social profiles** — `site.socials` is deliberately empty. Adding verified profiles strengthens branding and the entity graph.
8. **Social preview** — confirm `socialImage` in `data/images.js` renders in link previews.

---

## 12. GitHub automation

**Repository:** https://github.com/daniyal44/CedarClick-Digital

`github.bat` (Windows, one click) and `github.sh` (Git Bash / macOS / Linux) stage, commit and push safely.

- Pinned to this repository; `origin` is added or corrected if needed.
- Default commit message: **“Update Cedar Click website”**.
- Refuses likely secrets (`.env`, `.env.local`, `.env.production`, `.pem`, `.key`, credentials, `id_rsa`); `.env.example` is allowed.
- Excludes `.next` and `dist` build output.
- Reconciles unrelated/diverged history with a normal merge commit — no force-push.
- Reports success only when Git confirms the push.

Validate the production build before pushing:

```bat
github.bat --build
```

If the build fails with `--build`, nothing is committed or pushed.

---

## 13. Project structure

```text
.
├── components/          # Layout, nav, footer, cards, hero, forms, CoverImage, ServiceIcon
├── data/                # All structured content, including images.js
│   └── services/        # 170 service records in per-discipline files
├── lib/                 # Formatting and analytics helpers
├── pages/               # Next.js Pages Router routes
│   ├── services/        # index, [slug], category/[slug]
│   ├── industries/      # index, [slug]
│   ├── blog/            # index, [slug], category, tag
│   ├── articles/        # index, [slug], category, tag
│   ├── work/            # index, [slug]
│   └── careers/         # index, [slug]
├── public/              # favicon, manifest, robots, sitemap index, verification files
├── scripts/check-links.mjs
├── netlify.toml
├── next.config.mjs
└── tailwind.config.js
```

---

## 14. Testing status

This README must stay honest about what has and has not been run.

- Content, routes and data have been built as structured sources and are checked by `scripts/check-links.mjs`.
- Photography URLs are verified with `npm run check:links:external`.
- The production build and lint pass/fail status is recorded below after each release.

> **Release checklist:** run `npm run check:links`, `npm run check:data`,
> `npm run lint` and `npm run build` locally or in CI, and paste the result here
> before announcing the release.

**Current status (15 December 2026):** the changes recorded in
`docs/seo-audit-and-implementation-2026-12.md` and committed to this repository
have **not** been through a production build yet. Command execution was
unavailable during the session in which they were written, so the build,
lint, link check and data check were not run. The code was reviewed by reading
every changed file, but "reviewed" is not "built". Run the four commands above
and record the result here before treating the release as verified.

---

## 15. Legacy files

`src/`, `dist/`, `index.html`, `za.html`, `frontend-LMS/` and the legacy `pages/insights` / `pages/pricing` stubs are from earlier builds. They are not part of the current Next.js app (`pageExtensions: ['jsx']` ignores the legacy `.js` page). They can be removed after a final search for references.

---

## 16. Licence and ownership

| Item | Detail |
| --- | --- |
| Code licence | **Apache License 2.0** — see [`LICENSE`](LICENSE) |
| Copyright | Cedar Click Digital, 2026 |
| Third-party notices | See [`NOTICE`](NOTICE) |
| `package.json` field | `"license": "Apache-2.0"` |

**Read this before assuming the repository is confidential.** Apache 2.0 is an
open-source licence. It grants anyone who receives the code the right to use,
modify and redistribute it. The `NOTICE` file records that the brand, the
written content and the creative assets are **not** covered by that grant and
remain the property of Cedar Click Digital, but it cannot convert the code
licence into a closed one.

If the goal is a repository that stays proprietary, Apache 2.0 is the wrong
choice. In that case replace `LICENSE` with either a proprietary
"all rights reserved" notice or a source-available licence such as the Business
Source License 1.1, and change the `license` field in `package.json` to
`"UNLICENSED"`.

### Third-party assets

- **Photography** — Unsplash, under the Unsplash License. Editorial art
  direction; does not depict named clients or staff.
- **Icons** — Lucide (ISC) and Simple Icons via `react-icons`.
- **Dependencies** — each retains its own licence; run `npm ls` to inspect.

---

## 17. Repository, account and history

**Remote:** `https://github.com/daniyal44/CedarClick-Digital` (`origin`)

**Who has access:** the repository owner (`daniyal44`) and any collaborator the
owner has explicitly invited. Access is not public-by-default — confirm the
repository's visibility in **Settings → General → Danger Zone** on GitHub. If it
reads "Public", the source code is readable by anyone regardless of the licence.

**Commit identity:** commits are made as `Developer <dev@example.com>` unless
changed. Set a real identity before publishing history:

```bash
git config user.name "Your Name"
git config user.email "you@example.com"
```

To correct identity on commits that have not been pushed yet:

```bash
git commit --amend --reset-author --no-edit        # most recent commit only
```

**History:** the log is a flat sequence of "Update Cedar Click website" commits
produced by `github.bat` / `github.sh`. To inspect the graph:

```bash
git log --oneline --graph --decorate --all
git shortlog -sne                                  # who committed what
```

Because the default message is identical for every commit, the history is hard
to audit. Prefer descriptive messages, or let the automation build one from the
changed paths.

**Pushing changes:**

```bash
git add -A
git commit -m "Describe what changed and why"
git push origin main
```

On Windows, `github.bat` does the same staging, committing and pushing, refuses
likely secrets, and never force-pushes. Run `github.bat --build` to validate the
production build before anything is pushed.

---

## 18. How this repository works, start to end

A short tour for anyone opening the repo for the first time.

### 1. Content lives in data, not in pages

Almost nothing is hard-coded in the components. The site is generated from
structured JavaScript objects in `data/`:

| Content | File |
| --- | --- |
| 170 service records | `data/services/*.js` (one file per discipline) |
| Service categories, shared process and FAQs | `data/services/categories.js` |
| Normalisation, related services, A–Z grouping | `data/services/index.js` |
| Metadata and body copy overrides for key services | `data/services/priority.js` |
| Blog notes | `data/blog.js` |
| Long-form articles | `data/articles.js` |
| Editorial tags and external sources | `data/taxonomy.js` |
| Industry guides | `data/industries.js` |
| Engagement models | `data/projects.js` |
| Glossary | `data/glossary.js` |
| Company identity, navigation, policies | `data/site.js` |
| Photography registry | `data/images.js` |

A service is defined with a compact helper:

```js
s('shopify-seo', 'Shopify SEO', {
  category: 'search',
  summary: '…',
  deliverables: [['Collection architecture', '…']],
  faqs: [['Do you work with Shopify Plus?', 'Yes…']],
})
```

`data/services/index.js` then adds the category name, tone, icon, shared process,
merged FAQs and related-service links. Add a record, and the route, sitemap
entry, category listing, A–Z index and search results all update automatically.

### 2. Routes are generated from that data

`pages/` uses the Next.js Pages Router. Dynamic routes call `getStaticPaths`
from the same data files:

- `pages/services/[slug].jsx` → one page per service
- `pages/services/category/[slug].jsx` → one per category
- `pages/industries/[slug].jsx`, `pages/blog/[slug].jsx`, `pages/articles/[slug].jsx`, `pages/work/[slug].jsx`, `pages/careers/[slug].jsx`

Because paths and content come from the same source, a page cannot exist
without its data, or vice versa.

### 3. Metadata and structured data are centralised

- `components/Seo.jsx` renders the `<title>`, meta description, canonical,
  robots directives, Open Graph and Twitter tags on **every** page. It adds
  `" | Cedar Click"` only when the result stays within 65 characters.
- `lib/schema.js` holds the JSON-LD builders. Stable `@id` values let search and
  answer engines resolve "Cedar Click" to a single organisation.
- `pages/_app.jsx` renders one `Organization` + `WebSite` graph site-wide;
  individual pages add `Service`, `FAQPage`, `Article`, `BreadcrumbList`,
  `ItemList` and `DefinedTermSet` nodes.

### 4. Discovery: sitemap, robots and AI crawlers

- `pages/sitemap.xml.jsx` generates the XML sitemap from the same data that builds the routes; `/sitemap-index.xml` serves the same file.
- `pages/sitemap-index.xml.jsx` builds the URL set on the server from the same
  data files, so it never lists a page that does not exist.
- `public/robots.txt` allows standard crawlers and explicitly allows the major
  AI/answer-engine crawlers (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot,
  Google-Extended).
- `public/llms.txt` is a plain-language map of the site for AI assistants.

### 5. Build and deploy

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

Netlify builds with `npm run build` and the official Next.js runtime
(`netlify.toml`). `/sitemap-index.xml` is server-rendered, so a static-only
export is not sufficient.

### 6. Quality gates before you push

```bash
npm run check:links   # internal routes, data references, icon keys
npm run check:data    # metadata, title/description and FAQ collisions
npm run lint
npm run build
```

`check:data` is the one that catches the quiet SEO problems: two pages sharing a
title, two pages sharing a meta description, or the same FAQ published on
several URLs. Those are invisible in a browser and silent in search results.

### 7. Editing safely

1. Change content in `data/`, not in JSX, unless you are changing layout.
2. Run `npm run check:links` and `npm run check:data`.
3. Run `npm run build`.
4. Commit with a descriptive message and push, or run `github.bat --build`.

