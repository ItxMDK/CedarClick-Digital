// Keyword-to-URL map and search-intent architecture.
//
// Every cluster names one primary landing page, supporting pages, the intended
// searcher, the business problem and the GSC evidence supplied for the period
// 6–16 December 2026. Average position and device breakdown were not included
// in the supplied export and are recorded as null — never estimated.
//
// Intent classes:
//   A Commercial      — comparing providers, evaluating a service before contact
//   B Transactional   — ready to request a quote, audit, consultation or purchase
//   C Informational   — learning, researching, planning
//   D Navigational    — looking for a specific brand, page or resource
//   E Comparison      — comparing approaches, platforms, alternatives or options
//   F Problem-solving — trying to diagnose or fix a specific problem

export const INTENT_CLASSES = {
  A: 'Commercial',
  B: 'Transactional',
  C: 'Informational',
  D: 'Navigational',
  E: 'Comparison',
  F: 'Problem-solving',
}

export const keywordClusters = [
  {
    id: 'voice-search',
    name: 'Voice search optimization',
    primaryUrl: '/services/voice-search-optimization',
    supportingUrls: [
      '/resources/voice-search-query-research-template',
      '/services/answer-engine-optimization',
      '/services/local-seo',
      '/articles/answer-engine-optimization-guide',
    ],
    primaryIntent: 'A',
    searcher:
      'Owner or marketing lead at a local or multi-location service business whose website earns impressions but not calls or bookings from question-led searches.',
    problem:
      'Pages are written as keyword fragments, practical answers are buried, and Google Business Profile facts disagree with the website.',
    overlap:
      'Answer Engine Optimization targets the broader discipline of direct answers across snippets, PAA, voice and AI. The voice page owns conversational and local spoken-query intent and links to AEO rather than repeating it.',
    missingInfoAddressed:
      'Added target-customer fit, implementation steps, timeline and dependencies, an illustrative deliverable, measurement proxies, limitations and six search-intent FAQs.',
    keywords: [
      { query: 'voice search optimization services', intent: 'A' },
      { query: 'voice search optimization agency', intent: 'A' },
      { query: 'voice search seo services', intent: 'A' },
      { query: 'voice search optimization company', intent: 'A' },
      { query: 'how to optimize for voice search', intent: 'C' },
      { query: 'why is my business not showing in voice search', intent: 'F' },
    ],
    gsc: { impressions: 275, clicks: 0, ctr: 0, avgPosition: null, device: null, queriesSupplied: false },
  },
  {
    id: 'website-migration',
    name: 'Website migration SEO',
    primaryUrl: '/services/website-migration-seo',
    supportingUrls: [
      '/resources/seo-migration-checklist',
      '/services/technical-seo',
      '/services/seo-audit',
      '/articles/seo-complete-guide-2026',
    ],
    primaryIntent: 'A',
    searcher:
      'Marketing lead, in-house SEO or project owner coordinating a replatform, redesign, domain change or URL restructure with an internal or external build team.',
    problem:
      'The migration is treated as a technical release; URLs, redirects, canonicals and tracking break without an SEO owner watching the search signals.',
    overlap:
      'Technical SEO is ongoing site health; SEO Audit is a point-in-time diagnostic. Migration SEO owns change-of-platform/URL planning, redirect mapping and launch QA.',
    missingInfoAddressed:
      'Added who it fits, full scope, phased methodology, timeline and dependencies, illustrative redirect map and QA rows, measurement, and explicit limits on guarantees.',
    keywords: [
      { query: 'website migration seo services', intent: 'A' },
      { query: 'seo website migration consultant', intent: 'A' },
      { query: 'seo migration services', intent: 'A' },
      { query: 'how to migrate a website without losing seo', intent: 'F' },
      { query: 'website migration checklist', intent: 'C' },
    ],
    gsc: { impressions: 215, clicks: 0, ctr: 0, avgPosition: null, device: null, queriesSupplied: false },
  },
  {
    id: 'seo-complete-guide',
    name: 'SEO complete guide 2026',
    primaryUrl: '/articles/seo-complete-guide-2026',
    supportingUrls: [
      '/services/seo',
      '/resources/technical-seo-audit-checklist',
      '/resources/search-console-reporting-template',
      '/articles/technical-seo-checklist-javascript',
    ],
    primaryIntent: 'C',
    searcher:
      'Business owner, marketing manager or junior SEO looking for a current, end-to-end explanation of how SEO works in 2026 and what to do first.',
    problem:
      'Advice online is fragmented between outdated tactics and AI-era speculation; readers need a clear order of operations.',
    overlap:
      'The service page /services/seo targets commercial buyers. The guide targets informational research and links to the service only as a next step.',
    missingInfoAddressed:
      'Rewrote the title and excerpt around the exact query, added answer-first definitions, a 2026 checklist and question-led FAQ sections with official sources.',
    keywords: [
      { query: 'seo complete guide 2026', intent: 'C' },
      { query: 'seo guide', intent: 'C' },
      { query: 'what is seo 2026', intent: 'C' },
      { query: 'how long does seo take', intent: 'C' },
      { query: 'how to measure seo', intent: 'C' },
    ],
    gsc: { impressions: 199, clicks: 0, ctr: 0, avgPosition: null, device: null, queriesSupplied: false },
  },
  {
    id: 'ai-overviews',
    name: 'Google AI Overviews optimization',
    primaryUrl: '/services/google-ai-overviews-optimization',
    supportingUrls: [
      '/resources/ai-visibility-measurement-methodology',
      '/services/generative-engine-optimization',
      '/services/ai-answer-visibility-audit',
      '/services/answer-engine-optimization',
      '/blog/google-ai-mode-changed-the-click',
    ],
    primaryIntent: 'A',
    searcher:
      'Marketing or SEO lead at a site that already earns impressions on question-led or commercial queries and wants to understand why competitors are summarised instead.',
    problem:
      'Impressions are rising but clicks are not, answers are buried in pages, evidence is vague and entity facts are inconsistent.',
    overlap:
      'GEO covers the wider set of AI answer engines; AEO covers direct answer selection across snippets, PAA, voice and AI. The AI Overviews page owns Google-specific commercial intent.',
    missingInfoAddressed:
      'Added scope, implementation method, timeline and dependencies, an illustrative fan-out map and page block, measurement panel method, and clear limitations.',
    keywords: [
      { query: 'google ai overviews optimization', intent: 'A' },
      { query: 'ai overviews seo services', intent: 'A' },
      { query: 'seo for ai overviews', intent: 'A' },
      { query: 'ai search visibility services', intent: 'A' },
      { query: 'how to appear in google ai overviews', intent: 'F' },
      { query: 'ai overviews seo vs geo', intent: 'E' },
    ],
    gsc: { impressions: 128, clicks: 0, ctr: 0, avgPosition: null, device: null, queriesSupplied: false },
  },
  {
    id: 'multi-location-seo',
    name: 'Multi-location local SEO',
    primaryUrl: '/services/multi-location-seo',
    supportingUrls: [
      '/articles/local-seo-multi-location-playbook',
      '/resources/multi-location-seo-framework',
      '/services/local-seo',
      '/services/google-business-profile',
      '/services/review-management',
    ],
    primaryIntent: 'A',
    searcher:
      'Franchise, retail, clinic, hospitality or professional-services operator managing two to hundreds of branches or service areas.',
    problem:
      'Location pages are near-duplicates, profiles are managed inconsistently, nearby branches compete and reporting hides weak locations.',
    overlap:
      'Single-location Local SEO owns the simpler one-location intent. The playbook owns informational research and the service owns commercial evaluation; both are linked.',
    missingInfoAddressed:
      'Added commercial service structure and expanded the playbook with answer-first definitions, page-creation limits, cannibalisation and timeline questions, plus a downloadable framework.',
    keywords: [
      { query: 'multi location local seo', intent: 'A' },
      { query: 'local seo for multiple locations', intent: 'A' },
      { query: 'multi location seo strategy', intent: 'A' },
      { query: 'multi-location local seo playbook', intent: 'C' },
      { query: 'how many location pages should we create', intent: 'F' },
    ],
    gsc: { impressions: 112, clicks: 0, ctr: 0, avgPosition: null, device: null, queriesSupplied: false },
  },
  {
    id: 'online-reputation',
    name: 'Online reputation management & monitoring',
    primaryUrl: '/services/online-reputation-management',
    supportingUrls: [
      '/services/review-management',
      '/services/public-relations',
      '/services/crisis-communications',
      '/services/brand-entity-optimization',
      '/resources/ai-visibility-measurement-methodology',
    ],
    primaryIntent: 'A',
    searcher:
      'Founder, marketing lead or operations director at a business whose brand search results, reviews or executive reputation need active monitoring and improvement.',
    problem:
      'Inaccurate or negative content ranks for brand queries, review responses are inconsistent and nobody owns the response process.',
    overlap:
      'Review Management owns review acquisition and response operations; PR owns earned coverage; Crisis Communications owns incident response. ORM owns overall monitoring, response governance and owned-asset strategy.',
    missingInfoAddressed:
      'Added target-customer fit, explicit exclusions (no fake reviews or guaranteed removals), methodology, timeline, illustrative report and playbook, measurement and legal limits.',
    keywords: [
      { query: 'online reputation monitoring services', intent: 'A' },
      { query: 'online reputation management services', intent: 'A' },
      { query: 'how to monitor brand mentions', intent: 'C' },
      { query: 'how to respond to negative reviews', intent: 'F' },
    ],
    gsc: { impressions: 69, clicks: 0, ctr: 0, avgPosition: null, device: null, queriesSupplied: false },
  },
  {
    id: 'linkedin-branding',
    name: 'LinkedIn personal branding',
    primaryUrl: '/services/linkedin-branding',
    supportingUrls: [
      '/services/thought-leadership',
      '/services/social-media-management',
      '/services/ghostwriting',
    ],
    primaryIntent: 'A',
    searcher:
      'Founder, consultant, agency owner or senior operator who wants a credible LinkedIn presence that creates inbound conversations.',
    problem:
      'The profile reads like a CV, posting is inconsistent and expertise is not visible to the buyers it should attract.',
    overlap:
      'Social Media Management owns company-page operations; Thought Leadership owns broader executive positioning; Ghostwriting owns content production. The LinkedIn page owns the platform-specific commercial intent.',
    missingInfoAddressed:
      'Added target-customer fit and explicit poor fits, scope, implementation, timeline, illustrative profile and pillar deliverables, measurement and participation limits.',
    keywords: [
      { query: 'linkedin personal branding services', intent: 'A' },
      { query: 'linkedin branding agency', intent: 'A' },
      { query: 'how to build a personal brand on linkedin', intent: 'C' },
      { query: 'should i post from company page or profile', intent: 'E' },
    ],
    gsc: { impressions: 47, clicks: 0, ctr: 0, avgPosition: null, device: null, queriesSupplied: false },
  },
  {
    id: 'shopify-seo',
    name: 'Shopify SEO',
    primaryUrl: '/services/shopify-seo',
    supportingUrls: [
      '/services/ecommerce-seo',
      '/services/shopify-development',
      '/services/website-migration-seo',
      '/services/conversion-rate-optimization',
    ],
    primaryIntent: 'A',
    searcher:
      'Ecommerce director or marketing lead at a Shopify or Shopify Plus store whose collections and products do not rank beyond the brand name.',
    problem:
      'Filter URLs compete with collections, product copy is duplicated, structured data is missing and theme apps slow mobile pages.',
    overlap:
      'E-commerce SEO is platform-agnostic; Website Migration SEO covers moving to Shopify; Shopify Development implements code. Shopify SEO owns optimisation of a live Shopify catalogue.',
    missingInfoAddressed:
      'Added fit, scope, phased method, timeline, illustrative faceted-navigation and collection brief, revenue measurement, platform limits and six intent FAQs.',
    keywords: [
      { query: 'shopify seo services', intent: 'A' },
      { query: 'shopify seo agency', intent: 'A' },
      { query: 'how to improve shopify seo', intent: 'F' },
      { query: 'shopify seo vs ecommerce seo', intent: 'E' },
    ],
    gsc: { impressions: 47, clicks: 0, ctr: 0, avgPosition: null, device: null, queriesSupplied: false },
  },
  {
    id: 'responsive-web-design',
    name: 'Responsive web design services',
    primaryUrl: '/services/responsive-web-design',
    supportingUrls: [
      '/services/web-design',
      '/services/web-accessibility',
      '/services/website-speed-optimization',
      '/services/conversion-rate-optimization',
    ],
    primaryIntent: 'A',
    searcher:
      'Business owner or marketing lead whose site is hard to use on phones and wants a mobile-first fix or responsive rebuild.',
    problem:
      'Horizontal scrolling, tiny tap targets, slow desktop-sized images and forms that are awkward on a phone.',
    overlap:
      'Web Design owns new site design; Responsive Web Design owns mobile adaptation and targeted fixes on existing sites; Web Accessibility owns inclusive use beyond screen size.',
    missingInfoAddressed:
      'Existing page covers symptoms, build process, timelines and FAQs; internal links now connect it to web design, accessibility, speed and CRO, and the count claims are consistent.',
    keywords: [
      { query: 'responsive web design services', intent: 'A' },
      { query: 'mobile friendly website fixes', intent: 'F' },
      { query: 'responsive web design vs mobile website', intent: 'E' },
    ],
    gsc: { impressions: null, clicks: null, ctr: null, avgPosition: null, device: null, queriesSupplied: false },
  },
]

export const keywordBySlug = Object.fromEntries(keywordClusters.map((cluster) => [cluster.id, cluster]))

// Every URL that should have exactly one primary commercial/informational role.
export const primaryUrlOwnership = Object.fromEntries(
  keywordClusters.map((cluster) => [cluster.primaryUrl, cluster.id])
)
