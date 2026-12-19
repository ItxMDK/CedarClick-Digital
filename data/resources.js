// Original Cedar Click resources.
//
// These are first-party, practical tools written for the blog, service and
// editorial audiences. They are substantive (not thin landing pages), dated,
// reviewed by the editorial team, and linked from the services and guides they
// support. No invented statistics, client results or credentials appear here.

export const resources = [
  {
    slug: 'seo-migration-checklist',
    title: 'SEO Migration Checklist',
    seoTitle: 'SEO Migration Checklist: Pre & Post-Launch Steps',
    description:
      'A practical SEO migration checklist: baseline capture, URL mapping, redirect QA, pre-launch staging checks and post-launch monitoring.',
    format: 'Checklist',
    updated: '2026-12-18',
    readTime: '9 min read',
    summary:
      'An SEO migration checklist is the sequence of baseline, mapping, staging and post-launch checks that protects existing search visibility when a site changes platform, domain, URL structure or template. Each step produces a written record your developers can act on and verify.',
    audience:
      'Marketing leads, in-house SEOs, project managers and developers planning a replatform, redesign, domain change or URL restructure.',
    sections: [
      {
        heading: 'Why migrations lose visibility',
        paragraphs: [
          'Most migration losses are not mysterious. A URL that was never mapped now returns a 404. A staging noindex tag ships to production. A redirect points to another redirect, or to the homepage instead of the equivalent page. JavaScript rendering changes hide content that used to be in the HTML. Analytics breaks and nobody notices for a fortnight.',
          'Each of those failures is preventable with a named checklist and a small amount of post-launch attention. The checklist below is the same sequence we run on client migrations; it works whether the build partner is in-house or an external agency.',
        ],
        list: [
          'One old URL should map to one new URL wherever a genuine equivalent exists.',
          'Redirects belong at the server or platform level (301 or 308), not in client-side JavaScript.',
          'The migration is not finished at launch. Index consolidation usually takes days to weeks.',
        ],
      },
      {
        heading: 'Phase 1 — Capture the baseline (2–4 weeks before launch)',
        paragraphs: [
          'You cannot measure what you did not record. Export the current state before staging work begins, and keep the exports in a shared project folder with the launch date in the filename.',
        ],
        list: [
          'Crawl the live site and export every indexable URL, status code, title, H1 and canonical.',
          'Export 16 months of Search Console performance by page and query (clicks, impressions, CTR, position).',
          'Export top landing pages from analytics with organic sessions and conversions.',
          'Export referring domains and top linked pages from your backlink tool.',
          'List conversion events, goals and any campaign URLs (UTMs) that must keep working.',
          'Screenshot or archive high-value pages if content parity will be reviewed manually.',
        ],
      },
      {
        heading: 'Phase 2 — Build the URL inventory and redirect map',
        paragraphs: [
          'The URL inventory is the single source of truth for the migration. Every URL with impressions, backlinks, conversions or internal links needs an explicit decision: keep, redirect to a specific equivalent, merge into another page, or retire with a 410. “Redirect everything to the homepage” is not a decision.',
        ],
        list: [
          'Assign every valuable old URL exactly one new destination.',
          'Use 301 permanent redirects for moved pages; use 308 only where HTTP method preservation matters.',
          'Preserve the closest topic match. A category page should redirect to the equivalent category, not to the homepage.',
          'Handle trailing slashes, capitalisation, query parameters and pagination deliberately.',
          'Update canonicals, hreflang and internal links to point at final destination URLs, not at redirects.',
          'Record which pages are intentionally retired so post-launch 404s are expected, not surprises.',
        ],
      },
      {
        heading: 'Phase 3 — Pre-launch QA on staging',
        paragraphs: [
          'Run these checks against the staging build, ideally with staging password protection plus a temporary noindex header or meta tag that is removed at launch. Ask for a build that is as close to production as possible, including the production domain in canonical and hreflang tags.',
        ],
        list: [
          'robots.txt on staging blocks crawling; no noindex tag will reach production.',
          'Titles, meta descriptions, canonicals and H1s render in the HTML source, not only after JavaScript runs.',
          'Redirect rules work in staging and can be deployed with the new site.',
          'Sitemap XML contains final URLs only, loads with a 200 status and is referenced in robots.txt.',
          'Structured data validates and matches visible content.',
          'Analytics, tag manager, consent mode and conversion events fire in staging.',
          'Forms, checkout or booking flows submit successfully; thank-you pages are reachable.',
          '404 page returns a real 404 status and links to useful destinations.',
        ],
      },
      {
        heading: 'Phase 4 — Launch day checks (first 24 hours)',
        paragraphs: [
          'Launch day is mostly about proof. Spot-check a representative sample of URLs across every template and run the critical checks before traffic peaks.',
        ],
        list: [
          'Fetch home, a category page, a product or service page, a blog post, the sitemap and robots.txt.',
          'Confirm staging authentication and noindex directives are gone.',
          'Test at least 25 high-value redirects with a redirect checker and confirm a single hop to a 200 page.',
          'Confirm HTTPS, canonical URLs and the correct domain.',
          'Submit the new sitemap in Search Console and Bing Webmaster Tools.',
          'Check the real-time analytics debug view and submit a test enquiry or transaction.',
        ],
      },
      {
        heading: 'Phase 5 — Post-launch monitoring (weeks 1–8)',
        paragraphs: [
          'Search engines need time to recrawl and process redirects. Watch leading indicators rather than panicking at day-two fluctuations, and keep a log of every change and fix with dates.',
        ],
        list: [
          'Days 1–3: 404s, 5xx errors, redirect chains, robots and sitemap status.',
          'Week 1: crawl the new site, compare against the inventory, check index coverage and page experience.',
          'Weeks 2–4: compare impressions, clicks and landing pages with the baseline; inspect priority queries.',
          'Weeks 4–8: review remaining 404s, consolidated URLs and any pages that lost visibility without a clear cause.',
          'Close out with a migration report listing mapping coverage, fixes made and open items.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How early should SEO be involved in a website migration?',
        a: 'Before the URL structure and redirect rules are final. URL architecture and template decisions are cheap to change in planning and expensive to change after launch.',
      },
      {
        q: 'Can a migration guarantee no traffic loss?',
        a: 'No. Careful planning reduces avoidable risk, but search engines decide how quickly they recrawl, process redirects and re-evaluate pages. Some short-term fluctuation is normal.',
      },
      {
        q: 'Should we redirect old URLs to the homepage?',
        a: 'Only when no relevant equivalent exists and the old page was purely promotional. Redirecting many topics to the homepage usually loses relevance and frustrates visitors.',
      },
      {
        q: 'How long until rankings stabilise after a migration?',
        a: 'It varies by site size, crawl frequency and how much changed. Many sites settle within two to eight weeks; larger or more complex moves can take longer.',
      },
    ],
    relatedServices: ['website-migration-seo', 'technical-seo', 'seo-audit'],
    relatedArticles: ['seo-complete-guide-2026', 'technical-seo-checklist-javascript'],
    relatedResources: ['technical-seo-audit-checklist', 'search-console-reporting-template'],
    download: {
      label: 'Download the migration checklist (Markdown)',
      href: '/downloads/seo-migration-checklist.md',
    },
    sources: [
      { label: 'Google Search Central: Site moves with URL changes', href: 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes' },
      { label: 'Google Search Central: Redirects and search', href: 'https://developers.google.com/search/docs/crawling-indexing/301-redirects' },
    ],
  },
  {
    slug: 'technical-seo-audit-checklist',
    title: 'Technical SEO Audit Checklist',
    seoTitle: 'Technical SEO Audit Checklist — 60+ Checks',
    description:
      'A technical SEO audit checklist: crawlability, indexation, rendering, canonicals, architecture, Core Web Vitals, mobile, structured data and measurement.',
    format: 'Checklist',
    updated: '2026-12-18',
    readTime: '10 min read',
    summary:
      'A technical SEO audit checks whether search engines can crawl, render, index and understand a website correctly. This checklist groups the checks by template and system so one fix improves many URLs, and every finding is paired with evidence and a verification step.',
    audience:
      'Technical SEOs, developers, website managers and marketing leads who need a repeatable audit before a redesign, migration or growth programme.',
    sections: [
      {
        heading: 'How to run the audit without drowning in issues',
        paragraphs: [
          'Crawlers report hundreds or thousands of URLs, but most issues come from a handful of templates or rules. Group findings by template, quantify affected URLs, and rank each finding by likely revenue impact and effort. A single canonical rule on a product template matters more than fifty one-off warnings on low-traffic pages.',
          'Verify each finding against what search engines actually see. A tool warning is a hypothesis until you confirm it in the rendered HTML, the HTTP response, Search Console or a live URL inspection.',
        ],
        list: [
          'Severity: critical (indexation blocked), high (visibility or revenue risk), medium (quality/efficiency), low (hygiene).',
          'Evidence: the URL sample, the response, the rendered HTML or the metric that proves the issue.',
          'Fix owner: developer, content, platform or marketing.',
          'Verification: how you will confirm the fix in production after deployment.',
        ],
      },
      {
        heading: '1. Crawlability and robots',
        list: [
          'robots.txt returns 200 and does not block CSS, JavaScript or key templates.',
          'No important section is disallowed by an inherited rule or a forgotten staging rule.',
          'XML sitemap returns 200, contains only canonical indexable URLs and is declared in robots.txt.',
          'No accidental noindex meta tags or X-Robots-Tag headers on templates.',
          'Crawl budget is not wasted by infinite spaces, calendar pages, session IDs or tracking parameters.',
          'Server errors (5xx) and soft 404s are identified and fixed; intentional 404s return a 404 status.',
        ],
      },
      {
        heading: '2. Indexation and canonicalisation',
        list: [
          'Every indexable page has a self-referencing canonical that matches the preferred URL.',
          'HTTP/HTTPS, www/non-www, trailing slash and case variants resolve to one version.',
          'Faceted navigation, sort/filter parameters and internal search pages have explicit index/canonical/robots rules.',
          'Duplicate titles, descriptions and near-duplicate category or location pages are consolidated or differentiated.',
          'Canonicals are not pointed at redirects, 404s or non-indexable pages.',
          'Pagination uses crawlable links and sensible canonical rules.',
        ],
      },
      {
        heading: '3. Rendering and JavaScript',
        list: [
          'Primary content, headings, internal links and canonical tags exist in the server-rendered HTML.',
          'Compare raw HTML with the rendered DOM for key templates; check for content that only appears after interaction.',
          'Lazy-loaded images include proper alt text and load for crawlers as well as users.',
          'Client-side routing does not serve empty shells to crawlers.',
          'Hydration errors and console errors are checked on key templates.',
        ],
      },
      {
        heading: '4. Site architecture and internal links',
        list: [
          'Important commercial pages are within three to four clicks of the homepage.',
          'Orphan pages receive at least one relevant internal link.',
          'Breadcrumbs and category navigation are crawlable links, not JavaScript-only handlers.',
          'Anchor text describes the destination and avoids repetitive exact-match stuffing.',
          'Internal links do not point to redirects or 404s.',
          'No page receives an excessive number of irrelevant links from footers or mega-menus.',
        ],
      },
      {
        heading: '5. Performance and Core Web Vitals',
        list: [
          'Largest Contentful Paint is checked on mobile for the main templates, using field data where available.',
          'Interaction to Next Paint is reviewed for menus, filters and forms; avoid long main-thread tasks.',
          'Cumulative Layout Shift is checked for images, fonts, embeds and injected banners.',
          'Images use modern formats, explicit dimensions and responsive sizes; hero images are prioritised deliberately.',
          'Fonts are self-hosted or preconnected with display swap and sensible fallbacks.',
          'Third-party scripts are reviewed for necessity and loaded after critical content.',
          'Cache headers and CDN configuration are verified for static assets and HTML.',
        ],
      },
      {
        heading: '6. Mobile, structured data and measurement',
        list: [
          'Mobile layout has no horizontal scroll, hidden primary CTAs or tiny tap targets.',
          'Structured data is valid JSON-LD and matches visible page content; no ineligible or misleading markup.',
          'Organization, WebSite, BreadcrumbList, Article and Service entities use stable identifiers where relevant.',
          'The site is verified in Search Console and Bing Webmaster Tools; sitemaps are submitted.',
          'Analytics and conversion events are tested end to end, including consent behaviour where required.',
          'Core Web Vitals and index coverage are monitored after releases, not only during one-off audits.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How often should a technical SEO audit be run?',
        a: 'A full audit at least once or twice a year for a stable site, and before and after major releases, replatforms or migrations. Monitoring should run continuously for indexing, errors and Core Web Vitals.',
      },
      {
        q: 'Do I need a paid crawler to run an audit?',
        a: 'A paid crawler makes scale easier, but the evidence that matters comes from Google Search Console, server responses, rendered HTML and real user performance data. No single tool is required.',
      },
      {
        q: 'How long does a technical SEO audit take?',
        a: 'A focused audit of a typical marketing site takes one to two weeks including verification. Large or complex sites with many templates and stakeholders take longer.',
      },
    ],
    relatedServices: ['technical-seo', 'seo-audit', 'seo-monitoring'],
    relatedArticles: ['technical-seo-checklist-javascript', 'seo-complete-guide-2026'],
    relatedResources: ['seo-migration-checklist', 'search-console-reporting-template'],
    download: {
      label: 'Download the technical audit checklist (Markdown)',
      href: '/downloads/technical-seo-audit-checklist.md',
    },
    sources: [
      { label: 'Google Search Essentials', href: 'https://developers.google.com/search/docs/essentials' },
      { label: 'web.dev: Core Web Vitals', href: 'https://web.dev/articles/vitals' },
      { label: 'Google Search Central: JavaScript SEO basics', href: 'https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics' },
    ],
  },
  {
    slug: 'voice-search-query-research-template',
    title: 'Voice Search Query Research Template',
    seoTitle: 'Voice Search Query Research Template & Method',
    description:
      'A template for voice and conversational query research: question patterns, real customer language, local intent, page mapping and measurement proxies.',
    format: 'Template',
    updated: '2026-12-18',
    readTime: '7 min read',
    summary:
      'Voice search query research collects the full questions real customers ask aloud — not keyword fragments — groups them by intent and maps each one to the page that can answer it best. The output is a short, prioritised question list with a clear target URL and answer format for each.',
    audience:
      'SEO and content teams, local marketing managers and service businesses that want to improve visibility in spoken queries, featured snippets and AI assistants.',
    sections: [
      {
        heading: 'Start with real questions, not search volume',
        paragraphs: [
          'Voice assistants return a single answer or a short list of local options, so the prize is concentrated on questions with clear commercial value: location, hours, availability, pricing approach, comparisons and common buying objections. Start from sources where customers already ask in full sentences.',
        ],
        list: [
          'Sales and enquiry calls: objections, first questions and wording.',
          'Support tickets and live chat transcripts: recurring how-to and troubleshooting questions.',
          'Search Console queries containing question words or long-tail phrasing.',
          'People Also Ask boxes and autocomplete for your priority services.',
          'On-site search logs and review platforms.',
          'Google Business Profile Q&A and community posts.',
        ],
      },
      {
        heading: 'Capture each question in a structured sheet',
        paragraphs: [
          'Copy this template into a spreadsheet. The columns are deliberately specific so the output can be handed to a writer or developer without another meeting.',
        ],
        list: [
          'Query: the question as spoken, in plain language.',
          'Question type: who / what / where / when / why / how / which / price / availability.',
          'Intent class: commercial, transactional, informational, navigational, comparison or problem-solving.',
          'Audience: the customer or stage this question represents.',
          'Source: call, ticket, Search Console, PAA, on-site search or review.',
          'Existing target URL: the page that should answer it (leave blank if none).',
          'Answer format: 40–60 word paragraph, numbered steps, table, list or local block.',
          'Priority: high, medium or low based on commercial value and current visibility.',
          'Status and owner: briefed, drafted, published, reviewed.',
        ],
      },
      {
        heading: 'Map questions to pages without creating page sprawl',
        paragraphs: [
          'Most conversational questions belong inside a strong existing page, not on a new thin URL. A service page can answer ten related questions with clear question-led headings and direct answers. Create a new page only when the question represents a distinct intent with enough substance to support a complete page.',
        ],
        list: [
          'Add a question-led H2 or H3 phrased the way people ask it.',
          'Put a direct 40–60 word answer immediately below the heading.',
          'Follow with supporting detail, evidence, examples and an internal link.',
          'Where the question is local, include the location, hours, service area and a clear next step.',
          'Keep FAQ markup out unless your site is eligible under current search guidelines — the visible answer matters more.',
        ],
      },
      {
        heading: 'Measure honestly',
        paragraphs: [
          'Assistants do not report every spoken query, so direct voice attribution is not available. Use proxies and be transparent about their limits: emerging question-shaped queries in Search Console, featured snippet or People Also Ask presence for the fixed question list, mobile page speed, Google Business Profile calls and direction requests, and conversion actions that follow.',
        ],
        list: [
          'Record the fixed question panel before changes so movement has a baseline.',
          'Review monthly for the first quarter, then quarterly.',
          'Report patterns across the panel rather than a single anecdote or screenshot.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is voice search optimisation different from answer engine optimisation?',
        a: 'They overlap heavily. AEO covers direct answers across snippets, People Also Ask, voice and AI surfaces. Voice research adds spoken-question phrasing, local context and concise answer formatting on the same foundations.',
      },
      {
        q: 'Can I see voice search traffic in Google Analytics?',
        a: 'Not reliably. Voice assistants and smart speakers rarely pass a distinct referrer or query string. Use question-shaped Search Console queries, snippet visibility and business profile actions as proxies.',
      },
      {
        q: 'Should every question get its own page?',
        a: 'No. Publishing a page for every phrasing creates thin duplicates. Group related questions on the strongest relevant page and only build a new page for a genuinely distinct intent.',
      },
    ],
    relatedServices: ['voice-search-optimization', 'answer-engine-optimization', 'local-seo'],
    relatedArticles: ['answer-engine-optimization-guide', 'local-seo-multi-location-playbook'],
    relatedResources: ['ai-visibility-measurement-methodology', 'search-console-reporting-template'],
    download: {
      label: 'Download the query research template (CSV)',
      href: '/downloads/voice-search-query-research-template.csv',
    },
    sources: [
      { label: 'Google Search Central: AI features and your website', href: 'https://developers.google.com/search/docs/appearance/ai-features' },
      { label: 'Google Business Profile Help', href: 'https://support.google.com/business' },
    ],
  },
  {
    slug: 'multi-location-seo-framework',
    title: 'Multi-Location SEO Framework',
    seoTitle: 'Multi-Location SEO Framework & Guide',
    description:
      'A framework for multi-location SEO: location data foundation, unique page templates, Google Business Profile operations, reviews and reporting.',
    format: 'Framework',
    updated: '2026-12-18',
    readTime: '11 min read',
    summary:
      'Multi-location SEO is the governance system that keeps hundreds of location pages, Google Business Profiles and citations accurate, distinct and measurable. The goal is one source of truth for location facts, pages with genuine local substance, and reporting by location rather than a misleading national average.',
    audience:
      'Franchise, retail, clinic, hospitality and professional-services teams managing two to hundreds of branches or service areas.',
    sections: [
      {
        heading: 'The five layers of a multi-location programme',
        paragraphs: [
          'Single-location local SEO is mostly a focused checklist. Multi-location SEO adds coordination: errors replicate across templates and profiles, nearby branches can compete for the same queries, and local teams often control information head office cannot see. Treat it as an operating system with five layers.',
        ],
        list: [
          'Data foundation: one approved record per location for name, address, phone, hours, services, URL and geo-coordinates.',
          'Location pages: a repeatable template populated with unique local substance and clear conversion paths.',
          'Profile operations: Google Business Profile access, categories, services, photos, posts, Q&A and review responses managed on a cadence.',
          'Trust signals: consistent citations, genuine reviews, local links and community involvement.',
          'Measurement: location-level visibility, profile actions, enquiries and revenue where data allows.',
        ],
      },
      {
        heading: 'Layer 1 — Build the location data foundation',
        paragraphs: [
          'Every other layer is only as good as the location data. Start with an inventory row per location, then reconcile the website, Google Business Profiles, citations and internal systems against it. Fix the data before touching templates; otherwise a typo gets multiplied across every page.',
        ],
        list: [
          'Record the legal/trading name, address format, main phone, hours and special hours.',
          'Record the canonical location page URL and the primary category plus secondary categories.',
          'List services actually offered at that location, not the full national catalogue.',
          'Audit Google Business Profile ownership and access; remove former agency or departed staff access.',
          'Flag duplicate, unverified, closed or service-area-only listings.',
          'Assign a single owner for each data field: head office owns brand facts, local teams confirm operating details.',
        ],
      },
      {
        heading: 'Layer 2 — Design a location page that earns its place',
        paragraphs: [
          'A location page must satisfy a local searcher and survive a uniqueness test. If the page would still make sense with the city name swapped out, it is not ready. Each page should combine the canonical data record with content only that location can provide.',
        ],
        list: [
          'Address, hours, phone, embedded map or directions, parking and accessibility details.',
          'Services and specialties genuinely available at that location.',
          'Named local team or practice details where the business is comfortable publishing them.',
          'Local proof: approved reviews, photos of the location, projects or community activity.',
          'Clear primary action: call, book, get directions or enquire.',
          'Internal links to nearby locations, relevant services and the parent brand page.',
          'LocalBusiness or appropriate sub-type structured data that matches visible content.',
        ],
        after: [
          'Apply a uniqueness test quarterly: sample pages from each tier and flag any that read like templated doorway pages. A service-area business with no physical presence should generally use a regional service page rather than a fake storefront page.',
        ],
      },
      {
        heading: 'Layer 3 — Run profile operations like a publication',
        paragraphs: [
          'Google Business Profiles are living assets. A monthly operating rhythm keeps them accurate and active without making local teams improvise responses.',
        ],
        list: [
          'Standardise categories, attributes and service names from the central data record.',
          'Set photo standards and minimum cadence per location; audit for outdated or user-uploaded images.',
          'Publish posts for openings, events, offers and seasonal hours; keep them factual.',
          'Monitor and answer Q&A; seed common factual questions where appropriate.',
          'Respond to reviews within an agreed window with a human, specific reply.',
          'Review performance and suspending/suspicious listings monthly.',
        ],
      },
      {
        heading: 'Layer 4 — Reviews and local authority',
        paragraphs: [
          'Review volume, rating and recency differ by location, so a national reputation score hides weak branches. Build a compliant request process at the moment of service, never gate reviews or offer incentives for positive ratings, and feed recurring complaints back to operations.',
        ],
        list: [
          'Provide location-specific review links and staff scripts that follow platform rules.',
          'Set response templates for positive, neutral and negative reviews, then personalise each reply.',
          'Track review themes by location and share a monthly insight summary.',
          'Earn local links through sponsorships, community partnerships, events and local press — not paid link schemes.',
          'Keep name, address and phone citations consistent across core and industry directories.',
        ],
      },
      {
        heading: 'Layer 5 — Report by location and prioritise tiers',
        paragraphs: [
          'A national dashboard can hide the fact that a few branches drive most growth while others are invisible. Group locations into tiers (for example by revenue potential and current visibility), report the same core metrics per location, and allocate effort where it changes a decision.',
        ],
        list: [
          'Metrics: local pack and organic visibility for priority services, profile views, calls, direction requests, website clicks and qualified enquiries.',
          'Comparisons: month over month and against the location tier average, not only the national total.',
          'Flags: missing hours, low review recency, page uniqueness failures, NAP inconsistencies or access gaps.',
          'Cadence: monthly operational report, quarterly strategic review and template update.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How many locations can one team manage?',
        a: 'The framework scales from a handful to hundreds. Volume changes the tiering, tooling and review cadence, not the underlying data-first process.',
      },
      {
        q: 'Should we create a page for every city we serve?',
        a: 'No. Create location pages only where there is a real physical location or a genuine service commitment in that area, and where the page can carry unique local substance. Otherwise consolidate into regional service pages.',
      },
      {
        q: 'How do we stop nearby locations competing with each other?',
        a: 'Assign clear primary services and service areas per location, avoid duplicated page copy, and review overlapping queries and map results in reporting. Rank tracking and Search Console data should be read at location level.',
      },
      {
        q: 'Who should own Google Business Profile access?',
        a: 'The business should own the profiles through a business group or organisation account, with head office as owner and location managers as managers. Never let an agency or individual hold sole ownership.',
      },
    ],
    relatedServices: ['multi-location-seo', 'local-seo', 'google-business-profile', 'review-management'],
    relatedArticles: ['local-seo-multi-location-playbook', 'seo-complete-guide-2026'],
    relatedResources: ['technical-seo-audit-checklist', 'search-console-reporting-template'],
    download: {
      label: 'Download the framework (Markdown)',
      href: '/downloads/multi-location-seo-framework.md',
    },
    sources: [
      { label: 'Google Business Profile Help: Improve local ranking', href: 'https://support.google.com/business/answer/7091' },
      { label: 'Google Search Central: Local business structured data', href: 'https://developers.google.com/search/docs/appearance/structured-data/local-business' },
      { label: 'FTC: Advertising and marketing basics', href: 'https://www.ftc.gov/business-guidance/advertising-marketing' },
    ],
  },
  {
    slug: 'ai-visibility-measurement-methodology',
    title: 'AI Visibility Measurement Methodology',
    seoTitle: 'AI Visibility Measurement Methodology',
    description:
      'How to measure whether AI search systems mention, describe and cite your brand accurately: a fixed prompt panel, recording protocol, scoring and honest limits.',
    format: 'Methodology',
    updated: '2026-12-18',
    readTime: '9 min read',
    summary:
      'AI visibility measurement records how AI answer systems describe and cite a brand across a fixed panel of buyer prompts, using a consistent protocol and scoring dimensions. It measures patterns over time — not a single screenshot — and cannot control what any model returns.',
    audience:
      'Marketing and SEO leaders who need an honest, repeatable way to track brand presence in Google AI Overviews, ChatGPT, Gemini, Perplexity and similar answer surfaces.',
    sections: [
      {
        heading: 'What you can and cannot measure',
        paragraphs: [
          'AI answers are probabilistic and personalised by context, location, account history and time. Two identical prompts can produce different answers. That makes single observations unreliable and reinforces why measurement needs a fixed panel, a consistent recording protocol and enough repetitions to distinguish a real trend from noise.',
          'You can measure whether your brand appears, whether the description is accurate, whether your site is cited, which sources are cited instead and how often competitors appear. You cannot measure a “true” ranking, guarantee inclusion or control the model’s output.',
        ],
      },
      {
        heading: 'Step 1 — Build the prompt panel',
        paragraphs: [
          'The panel should reflect real buyer questions across the funnel, not variations of your brand name alone. Aim for 20–40 prompts for a focused business, grouped into categories so reporting stays readable.',
        ],
        list: [
          'Category discovery: “best [service] for [audience]” / “who provides [service] in [market]”.',
          'Problem-led: “how do I fix [problem]” / “why is my [thing] not working”.',
          'Comparison: “X vs Y” / “alternatives to [competitor]”.',
          'Evaluation: “how much does [service] cost” / “what should I look for in a [service] provider”.',
          'Branded: “what does [your brand] do” / “is [your brand] good for [use case]”.',
          'Specificity: include market, industry or size qualifiers where relevant; record them as part of the prompt.',
        ],
      },
      {
        heading: 'Step 2 — Record with a consistent protocol',
        paragraphs: [
          'Consistency is what turns anecdotes into a dataset. Record each session with the same context settings and log everything in one sheet.',
        ],
        list: [
          'Platform and model/version label (record what the interface reports).',
          'Date, time, country and language; signed-in or signed-out state.',
          'Prompt text exactly as run, and number of runs per prompt (three runs per prompt per cycle is a reasonable starting point).',
          'Whether the brand is mentioned; the exact description or snippet.',
          'Whether your domain is cited with a link; citation position if listed.',
          'Whether the description is accurate, partially accurate or wrong; note the error.',
          'Competitors and third-party sources cited.',
          'Screenshot or exported transcript saved with a consistent file name.',
        ],
      },
      {
        heading: 'Step 3 — Score and report patterns',
        paragraphs: [
          'Summarise by prompt group rather than across the whole panel, because branded prompts almost always mention you while category prompts rarely do. A simple scorecard keeps the report honest.',
        ],
        list: [
          'Mention rate: share of runs where the brand is named, by prompt group.',
          'Accuracy rate: share of mentions that describe the business correctly.',
          'Citation rate: share of runs linking to an owned property.',
          'Share of voice: brand mentions compared with the named competitors tracked on the same panel.',
          'Source mix: owned pages, third-party directories, review sites, press and forums informing answers.',
          'Change log: content, entity or PR changes made between cycles so movement can be interpreted.',
        ],
      },
      {
        heading: 'Step 4 — Turn findings into actions',
        paragraphs: [
          'Measurement is only useful if it changes work. Most fixes come back to three levers: making facts consistent, making pages easy to quote accurately and earning independent corroboration.',
        ],
        list: [
          'Correct inconsistent company facts on owned pages, profiles and key directories.',
          'Add clear, specific definitions, processes, criteria and original evidence to priority pages.',
          'Fix factual errors in the sources that models retrieve where you control or can influence them.',
          'Publish original research or practical resources that others have a reason to cite.',
          'Track the same panel on a monthly or quarterly cadence and report only pattern-level conclusions.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How often should AI visibility be measured?',
        a: 'Quarterly is enough to track a trend for most brands; monthly makes sense during an active programme or after major content and entity changes. More frequent checks mostly measure model variance.',
      },
      {
        q: 'Can this methodology prove ROI?',
        a: 'Not on its own. It shows whether visibility and accuracy are improving alongside referral traffic, brand search and conversions. It should be read with those metrics, not as a replacement for them.',
      },
      {
        q: 'Is there an official API for AI Overviews or ChatGPT citations?',
        a: 'Not a complete one. Some platforms expose limited data through search tools or webmaster reporting, but there is no universal API for AI mentions. A documented manual panel remains the most transparent approach.',
      },
      {
        q: 'Does structured data improve AI visibility?',
        a: 'Structured data can help machines understand entities and relationships, but it is not a shortcut to citations. Clear content, consistent facts and independent corroboration matter more.',
      },
    ],
    relatedServices: ['google-ai-overviews-optimization', 'generative-engine-optimization', 'ai-answer-visibility-audit', 'brand-entity-optimization'],
    relatedArticles: ['generative-engine-optimization-guide', 'seo-complete-guide-2026'],
    relatedResources: ['search-console-reporting-template', 'voice-search-query-research-template'],
    download: {
      label: 'Download the prompt panel tracker (CSV)',
      href: '/downloads/ai-visibility-prompt-tracker.csv',
    },
    sources: [
      { label: 'Google Search Central: AI features and your website', href: 'https://developers.google.com/search/docs/appearance/ai-features' },
      { label: 'Google Search Central: Creating helpful, reliable, people-first content', href: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' },
      { label: 'OpenAI: ChatGPT Search help', href: 'https://help.openai.com/en/articles/9237897-chatgpt-search' },
    ],
  },
  {
    slug: 'search-console-reporting-template',
    title: 'Google Search Console Reporting Template',
    seoTitle: 'Search Console Reporting Template & KPI Guide',
    description:
      'A Google Search Console reporting template: data hygiene, branded vs non-branded splits, landing-page and query tables, indexation checks and limits.',
    format: 'Template',
    updated: '2026-12-18',
    readTime: '8 min read',
    summary:
      'A Search Console reporting template turns raw Performance and Indexing data into a short monthly narrative: what changed, on which pages and queries, why it likely changed and what will happen next. It separates branded from non-branded demand and states clearly when data is unavailable.',
    audience:
      'Marketing leads, SEOs, agency account managers and business owners who need a repeatable monthly organic search report.',
    sections: [
      {
        heading: 'Before you report: data hygiene',
        paragraphs: [
          'Most misleading search reports come from comparing the wrong things. Fix the basics before building the tables.',
        ],
        list: [
          'Use a domain property where possible so all subdomains and protocols are included.',
          'Compare equal-length periods (28 days vs previous 28 days) and note seasonal effects.',
          'Define branded queries once (brand name, common misspellings, product names) and create a regex filter.',
          'Check the last two days of data are still settling before publishing; note the reporting date.',
          'Remember that queries are only shown for a subset of impressions and are not a complete query log.',
          'Record annotations for launches, migrations, tracking changes and algorithm updates.',
        ],
      },
      {
        heading: 'The one-page monthly scorecard',
        paragraphs: [
          'Lead with four numbers and their trend, split by branded and non-branded. This prevents brand demand from hiding an acquisition problem.',
        ],
        list: [
          'Total organic clicks — all queries and non-branded.',
          'Total impressions — all queries and non-branded.',
          'Average CTR = clicks ÷ impressions. Show the calculation; do not present CTR as a success metric on its own.',
          'Average position — label it as a blended diagnostic, not a headline KPI.',
          'Indexed pages (from Pages report) and count of not-indexed reasons worth attention.',
          'Priority conversions from organic landing pages where analytics is linked.',
        ],
      },
      {
        heading: 'Landing-page and query tables',
        paragraphs: [
          'Keep the tables short and actionable. The goal is a decision, not an export dump.',
        ],
        list: [
          'Top 10 landing pages by impressions and clicks, with CTR, average position and period-over-period change.',
          'High-impression, low-CTR pages (diagnose intent, title, snippet or ranking position).',
          'Top 10 non-branded queries with landing page mapping and intent class.',
          'New queries appearing this period and lost queries from last period.',
          'Queries where clicks fell without an impression fall (check title/snippet or SERP feature changes).',
        ],
      },
      {
        heading: 'Device, search appearance and indexation',
        paragraphs: [
          'These sections explain the “why” behind movement. If a dimension is not available in your export, write “unavailable” and say what access is needed — never estimate it.',
        ],
        list: [
          'Device split (mobile, desktop, tablet) for clicks, impressions and CTR; flag mobile gaps.',
          'Search appearance: rich results, video, AI features or other filters where the interface exposes them.',
          'Pages report: compare indexed vs not indexed reasons; watch “Crawled — currently not indexed” and “Discovered”.',
          'Sitemaps: submitted vs indexed URLs and last read date.',
          'Core Web Vitals report: mobile and desktop URL groups, if available.',
        ],
      },
      {
        heading: 'Report structure and narrative',
        paragraphs: [
          'Write the report in this order so a busy stakeholder can stop after the first section.',
        ],
        list: [
          '1. Headline: three sentences on what happened and whether it matters.',
          '2. Scorecard: the six metrics with period comparison and branded/non-branded split.',
          '3. What moved: top pages and queries with a likely explanation.',
          '4. What we changed: work shipped in the period and annotations.',
          '5. What we will do next: three priorities for the following period.',
          '6. Data notes: date range, filters used, known gaps and unavailable data.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why does my Search Console query count not match my analytics sessions?',
        a: 'Search Console reports search impressions and clicks in Google Search, while analytics measures sessions on your site including other search engines, direct visits and bot filtering. Differences are normal; use Search Console for search demand and analytics for on-site outcomes.',
      },
      {
        q: 'Should I report average position?',
        a: 'It is useful as a diagnostic for a specific query or page, but blended averages can mislead because they include low-volume long-tail queries and SERP feature effects. Report it alongside clicks, impressions and conversions rather than as a headline.',
      },
      {
        q: 'Why are some queries missing from the report?',
        a: 'Google omits rare queries and some anonymised queries for privacy. Search Console also provides only a sample of raw query data. Missing long-tail queries do not mean zero visibility.',
      },
      {
        q: 'Can I pull Search Console data by API?',
        a: 'Yes, the Search Console API exposes performance, sitemap and some index data. AI feature impressions and some search appearance dimensions are limited or unavailable via API; the site dashboard should say when a metric is unavailable.',
      },
    ],
    relatedServices: ['seo-monitoring', 'google-search-console-optimization', 'marketing-dashboards'],
    relatedArticles: ['seo-complete-guide-2026', 'technical-seo-checklist-javascript'],
    relatedResources: ['technical-seo-audit-checklist', 'ai-visibility-measurement-methodology'],
    download: {
      label: 'Download the reporting template (CSV)',
      href: '/downloads/search-console-reporting-template.csv',
    },
    sources: [
      { label: 'Search Console Help: Performance report', href: 'https://support.google.com/webmasters/answer/7576553' },
      { label: 'Search Console API documentation', href: 'https://developers.google.com/webmaster-tools' },
      { label: 'Google Search Central: Search Console documentation', href: 'https://developers.google.com/search/docs/monitor-debug/search-console-start' },
    ],
  },
]

export const resourceBySlug = Object.fromEntries(resources.map((resource) => [resource.slug, resource]))

export function getResource(slug) {
  return resourceBySlug[slug] || null
}

export function resourcesForService(serviceSlug) {
  return resources.filter((resource) => resource.relatedServices.includes(serviceSlug))
}

// Editorial mapping from posts to resources. Kept here so the resource data is
// the single place that defines relationships.
export const resourcesByPost = {
  'seo-complete-guide-2026': ['technical-seo-audit-checklist', 'search-console-reporting-template', 'seo-migration-checklist'],
  'local-seo-multi-location-playbook': ['multi-location-seo-framework', 'search-console-reporting-template'],
  'technical-seo-checklist-javascript': ['technical-seo-audit-checklist', 'seo-migration-checklist'],
  'answer-engine-optimization-guide': ['voice-search-query-research-template', 'ai-visibility-measurement-methodology'],
  'generative-engine-optimization-guide': ['ai-visibility-measurement-methodology', 'search-console-reporting-template'],
  'google-ai-mode-changed-the-click': ['search-console-reporting-template', 'ai-visibility-measurement-methodology'],
  'five-blocks-of-an-answer-ready-page': ['voice-search-query-research-template', 'ai-visibility-measurement-methodology'],
  'geo-audit-what-ai-says-about-your-brand': ['ai-visibility-measurement-methodology'],
  'tracking-ai-answer-visibility': ['ai-visibility-measurement-methodology'],
  'analytics-measurement-stack-2026': ['search-console-reporting-template'],
  'stop-reporting-average-position': ['search-console-reporting-template'],
  '100-services-is-a-diagnostic': ['technical-seo-audit-checklist'],
  'digital-marketing-a-to-z': ['technical-seo-audit-checklist', 'search-console-reporting-template'],
}

export function resourcesForPost(postSlug) {
  return (resourcesByPost[postSlug] || [])
    .map((slug) => resourceBySlug[slug])
    .filter(Boolean)
    .slice(0, 3)
}

export function resourceLinks(resourceList = []) {
  return resourceList.map((resource) => ({
    href: `/resources/${resource.slug}`,
    label: resource.title,
    meta: `Resource · ${resource.format} · ${resource.readTime}`,
  }))
}
