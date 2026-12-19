# Technical SEO Audit Checklist — Cedar Click

Source: https://cedarclick.netlify.app/resources/technical-seo-audit-checklist
Last reviewed: 18 December 2026

## Evidence to record for every finding
- [ ] Severity (critical / high / medium / low)
- [ ] Affected template and URL count
- [ ] Evidence: URL sample, HTTP response, rendered HTML or metric
- [ ] Fix owner and acceptance criteria
- [ ] Verification step in production

## 1. Crawlability and robots
- [ ] robots.txt returns 200 and does not block CSS, JavaScript or key templates
- [ ] No important section disallowed by inherited or staging rules
- [ ] XML sitemap returns 200, contains canonical indexable URLs, declared in robots.txt
- [ ] No accidental noindex meta tags or X-Robots-Tag headers
- [ ] Crawl budget not wasted on infinite spaces, calendars, session IDs or parameters
- [ ] 5xx errors and soft 404s fixed; intentional 404s return a 404 status

## 2. Indexation and canonicalisation
- [ ] Indexable pages have self-referencing canonicals matching the preferred URL
- [ ] HTTP/HTTPS, www/non-www, trailing slash and case variants resolve to one version
- [ ] Facets, sort/filter parameters and internal search have explicit rules
- [ ] Duplicate or near-duplicate templates consolidated or differentiated
- [ ] Canonicals never point at redirects, 404s or non-indexable pages
- [ ] Pagination uses crawlable links and sensible canonical rules

## 3. Rendering and JavaScript
- [ ] Primary content, headings, links and canonicals exist in server-rendered HTML
- [ ] Raw HTML compared with rendered DOM on key templates
- [ ] Lazy-loaded images have alt text and load for crawlers
- [ ] Client-side routing does not serve empty shells
- [ ] Hydration and console errors checked on key templates

## 4. Site architecture and internal links
- [ ] Important commercial pages within three to four clicks of the homepage
- [ ] Orphan pages receive at least one relevant internal link
- [ ] Breadcrumbs and category navigation are crawlable links
- [ ] Anchor text is descriptive without repetitive exact-match stuffing
- [ ] Internal links do not point to redirects or 404s
- [ ] No template receives excessive irrelevant links

## 5. Performance and Core Web Vitals
- [ ] LCP checked on mobile for main templates, using field data where available
- [ ] INP reviewed for menus, filters and forms; long main-thread tasks reduced
- [ ] CLS checked for images, fonts, embeds and injected banners
- [ ] Images use modern formats, dimensions and responsive sizes
- [ ] Fonts self-hosted or preconnected, display swap, sensible fallbacks
- [ ] Third-party scripts reviewed for necessity and loading strategy
- [ ] Cache headers and CDN configuration verified

## 6. Mobile, structured data and measurement
- [ ] No horizontal scroll, hidden primary CTAs or tiny tap targets on mobile
- [ ] Valid JSON-LD that matches visible content; no ineligible markup
- [ ] Organization, WebSite, BreadcrumbList, Article and Service entities use stable IDs
- [ ] Verified in Search Console and Bing Webmaster Tools; sitemaps submitted
- [ ] Analytics and conversion events tested end to end, including consent
- [ ] Index coverage and Core Web Vitals monitored after releases
