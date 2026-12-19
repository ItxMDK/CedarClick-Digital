# SEO Migration Checklist — Cedar Click

Source: https://cedarclick.netlify.app/resources/seo-migration-checklist
Last reviewed: 18 December 2026

## Phase 1 — Capture the baseline (2–4 weeks before launch)
- [ ] Crawl the live site; export every indexable URL, status code, title, H1 and canonical
- [ ] Export 16 months of Search Console performance by page and query
- [ ] Export top organic landing pages with sessions and conversions
- [ ] Export referring domains and top linked pages
- [ ] List conversion events, goals and campaign URLs that must keep working
- [ ] Archive high-value pages for content-parity review

## Phase 2 — URL inventory and redirect map
- [ ] Assign every valuable old URL exactly one new destination
- [ ] Use 301 redirects for moved pages (308 only when HTTP method preservation matters)
- [ ] Map to the closest topic equivalent — not the homepage by default
- [ ] Decide handling for trailing slashes, capitalisation, parameters and pagination
- [ ] Update canonicals, hreflang and internal links to final destination URLs
- [ ] Record intentionally retired URLs (410) and expected 404s

## Phase 3 — Pre-launch QA on staging
- [ ] Staging blocks crawling; noindex tag will not reach production
- [ ] Titles, descriptions, canonicals and H1s are in the server-rendered HTML
- [ ] Redirect rules work in staging and deploy with the new site
- [ ] Sitemap lists final URLs only, returns 200 and is declared in robots.txt
- [ ] Structured data validates and matches visible content
- [ ] Analytics, tag manager, consent and conversion events fire
- [ ] Forms, checkout or booking flows submit successfully
- [ ] 404 page returns a real 404 status with useful links

## Phase 4 — Launch day (first 24 hours)
- [ ] Spot-check home, category, product/service, article, sitemap and robots.txt
- [ ] Confirm staging auth and noindex directives are removed
- [ ] Test 25+ high-value redirects for a single hop to a 200 page
- [ ] Confirm HTTPS, canonical domain and preferred host
- [ ] Submit the new sitemap in Search Console and Bing Webmaster Tools
- [ ] Test analytics debug view and submit a test enquiry or transaction

## Phase 5 — Post-launch monitoring (weeks 1–8)
- [ ] Days 1–3: monitor 404s, 5xx errors, redirect chains, robots and sitemap
- [ ] Week 1: crawl the new site and compare with the URL inventory
- [ ] Week 1: review index coverage and page experience
- [ ] Weeks 2–4: compare impressions, clicks and landing pages with baseline
- [ ] Weeks 4–8: review remaining 404s and pages that lost visibility
- [ ] Close out with a migration report: mapping coverage, fixes, open items
