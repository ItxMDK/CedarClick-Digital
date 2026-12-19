import { s } from './_helper'

// New services justified by an independent search intent in Search Console
// data. Multi-location SEO has its own commercial demand that differs from
// single-location local SEO, so it gets a dedicated page instead of borrowing
// the local SEO page.
export const priorityServices = [
  s('multi-location-seo', 'Multi-Location SEO', {
    category: 'search',
    tagline: 'One standard, every location ranked.',
    summary:
      'Multi-location SEO for businesses with two to hundreds of branches, stores or service areas. We build a scalable location architecture, keep Google Business Profiles accurate and measure visibility and enquiries location by location.',
    icon: 'map-pin',
    timeline: '8–16 weeks',
    deliverables: [
      ['Location audit & data baseline', 'A row-per-location audit that matches every address to its location page, Google Business Profile and core citations, flagging missing, duplicate or unverified records.'],
      ['Location page architecture', 'A repeatable template for branch, city and service-area pages with enough unique local information to stand on its own — not doorway duplicates.'],
      ['Google Business Profile operations', 'Central categories, services, hours and attributes, plus a clear process for local photos, posts, Q&A and location-level access.'],
      ['Review & citation governance', 'A compliant review request process, response guidance and citation clean-up across every location, tracked in one place.'],
      ['Location-level reporting', 'Ranking visibility, profile actions and conversions reported for each market so effort and budget follow the locations that pay back.'],
    ],
    faqs: [
      ['How many locations can you manage?', 'The process is built to scale from a handful of branches to hundreds. Volume changes how we phase the work, not whether the system can handle it.'],
      ['Will you create a page for every city?', 'No. We only build location or service-area pages where there is a real operating presence or service commitment and enough unique local detail to justify the page.'],
      ['How do you stop locations competing with each other?', 'We assign clear primary services and service areas to each location, avoid duplicated page content and review overlapping or cannibalising queries in Search Console and rank tracking.'],
    ],
    related: ['local-seo', 'google-business-profile', 'review-management'],
  }),
]

// Service-level enhancements for the commercial clusters that appear in
// Search Console. Each entry adds unique page content, clearer metadata and
// cross-category internal links without touching the shared catalogue records.
export const serviceEnhancements = {
  seo: {
    seoTitle: 'SEO Services & Search Strategy',
    seoDescription:
      'SEO services built on technical foundations, search-intent content and earned authority — measured on qualified organic demand rather than raw sessions.',
    sections: [
      {
        heading: 'What SEO work actually changes',
        paragraphs: [
          'Search engine optimization is the practice of making a site easy to crawl, easy to understand and worth ranking for the queries that carry commercial intent. The work divides into three layers that fail independently: technical health, content relevance and authority. A site can have excellent content and still lose to a competitor because a canonical tag points to the wrong URL, or because nobody has ever linked to it.',
          'That is why our SEO service starts with a diagnosis rather than a task list. We look at what is indexed, what ranks, what converts and where the ceiling is, then decide which layer is actually limiting growth. Fixing the wrong layer is the most common way SEO budgets are wasted.',
        ],
      },
      {
        heading: 'The three layers we work through',
        paragraphs: [
          'Each layer produces different artefacts and has a different time to impact. Knowing which one you are working on tells you what to expect and when.',
        ],
        list: [
          'Technical: crawl budget, indexation, rendering, canonical logic, internal link depth, Core Web Vitals and structured data — usually visible within weeks.',
          'Relevance: one clear intent per URL, query and intent mapping, heading structure, answer-first openings and internal links between related pages — typically four to twelve weeks.',
          'Authority: earned links, digital PR, original research and brand mentions that make the site worth citing — compounding over three to twelve months.',
        ],
      },
      {
        heading: 'How SEO is measured here',
        paragraphs: [
          'We agree a baseline before work starts: which queries matter, what currently ranks for them, and which conversions those queries should produce. Reporting then separates branded from non-branded demand, because branded traffic flatters every report and tells you almost nothing about acquisition.',
          'We do not promise positions. Search engines decide rankings and change their systems regularly. We commit to a documented plan, visible implementation and measurable movement against the agreed baseline — including honest reporting when a page does not move.',
        ],
      },
    ],
    faqs: [
      ['What does an SEO engagement actually produce?', 'A written diagnosis, a prioritised query and intent map, implemented technical and on-page changes, and a monthly review tied to an agreed baseline. Not a slide deck of generic recommendations.'],
      ['How do you separate branded from non-branded results?', 'Every report splits the two. Branded search is cheap and high-converting, so blending it into a headline number flatters the programme and hides whether acquisition is actually improving.'],
      ['What happens if a priority page does not move?', 'We say so in the monthly review, show the evidence, and explain what we are changing next. Persistent non-performance on a page is treated as a diagnosis failure, not something to wait out.'],
    ],
    related: ['technical-seo', 'on-page-seo', 'link-building'],
  },
  'technical-seo': {
    seoTitle: 'Technical SEO Services & Site Audit',
    seoDescription:
      'Technical SEO services covering crawling, rendering, indexation, canonical logic, Core Web Vitals and structured data — with developer-ready fixes and verification.',
    sections: [
      {
        heading: 'What technical SEO fixes',
        paragraphs: [
          'Technical SEO removes the obstacles between your content and the search index. Most of the problems are invisible to anyone browsing the site: URLs that are blocked in robots.txt, parameters that generate thousands of duplicate variants, JavaScript that renders content only on the client, canonicals pointing at the wrong page, or an internal link structure so deep that important pages are barely reached.',
          'These issues do not usually crash a site. They quietly cap it. A page that is crawled once a month instead of daily, or that is duplicated across four URL variants, competes with itself and loses to a site with a cleaner structure.',
        ],
      },
      {
        heading: 'How the audit is run',
        paragraphs: [
          'We crawl the site, compare it to what Search Console actually reports, and check rendering separately because the two often disagree. Findings are grouped by page template so one fix improves thousands of URLs rather than one.',
        ],
        list: [
          'Crawl and index: blocked resources, redirect chains, orphan pages, duplicate content, parameter handling.',
          'Rendering: server-rendered versus client-rendered content, hydration issues, lazy-loaded content missed by crawlers.',
          'Canonical and pagination logic: self-referencing canonicals, faceted navigation, archive and tag handling.',
          'Core Web Vitals: LCP, INP and CLS diagnosed at component level, not just reported as failing.',
          'Structured data: valid, non-spammy markup that matches what is visible on the page.',
        ],
      },
      {
        heading: 'What you receive',
        paragraphs: [
          'A prioritised issue list with evidence, expected impact and effort, written so a developer can act on it without translation. Where we implement, we verify the fix in production and confirm the change survived the next deploy — because a fixed tag that returns after the next release is not fixed.',
        ],
      },
    ],
    faqs: [
      ['Do you implement the fixes or just report them?', 'Either. We can ship changes directly, work alongside your developers, or deliver tickets with acceptance criteria and verify the result in production afterwards.'],
      ['Can you audit a site that has not launched yet?', 'Yes, and it is the cheapest time to do it. Staging audits catch canonical, robots, rendering and redirect problems before they are indexed rather than after.'],
      ['What access does a technical audit need?', 'Read access to Search Console and analytics where possible, plus a crawl of the live site. Server logs and a staging environment help but are not mandatory.'],
    ],
    related: ['seo-audit', 'website-speed-optimization', 'schema-markup'],
  },
  'link-building': {
    seoTitle: 'Link Building Services & Digital PR',
    seoDescription:
      'Link building services that earn editorial links through original research, expert commentary and genuinely useful resources — no PBNs, no bought links, no bulk outreach.',
    sections: [
      {
        heading: 'Why links still decide competitive queries',
        paragraphs: [
          'Links remain one of the few signals that is hard to fake at scale, which is why competitive commercial queries are still shaped by them. The point is not volume. A single editorial link from a respected publication in your sector is worth more than hundreds of directory listings, and it carries none of the risk.',
          'This is where most agencies and most competitors differ. Bulk link packages create a profile that looks bought because it is. Recovery from that is expensive: disavowing, outreach to remove, and months of waiting for the profile to normalise.',
        ],
      },
      {
        heading: 'What we build instead',
        paragraphs: [
          'Earned links come from having something worth citing. Our work starts with the asset, then finds the people who would genuinely use it.',
        ],
        list: [
          'Original research and data: survey results, benchmark studies and proprietary datasets that journalists and bloggers cite.',
          'Expert commentary: named practitioners available for quotes, which earns links from news and trade publications.',
          'Genuinely useful resources: calculators, templates and definitive guides that solve a specific problem.',
          'Digital PR campaigns: story-led outreach with a real news hook, not a mass email about a blog post.',
          'Unlinked mention reclamation: finding where the brand is already named and asking for the citation.',
        ],
      },
      {
        heading: 'What we will not do',
        paragraphs: [
          'We do not buy links, use private blog networks, trade links at scale, post to spam forums or use automated outreach tools that send thousands of identical emails. Those tactics work short-term and cost more long-term than they return. If a competitor appears to be doing it, that is useful intelligence, not a strategy to copy.',
        ],
      },
    ],
    faqs: [
      ['How many links will we get?', 'We do not promise a number, because honest link acquisition depends on what is genuinely link-worthy. We commit to a defined campaign, documented outreach and transparent reporting on placements earned rather than pitched.'],
      ['What makes a link actually valuable?', 'Topical relevance, editorial intent, the page it sits on and whether real people read that page. Domain rating alone is a weak proxy and is easy to game upward with links from sites nobody reads.'],
      ['Can you remove bad links?', 'We can audit the profile, identify toxic patterns and either pursue removal or disavow where the evidence supports it. Removal by request is slow and often ignored, so prevention matters more.'],
    ],
    related: ['digital-pr', 'off-page-seo', 'content-strategy'],
  },
  'answer-engine-optimization': {
    seoTitle: 'Answer Engine Optimization (AEO) Services',
    seoDescription:
      'Answer engine optimization services that make pages easy to select as direct answers in featured snippets, People Also Ask, voice search and AI answer surfaces.',
    sections: [
      {
        heading: 'What AEO changes about SEO',
        paragraphs: [
          'Answer engine optimization is the work of being chosen as the direct answer rather than the tenth blue link. The surfaces are featured snippets, People Also Ask, voice assistants and the answer panels inside AI search. They reward a different shape of content: a clear question, an immediate answer, then supporting detail.',
          'The foundations are still SEO — crawlable pages, real expertise, sensible structure. What changes is the emphasis. A page that buries its conclusion in paragraph six is invisible to an answer engine even if it ranks well, because there is nothing clean to extract.',
        ],
      },
      {
        heading: 'The structure that gets selected',
        paragraphs: [
          'Answer selection is largely a formatting and clarity problem once the page already has topical relevance. We work inside existing pages rather than publishing thin new ones for every phrasing.',
        ],
        list: [
          'A question-led heading that matches how people actually ask.',
          'A direct 40–60 word answer immediately beneath it, before any preamble.',
          'Supporting detail, evidence and examples underneath for the reader who wants depth.',
          'Lists, tables and steps where the question implies a process or comparison.',
          'Accurate structured data that matches the visible content, never markup for content that is not on the page.',
        ],
      },
      {
        heading: 'An honest limit',
        paragraphs: [
          'Nobody can guarantee a featured snippet, a People Also Ask slot or an AI citation. The platforms decide. What we can do is remove the reasons a page would be passed over — unclear answers, missing structure, weak evidence, no named expertise — and then measure whether selection improves across a fixed panel of queries.',
        ],
      },
    ],
    faqs: [
      ['Should every question get its own page?', 'No. Publishing a thin page per phrasing creates cannibalisation. Most questions belong inside a strong existing page with a clear answer block near the top.'],
      ['How is answer visibility tracked?', 'Across a fixed panel of real buyer questions, recorded on a schedule. We note whether the site is selected, which format is used, and which competitor is chosen instead when it is not.'],
      ['Does AEO work on a brand-new domain?', 'Slowly at first. Answer selection favours pages that already have relevance and evidence. A new domain usually needs SEO foundations and some authority before AEO gains traction.'],
    ],
    related: ['featured-snippet-optimization', 'people-also-ask-optimization', 'voice-search-optimization'],
  },
  'generative-engine-optimization': {
    seoTitle: 'Generative Engine Optimization (GEO) Services',
    seoDescription:
      'Generative engine optimization services that improve how AI systems describe and cite your brand through entity clarity, verifiable evidence and original research.',
    sections: [
      {
        heading: 'What GEO is and is not',
        paragraphs: [
          'Generative engine optimization is the work of making a brand easy to describe accurately and cite confidently inside AI-generated answers. It is not a switch you flip. Models assemble answers from sources they retrieve, weigh and paraphrase, so the practical levers are the clarity and consistency of the public evidence about you.',
          'That makes GEO closer to reputation and entity management than to traditional on-page optimisation. If three sources describe your business three different ways, an answer engine will either guess or cite a competitor. If your facts are consistent and verifiable, it can quote you with confidence.',
        ],
      },
      {
        heading: 'The levers that actually move',
        paragraphs: [
          'We focus on evidence quality and consistency rather than tricks, because the systems reward exactly that.',
        ],
        list: [
          'Entity consistency: identical company facts, service names, locations and people across your site, profiles and third-party sources.',
          'Verifiable claims: specific statements with dates, sources and named expertise rather than vague superlatives.',
          'Original research: data that exists nowhere else is the most citable asset a brand can own.',
          'Clear definitions: plain-language explanations of what you do and who it is for, structured so they can be quoted without distortion.',
          'Corroboration: independent mentions and citations that confirm the same facts.',
        ],
      },
      {
        heading: 'How GEO is measured',
        paragraphs: [
          'We build a fixed panel of buyer prompts, record whether the brand appears, check whether the description is accurate, and note which competitor sources are cited. That panel is re-run on a schedule so change is judged on patterns rather than a single screenshot. We do not claim control over any model output, and we say so plainly in reporting.',
        ],
      },
    ],
    faqs: [
      ['Which platforms does GEO cover?', 'Google AI Overviews and AI Mode, ChatGPT search, Gemini, Perplexity and Copilot. The levers overlap; the output formats and citation behaviour differ between them.'],
      ['Why does consistency matter more than volume?', 'Because models resolve facts across sources. Publishing more content with slightly different descriptions of the same business makes you harder to cite accurately, not easier.'],
      ['What does a GEO programme produce in the first month?', 'A prompt-panel baseline, an entity fact sheet, a list of the sources currently informing answers about you, and the first round of corrections to owned and third-party pages.'],
    ],
    related: ['ai-search-visibility', 'brand-entity-optimization', 'ai-citation-optimization'],
  },
  'brand-entity-optimization': {
    seoTitle: 'Brand Entity Optimization Services',
    seoDescription:
      'Brand entity optimization services that align how search engines and AI systems identify your company: consistent facts, named people, structured data and third-party corroboration.',
    sections: [
      {
        heading: 'Why entity consistency matters',
        paragraphs: [
          'Search engines and AI systems do not just match keywords. They resolve a business to an entity: a specific company with a name, address, services, people and history. When the facts disagree across sources — a different description on LinkedIn, an old address on a directory, a service name that changes between pages — the entity becomes harder to resolve and easier to confuse with a competitor.',
          'Brand entity optimization is the discipline of making those facts agree. It is unglamorous work with a disproportionate effect on brand search, knowledge panels and AI-generated descriptions.',
        ],
      },
      {
        heading: 'What we align',
        paragraphs: [
          'The work starts with an inventory of every place the business is described, then a canonical fact set that everything else is corrected against.',
        ],
        list: [
          'Canonical facts: legal name, trading name, description, services, locations, contact details and founding information.',
          'Named people: founder and leadership identities connected to the organisation through structured data and consistent profiles.',
          'Structured data: Organization markup with stable identifiers, sameAs profiles and service catalogue.',
          'Third-party profiles: directories, review platforms, trade bodies and partner pages corrected to match.',
          'Editorial corroboration: content and PR that repeats the same facts in different places.',
        ],
      },
      {
        heading: 'What can and cannot be promised',
        paragraphs: [
          'A knowledge panel is not something anyone can guarantee; Google decides when one appears. What we can do is make the underlying evidence unambiguous, which is the only lever that reliably helps. Accurate, consistent, corroborated facts are also exactly what AI systems need in order to describe a brand correctly.',
        ],
      },
    ],
    faqs: [
      ['Does this replace PR?', 'No. Entity work makes the facts consistent; PR creates the independent mentions that corroborate them. They work best together.'],
      ['What if we have operated under more than one trading name?', 'That is common and fixable. We document the relationship between legal name, former names and current brand, then make each source use the correct one rather than blending them.'],
      ['Can you fix a competitor being confused with us?', 'Partly. Clearer, better-corroborated facts reduce the chance of confusion. We cannot force a search engine to disambiguate, but consistent evidence is the lever that works.'],
    ],
    related: ['entity-seo', 'online-reputation-management', 'generative-engine-optimization'],
  },
  'chatgpt-search-visibility': {
    seoTitle: 'ChatGPT Search Visibility Services',
    seoDescription:
      'ChatGPT search visibility services: crawl access decisions, entity consistency, citation-ready content and a repeatable prompt panel to measure how ChatGPT describes your brand.',
    sections: [
      {
        heading: 'How brands appear in ChatGPT search',
        paragraphs: [
          'ChatGPT search retrieves live pages, then answers with citations. Whether your brand appears depends on two things: whether the crawler can reach and read your content, and whether your content contains something specific enough to be worth citing. A page that says a service is "transformative" gives a model nothing to quote. A page that explains exactly what happens, in what order, in how long, is quotable.',
          'The access question comes first and is a genuine business decision. Blocking AI crawlers protects content from being used to train models, but it also removes the brand from those answers. We explain the trade-off rather than assuming an answer.',
        ],
      },
      {
        heading: 'What the work involves',
        paragraphs: [
          'We treat ChatGPT visibility as a content and evidence problem with a measurement layer, not as a technical hack.',
        ],
        list: [
          'Access review: robots directives for OAI-SearchBot, GPTBot and related agents, matched to your stated policy.',
          'Citation-ready content: specific definitions, processes, timelines and comparison tables a model can lift accurately.',
          'Entity consistency: the same facts on your site and in the sources ChatGPT retrieves.',
          'Prompt panel: a fixed set of buyer questions recorded before and after changes so movement is visible.',
          'Accuracy review: checking whether the description of your business is correct, not just whether it appears.',
        ],
      },
      {
        heading: 'What we cannot control',
        paragraphs: [
          'OpenAI decides what its systems retrieve, how they summarise and which sources they cite. Answers vary between runs and between users. We report patterns across a stable panel and flag factual errors, but we do not promise inclusion, ranking or a particular description.',
        ],
      },
    ],
    faqs: [
      ['What does a ChatGPT visibility programme change in the first month?', 'A prompt-panel baseline, a crawl-access review with a written recommendation, and the first set of citation-ready edits to your highest-value pages. Measurement starts from that baseline, not from a screenshot.'],
      ['How often should ChatGPT visibility be checked?', 'Monthly for an active programme, quarterly for a trend. More frequent checks mostly measure the run-to-run variance of the model rather than real change.'],
      ['What if ChatGPT describes our business inaccurately?', 'We document the error, identify which retrieved source it likely came from, and correct owned pages and third-party profiles first. We cannot edit the model directly.'],
    ],
    related: ['ai-search-visibility', 'generative-engine-optimization', 'ai-brand-mention-monitoring'],
  },
  'lead-nurturing': {
    seoTitle: 'Lead Nurturing Services & Email Nurture Programmes',
    seoDescription:
      'Lead nurturing services that turn enquiries into qualified conversations: segmentation, nurture sequences, lead scoring, handoff rules and reporting on pipeline rather than opens.',
    sections: [
      {
        heading: 'Why most leads go cold',
        paragraphs: [
          'A lead that is not ready to buy today is not a bad lead. It is a timing problem. Most businesses treat every enquiry as ready now, send one follow-up, then move on — which wastes the majority of the demand they already paid to create. Lead nurturing exists to stay useful until the timing changes.',
          'The failure is usually structural rather than creative. There is no segmentation, so everyone gets the same sequence. There is no scoring, so sales cannot tell who is ready. There is no handoff rule, so a genuinely hot lead waits three days in a shared inbox.',
        ],
      },
      {
        heading: 'What a working nurture programme includes',
        paragraphs: [
          'We build the logic first, then the messages. Creative that ignores the lifecycle stage is just a newsletter.',
        ],
        list: [
          'Segmentation: by intent, source, company size, lifecycle stage or whatever actually predicts a sale for you.',
          'Sequence design: content matched to the objection at each stage, with a clear exit rule so people stop receiving irrelevant email.',
          'Lead scoring: behavioural and firmographic signals combined into a threshold that means something to sales.',
          'Handoff rules: who is notified, how fast, with what context attached.',
          'Reporting: qualified conversations and pipeline influenced, not open rates.',
        ],
      },
      {
        heading: 'How we avoid over-messaging',
        paragraphs: [
          'Frequency caps, suppression lists and journey exit rules are designed before launch, not after complaints. A person in three journeys at once is a common and entirely avoidable failure. We map overlap explicitly and set global caps so no contact receives more than an agreed number of messages in a period.',
        ],
      },
    ],
    faqs: [
      ['How is nurture measured?', 'Against qualified conversations and pipeline influenced, with cost per qualified lead where the data allows. Open rates are a diagnostic, not an outcome.'],
      ['How do you prevent over-messaging across overlapping sequences?', 'Frequency caps, suppression lists and journey exit rules are designed before launch. We map overlap explicitly so no contact sits inside several sequences receiving duplicate messages.'],
      ['Do we need a CRM to run nurture?', 'Not always. Simple sequences work from email and website events. A CRM becomes necessary when sales handoff, lifecycle stages or customer-level reporting are part of the goal.'],
    ],
    related: ['email-automation', 'marketing-automation', 'customer-journey-automation'],
  },
  'multi-location-seo': {
    seoTitle: 'Multi-Location Local SEO Services & Strategy',
    seoDescription:
      'Multi-location local SEO services for franchise, retail and service networks: location pages, Google Business Profile management, citations and location-level reporting.',
    sections: [
      {
        heading: 'What makes multi-location SEO different?',
        paragraphs: [
          'A single-location business mainly needs one well-optimised Google Business Profile and a clear local landing page. A network needs something different: governance. Every location must carry accurate hours, categories, services and contact details, while staying distinct enough to rank in its own market.',
          'The hard problems are usually organisational rather than technical. Head office controls the brand, but local teams know the customers. Nearby branches can compete for the same queries. A data error made once in a template is multiplied across every location. That is why a multi-location programme has to be designed as a system, not as a pile of separate local campaigns.',
        ],
      },
      {
        heading: 'How a multi-location SEO programme is built',
        paragraphs: [
          'We work from a single source of truth for location data, then build the website, profiles and reporting around it. The sequence is deliberate so fixes last.',
        ],
        list: [
          'Audit every location: address, location URL, Google Business Profile, core citations and current visibility.',
          'Fix the data foundation: naming, categories, hours, phone numbers, URLs and access permissions.',
          'Design a location page template with unique local content, internal links and LocalBusiness structured data.',
          'Run profile operations: photos, posts, Q&A, service lists and review responses at the right cadence.',
          'Report per location and per market, so new budget goes where it can convert.',
        ],
      },
      {
        heading: 'Who multi-location SEO fits',
        paragraphs: [
          'This service is built for franchise networks, retail chains, clinics and dental groups, real estate offices, hospitality groups and professional services firms with several offices. It also works for service-area businesses that cover multiple cities or regions without a storefront at every address.',
          'If you operate one location, the core Local SEO service is the better and simpler starting point. If you operate many, this programme coordinates the page architecture, profiles and reporting that a single-location process cannot scale to.',
        ],
      },
    ],
    faqs: [
      ['Do you need access to every Google Business Profile?', 'We can work with owner-level access through a business group or with manager access per profile. The first step is an access audit so no location is left unverified or controlled by a former agency.'],
      ['How long until changes show across a network?', 'Data corrections and profile fixes can appear within days. Location page rankings and review growth usually take weeks to months and vary by market competition.'],
    ],
    related: ['local-seo', 'google-business-profile', 'review-management'],
  },
  'voice-search-optimization': {
    seoTitle: 'Voice Search SEO Services & Optimization Agency',
    seoDescription:
      'Voice search SEO services: conversational query research, answer-first content, local profile accuracy and mobile speed for calls, bookings and visits.',
    summary:
      'Voice search optimization is the work of making a business easy for assistants such as Google, Siri and Alexa to read aloud as the answer to a spoken question. Cedar Click improves conversational query coverage, answer-first page structure, local profile accuracy and mobile speed for service businesses that depend on calls, bookings and visits.',
    lastReviewed: '2026-12-18',
    deliverables: [
      ['Conversational query map', 'A researched list of the full questions customers ask in this category and market, with intent, priority and the single page that should answer each one.'],
      ['Answer-first page edits', 'Question-led headings with direct 40–60 word answers and supporting detail, applied to the pages that already earn impressions rather than to new thin pages.'],
      ['Local entity & profile checklist', 'Google Business Profile accuracy, consistent hours and contact facts, location context on key pages and mobile conversion checks.'],
      ['Mobile experience fixes', 'Practical fixes to page speed, tap targets, readability and answer visibility on phones, where most voice and assistant queries are resolved.'],
      ['Question visibility record', 'A fixed panel of spoken questions recorded before and after changes, alongside Search Console query patterns and profile actions where access is available.'],
    ],
    sections: [
      {
        heading: 'Who this service is for',
        paragraphs: [
          'Voice search optimization fits service businesses where customers ask practical questions and act quickly: dental and medical clinics, home and trade services, restaurants and hospitality, professional practices, and multi-location networks. The common trigger is a simple mismatch — the business answers the question every day on the phone, but its website is written in keyword fragments and its opening hours live only on a map listing.',
          'You are a good fit if you already have a website with some organic impressions and want spoken-question visibility, local profile consistency and a faster mobile experience. If the site is brand new or not yet indexed, a technical SEO foundation is the better first engagement. If you run many branches, pair this with the multi-location SEO service so location pages and profiles are governed as one system.',
        ],
      },
      {
        heading: 'What voice search optimization covers in practice',
        paragraphs: [
          'Voice queries are longer, more conversational and often local. Assistants rarely read out a list of blue links; they select one concise answer from a featured snippet, a business profile, a structured answer block or another source they trust. The work therefore focuses on making the right answer easy to find, understand and repeat accurately.',
          'We deliberately avoid creating a separate page for every phrasing. Most spoken questions belong inside the strongest existing page, service page or location page, with the question written as a heading and a direct answer immediately below it.',
        ],
        list: [
          'Conversational query research drawn from sales calls, enquiry forms, support questions, Search Console and autocomplete.',
          'Question-to-URL mapping that assigns each valuable question to one page and flags genuine gaps.',
          'Answer-first editing: question-led headings, plain-language definitions, hours, locations, pricing approach and next steps.',
          'Local signals: accurate Google Business Profile facts, consistent contact details and useful location context on the page.',
          'Structured data that matches visible content, such as Organization, LocalBusiness and Service where it accurately describes the page.',
          'Mobile usability and speed checks on the pages that receive the most questions.',
        ],
      },
      {
        heading: 'How the implementation works',
        paragraphs: [
          'The engagement is a short, focused programme rather than an open-ended writing retainer. We work with your existing pages and your existing platform so fixes ship quickly and stay maintainable.',
        ],
        list: [
          'Step 1 — Baseline: review Search Console question-shaped queries, enquiry language, current snippets and profile facts for priority services and locations.',
          'Step 2 — Question map: group real questions by intent and map each one to a target URL, answer format and owner.',
          'Step 3 — Rewrite priority blocks: add question-led headings and direct answers, then keep supporting detail underneath for human readers.',
          'Step 4 — Fix local and technical signals: correct profile facts, internal links, mobile layout issues, slow images and inconsistent NAP details.',
          'Step 5 — Record and review: capture the fixed question panel before launch, re-check after four to six weeks and report what moved.',
        ],
      },
      {
        heading: 'Timeline and dependencies',
        paragraphs: [
          'Most single-market engagements run for four to eight weeks. Progress depends less on writing speed than on how quickly facts are approved and how much access your team can provide.',
        ],
        list: [
          'Weeks 1–2: baseline, question research and priority page selection.',
          'Weeks 2–4: answer-first edits, internal links and local profile corrections.',
          'Weeks 3–5: mobile experience fixes and structured data validation.',
          'Weeks 4–8: question-panel re-check and Search Console review.',
          'Dependencies: read access to Search Console and analytics, manager access to Google Business Profile for reviews, content approval from the business owner, and CMS editing access or developer support for template-level changes.',
        ],
      },
      {
        heading: 'What a sample deliverable looks like (illustrative)',
        paragraphs: [
          'The example below is an illustrative sample, not a client result. It shows how a question is mapped to a page and rewritten so an assistant can quote it accurately.',
        ],
        list: [
          'Question: “Where is the nearest [clinic] open on Saturday?”',
          'Target page: the location page for that branch, plus the matching Google Business Profile.',
          'Answer block: a 45-word direct answer naming the area, Saturday hours and the booking action, followed by parking, accessibility and a map link.',
          'Question-map row: query, intent class, current impressions, chosen URL, answer format, priority and owner.',
          'Acceptance check: hours on the page, the profile and the schema match exactly, and the page passes a mobile speed check.',
        ],
      },
      {
        heading: 'How we measure voice search work',
        paragraphs: [
          'Assistants do not report every spoken query, so we are explicit about what can and cannot be measured. We combine search demand, answer visibility and business actions into a small honest scorecard.',
        ],
        list: [
          'Question-shaped queries and landing-page impressions and clicks in Search Console, before and after changes.',
          'Presence in featured snippets, People Also Ask and direct-answer blocks for the fixed question panel, recorded on a schedule.',
          'Mobile Core Web Vitals and page experience on the priority URLs.',
          'Google Business Profile calls, direction requests and website clicks where the profile is connected.',
          'Enquiry, booking and call conversions where tracking exists — never estimated when it does not.',
        ],
      },
      {
        heading: 'Limitations and realistic expectations',
        paragraphs: [
          'Nobody can guarantee that a specific assistant will read your page aloud. Assistant platforms choose their own sources, vary by device, location and personalisation, and change their results frequently.',
          'Spoken queries are still a smaller share of search than typed queries, and direct voice attribution is limited. Expect to see movement first in question-led organic impressions, snippet visibility and local profile actions; broader organic and enquiry changes usually take two to four months and depend on competition, authority and the quality of the underlying offer.',
        ],
      },
    ],
    faqs: [
      ['How do you research spoken queries?', 'We start with real language from sales calls, enquiry forms, support questions and on-site search, then layer Search Console question queries, People Also Ask and autocomplete. Each valuable question is logged with intent, priority and the one page that should answer it.'],
      ['Will this work for AI assistants as well as voice devices?', 'Mostly yes. Voice assistants and AI answer systems both reward clear questions, concise answers, accurate business facts and fast mobile pages. The same edits strengthen your presence in both.'],
      ['Do we need to rewrite our whole website?', 'No. We prioritise the pages that already receive impressions or enquiries and fix the answer blocks, local facts and mobile experience there first. A full rewrite is rarely necessary and often slower to pay back.'],
      ['What access do you need from us?', 'Read access to Search Console and analytics, manager access to Google Business Profile for fact checks, and editing access to your CMS or a developer contact for template changes. Approval of facts and hours stays with your team.'],
      ['How is the work priced?', 'Engagements are scoped after a short diagnostic. A single-market programme is usually a fixed-scope sprint; multi-location work is phased by location tier. There is no public price list because scope and competition change the work required.'],
      ['Can you work with our developer or current SEO agency?', 'Yes. We can ship the content and answer blocks ourselves, provide developer-ready requirements for template changes, or work alongside an existing agency while owning the conversational visibility workstream.'],
    ],
    sources: [
      { label: 'Google Search Central: AI features and your website', href: 'https://developers.google.com/search/docs/appearance/ai-features' },
      { label: 'Google Business Profile Help: Improve local ranking', href: 'https://support.google.com/business/answer/7091' },
      { label: 'web.dev: Core Web Vitals', href: 'https://web.dev/articles/vitals' },
    ],
    cta: {
      title: 'Make your business the spoken answer.',
      description: 'Send us the questions customers call about most and the locations that matter. We will tell you which pages to fix first and what a focused voice search sprint would cover.',
      label: 'Request a voice search consultation',
    },
    related: ['answer-engine-optimization', 'featured-snippet-optimization', 'people-also-ask-optimization', 'local-seo'],
  },
  'google-ai-overviews-optimization': {
    seoTitle: 'AI Overviews SEO Services & Google AI Optimization',
    seoDescription:
      'AI Overviews SEO services: query fan-out mapping, answer-first pages, entity clarity, accurate schema and a prompt panel to measure Google AI visibility.',
    summary:
      'Google AI Overviews optimization is the work of making existing pages clear, well-evidenced and easy for Google to select as a source in AI-generated search summaries. Cedar Click maps the questions behind your priority queries, restructures pages around direct answers and verifiable facts, and measures visibility with a fixed prompt panel — without promising placement Google controls.',
    lastReviewed: '2026-12-18',
    deliverables: [
      ['AI Overviews opportunity audit', 'Priority pages scored on current impressions, answer extractability, evidence quality, entity clarity and how competitors are being summarised alongside them.'],
      ['Query fan-out map', 'For each priority query, the related sub-questions, comparisons and steps a buyer is likely to ask next, mapped to the page sections that should answer them.'],
      ['Answer-first page restructuring', 'Concise definitions, conclusions and decision criteria placed near the top of the page, with supporting detail, examples and transparent evidence underneath.'],
      ['Entity and attribution fixes', 'Consistent organisation facts, author and reviewer details, publication and update dates, and internal links that clarify who is responsible for the content.'],
      ['Accurate structured data', 'Service, Organization, Article and Breadcrumb markup that matches visible content. FAQPage markup is only used where guidelines make it eligible; we do not add speculative AI markup.'],
      ['AI visibility measurement panel', 'A recorded baseline of buyer prompts, whether the site is mentioned or cited, accuracy of the description and which competitor sources appear instead.'],
    ],
    sections: [
      {
        heading: 'Who AI Overviews work is for',
        paragraphs: [
          'This engagement suits teams that already earn organic impressions on question-led, comparison or commercial queries and want to improve their odds of being referenced in Google’s AI-generated summaries. Typical clients are B2B and SaaS teams, professional and local service businesses, ecommerce brands with strong category content, and content-led sites whose pages answer practical buyer questions.',
          'The common problem is not a lack of content. It is that pages bury the answer, support claims with vague language, mix author and company information inconsistently, or cover only the head query without the follow-up questions generated summaries pull together. If your site is not yet indexed or has thin pages with no real expertise behind them, fix technical foundations and core content first — AI summaries draw from pages Google already indexes and ranks.',
        ],
      },
      {
        heading: 'What AI Overviews optimization covers',
        paragraphs: [
          'AI Overviews are built from pages Google already indexes and ranks, combined into a summary that may cite several sources and address related sub-questions. There is no separate AI switch or special ranking markup. The work is traditional SEO with sharper emphasis on clarity, evidence, structure and entity consistency.',
        ],
        list: [
          'Page selection: prioritise URLs with existing impressions, rankings and topical authority rather than publishing new thin content.',
          'Answer-first structure: a plain definition or conclusion in the first 40–60 words beneath a clear heading, followed by context and depth.',
          'Query fan-out coverage: sub-questions, comparisons, costs, timelines and trade-offs grouped into scannable sections.',
          'Evidence and freshness: specific examples, criteria, dates, named review and links to primary sources instead of unsupported superlatives.',
          'Entity clarity: consistent business name, services, locations, author identity, reviewer and date signals across the page and site.',
          'Structured data that describes the visible page accurately; no invented “AI ranking” markup or ineligible rich-result schema.',
          'Internal links to supporting guides, resources and services that reinforce the topic relationship.',
          'A fixed measurement panel so changes are judged on patterns, not one screenshot.',
        ],
      },
      {
        heading: 'How the implementation works',
        paragraphs: [
          'We make targeted edits to pages that already have a chance of selection, then verify the result against a stable measurement panel. Most engagements can be delivered without changing your CMS templates; where a template change helps every page, we supply developer-ready requirements.',
        ],
        list: [
          'Step 1 — Baseline: review Search Console queries and pages, current AI Overview presence for a fixed prompt panel, and competitor sources cited.',
          'Step 2 — Map fan-out: for each priority query, list the related questions and decide which page or section should own each answer.',
          'Step 3 — Restructure content: rewrite intros and headings, add direct answers, tables, criteria and evidence, and remove claims that cannot be supported.',
          'Step 4 — Strengthen entity and technical signals: author/reviewer attribution, dates, Organization and Service schema, internal links and page speed.',
          'Step 5 — Re-measure: repeat the prompt panel after four to eight weeks, compare with Search Console and report what changed and what did not.',
        ],
      },
      {
        heading: 'Timeline and dependencies',
        paragraphs: [
          'A typical content-led engagement runs for six to ten weeks, with measurement continuing afterwards. Results are rarely visible in days because Google must recrawl, re-evaluate and test pages.',
        ],
        list: [
          'Weeks 1–2: audit, page prioritisation and prompt-panel baseline.',
          'Weeks 2–3: query fan-out map and content briefs approved by a subject-matter reviewer.',
          'Weeks 3–6: page edits, entity fixes and structured data implementation.',
          'Weeks 6–10: verification, re-measurement and next-wave recommendations.',
          'Dependencies: Search Console read access, a content editor or CMS access, a subject-matter expert for fact checks, and approval of any claim that could be considered commercial. No Google account access is required for public AI Overview testing.',
        ],
      },
      {
        heading: 'What a sample deliverable looks like (illustrative)',
        paragraphs: [
          'The sample below is illustrative and uses a hypothetical B2B service page. It is not a client result or a prediction of AI Overview placement.',
        ],
        list: [
          'Fan-out map row: head query “how much does a [service] cost” → sub-questions on cost drivers, typical engagement models, what changes the price and how to compare quotes.',
          'Page block: question-led H2 “How much does [service] cost?” followed by a 45-word direct answer, a short table of engagement shapes and a clear note that pricing is scoped after diagnosis.',
          'Evidence edit: replace “industry-leading” with specific scope, process, timeline ranges and named review responsibility.',
          'Prompt-panel row: platform, date, prompt, brand mentioned yes/no, description accuracy, owned URL cited, competitors cited and notes.',
          'Measurement report: mention rate, citation rate and accuracy rate by prompt group, with an explicit note that no placement is guaranteed.',
        ],
      },
      {
        heading: 'How AI Overview visibility is measured',
        paragraphs: [
          'Google does not provide a complete report of every AI Overview source. We combine a documented prompt panel with first-party search data so the report is useful and honest about its limits.',
        ],
        list: [
          'A fixed panel of 20–40 buyer prompts run on a schedule in a consistent location, language and signed-out state.',
          'For each run: whether the brand or site is mentioned, whether your URL is cited, whether the description is accurate, and which competitors and third-party sources appear.',
          'Search Console impressions, clicks and position for the target URL and query set, including any AI-feature filter where the interface exposes it.',
          'Organic conversions or enquiries from target pages where analytics is connected.',
          'No estimates are filled in when a metric is unavailable; the report states the gap.',
        ],
      },
      {
        heading: 'Limitations and realistic expectations',
        paragraphs: [
          'Google decides when an AI Overview appears, which sources it cites and how it describes a business. Nobody can guarantee inclusion, placement or a particular citation, and there is no special markup that forces it. AI answers also vary between users, locations and runs.',
          'Improving eligibility can change visibility without guaranteeing more clicks — AI summaries can answer a question on the page and reduce the need to visit. We report both visibility and traffic so you can judge the net effect. Changes to AI visibility often take four to twelve weeks to show as a pattern, and competitors are optimising for the same queries at the same time.',
        ],
      },
    ],
    faqs: [
      ['How do you measure visibility in Google’s generated summaries?', 'We record a fixed panel of buyer prompts across a consistent location, language and signed-out state, noting mentions, citations, accuracy and competitor sources. That panel is read alongside Search Console query data and organic conversions so conclusions rest on patterns rather than a single screenshot.'],
      ['Will AI summaries take clicks away from our pages?', 'Sometimes. When a generated summary answers a question completely, fewer people need to click through. We measure both visibility and clicks so you can see whether the trade-off is acceptable for that topic, and prioritise pages where the click still leads to a commercial action.'],
      ['What content changes help most?', 'Clear answer-first intros, question-led headings that mirror how buyers ask, specific criteria and evidence, accurate dates and attribution, and coverage of the related sub-questions a summary is likely to address. Removing vague marketing claims often helps more than adding volume.'],
      ['Do you need access to our Google account or Search Console?', 'Read access to Search Console helps because it shows real queries and pages. We do not need access to a Google account to check public AI Overviews. If you want first-party conversion data included, read access to analytics is useful too.'],
      ['How long before changes appear?', 'Google must recrawl and re-evaluate the page, and AI summaries are assembled dynamically. Expect to review a meaningful pattern after four to eight weeks, with larger shifts over a quarter. A single day’s result tells you very little.'],
      ['Why can nobody promise an AI citation?', 'Because the model and retrieval systems are controlled by the platform, vary between users and change frequently. What an agency can control is the clarity, accuracy, structure and corroboration of the evidence available to those systems.'],
    ],
    sources: [
      { label: 'Google Search Central: AI features and your website', href: 'https://developers.google.com/search/docs/appearance/ai-features' },
      { label: 'Google Search Central: Creating helpful, reliable, people-first content', href: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' },
      { label: 'Google Search Central: Structured data introduction', href: 'https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data' },
    ],
    cta: {
      title: 'Make your best pages easier to cite.',
      description: 'Send us the pages that already earn impressions and the questions buyers ask. We will show you what is blocking clarity and what a focused AI Overviews engagement would cover.',
      label: 'Request an AI visibility consultation',
    },
    related: ['ai-search-content-optimization', 'generative-engine-optimization', 'answer-engine-optimization', 'ai-answer-visibility-audit'],
  },
  'website-migration-seo': {
    seoTitle: 'SEO Website Migration Services & Consultant',
    seoDescription:
      'SEO website migration services: baseline capture, URL mapping, redirect QA, pre-launch checks and post-launch indexation monitoring.',
    summary:
      'SEO website migration is the planning and verification work that protects existing search visibility when a site changes platform, domain, URL structure or templates. Cedar Click acts as the migration SEO consultant alongside your build team: capturing the baseline, mapping every valuable URL, testing redirects before launch and monitoring indexation and traffic afterwards.',
    lastReviewed: '2026-12-18',
    deliverables: [
      ['Migration baseline pack', 'Exports of current indexed URLs, Search Console performance, organic landing pages, conversions and backlink targets captured before any staging work begins.'],
      ['URL inventory and redirect map', 'A workbook assigning every valuable old URL one new destination, with redirect type, owner, status and an explicit decision for intentionally retired pages.'],
      ['Developer-ready redirect specification', 'Server or platform redirect rules, edge cases for trailing slashes, parameters and pagination, and acceptance criteria your developers can implement and test.'],
      ['Pre-launch QA report', 'A staging checklist covering robots, noindex, canonicals, sitemaps, rendering, structured data, internal links, analytics, forms and sampled redirect tests.'],
      ['Launch runbook and day-one checks', 'A sequenced launch-day checklist with spot-check URLs, smoke tests and rollback triggers so nothing critical is missed during a busy release.'],
      ['Post-launch monitoring report', 'Weeks of index coverage, 404s, redirect chains, priority query and landing-page comparisons, with fixes logged and a closeout summary.'],
    ],
    sections: [
      {
        heading: 'Who needs an SEO migration consultant',
        paragraphs: [
          'This service is for businesses moving a site that already earns organic visibility or leads: a replatform to Shopify, WordPress, Webflow or a headless build; a redesign that changes templates and URLs; a domain or brand-name change; or a consolidation of several websites into one. The common risk is that the migration is treated as a technical release, while the signals search engines already trust — URLs, internal links, backlinks, content and crawl behaviour — are changed as a side effect.',
          'You are a strong fit if you have a marketing lead or in-house SEO coordinating an external development agency and want a senior migration specialist to own search requirements, QA and post-launch monitoring. If you are launching a brand-new website with no existing search equity, a technical SEO audit and launch checklist are a better starting point than a migration engagement. If your build team needs someone to implement the site as well as protect it, we can scope web development separately.',
        ],
      },
      {
        heading: 'What the migration engagement covers',
        paragraphs: [
          'We work with your developers or platform partner rather than around them. Our role is to make search requirements explicit before decisions are locked, test that they were implemented correctly, and stay close during the weeks after launch when small errors become expensive.',
        ],
        list: [
          'Baseline capture: crawl, Search Console, analytics, conversion and backlink exports stored with the launch date.',
          'URL architecture review: taxonomy, URL patterns, parameters, pagination and redirect feasibility before build.',
          'URL inventory and mapping: one old URL to one closest equivalent new URL, with prioritised tiers by traffic, links and revenue.',
          'Redirect rules and QA: 301/308 rules at server or platform level, tested for single-hop resolution and no loops or chains.',
          'Content parity and template checks: titles, headings, copy, images, structured data and internal links on representative templates.',
          'Tracking continuity: analytics, tag manager, consent, forms and ecommerce events tested in staging and on launch day.',
          'Post-launch monitoring: index coverage, crawl errors, 404s, redirect chains, priority rankings and conversion comparison.',
        ],
      },
      {
        heading: 'How our migration methodology works',
        paragraphs: [
          'The method is deliberately boring. Most migration failures come from skipped basics and poor handovers, so every phase produces a written artefact with an owner and an acceptance check.',
        ],
        list: [
          'Phase 1 — Discover and baseline: access review, current-site crawl, performance and backlink exports, stakeholder risks and launch date.',
          'Phase 2 — Design the mapping: build the URL inventory, classify pages by value, agree redirect logic and flag content that should be merged or retired.',
          'Phase 3 — Pre-launch QA: test staging against the checklist, log defects with severity and evidence, retest before sign-off.',
          'Phase 4 — Launch support: run the launch runbook, spot-check key templates and redirects, confirm robots, canonicals and analytics.',
          'Phase 5 — Post-launch watch: monitor leading indicators for weeks, fix issues in priority order and deliver a closeout report.',
        ],
      },
      {
        heading: 'Timeline and dependencies',
        paragraphs: [
          'Most migrations run for four to eight weeks of SEO work around the build schedule, plus four to eight weeks of light post-launch monitoring. Large catalogues or multi-market moves need more time for URL mapping and QA.',
        ],
        list: [
          'Weeks 1–2: baseline capture, access checks and URL architecture review.',
          'Weeks 2–4: URL mapping workbook, redirect specification and content-retirement decisions.',
          'Weeks 4–6: staging QA, defect retesting and launch runbook preparation.',
          'Launch week: final smoke tests, launch support and day-one monitoring.',
          'Weeks 1–8 after launch: indexation and traffic monitoring, fixes and closeout report.',
          'Dependencies: a staging environment close to production, the platform’s redirect capabilities, developer availability for fixes, Search Console and analytics access, and a clear content freeze window.',
        ],
      },
      {
        heading: 'What a sample deliverable looks like (illustrative)',
        paragraphs: [
          'The rows below are illustrative examples, not a client migration. They show the level of specificity a redirect map and QA log should carry before launch.',
        ],
        list: [
          'Map row: /old-products/blue-widget → /products/blue-widget with a 301, owner “platform”, status “mapped”, priority high.',
          'Map row: /old-blog/category/tips → /blog with a 301 only after confirming no individual posts remain live; otherwise map each post.',
          'Retired page: /promo/summer-2023 → 410 Gone, recorded on the expected-404 list with the reason.',
          'QA defect: staging X-Robots-Tag noindex present on the production build; severity critical; fixed and retested before sign-off.',
          'Launch check: 25 sampled redirects return a single 301 to a 200 page; sitemap submitted; no tracking scripts missing.',
        ],
      },
      {
        heading: 'How migration success is measured',
        paragraphs: [
          'We agree the measurement plan before launch and compare like-for-like periods, because search data is noisy and seasonality can hide or exaggerate a change. The aim is to detect real problems early and separate migration effects from normal fluctuation.',
        ],
        list: [
          'Technical: indexed URL count, crawl errors, 404 volume, redirect chains and sitemap status.',
          'Visibility: impressions, clicks and average position for the priority URL and query set, compared with the pre-launch baseline.',
          'Traffic quality: organic landing-page sessions and conversion rate compared by page tier.',
          'Business outcomes: enquiries, orders or bookings from organic, where analytics and CRM data allow.',
          'Reporting note: a single week of fluctuation is not a verdict; we report trends and annotate external factors such as seasonality or paid-media changes.',
        ],
      },
      {
        heading: 'Limitations and realistic expectations',
        paragraphs: [
          'No agency can guarantee zero traffic loss or a fixed recovery date. Search engines decide how quickly they recrawl a new site, how they process redirects and how much visibility carries over. A careful migration reduces avoidable risk; it cannot control the search engine.',
          'We also cannot fix a development platform that does not support server-level redirects, or make a launch safe if critical content is missing. Where we see those risks, we flag them in writing before launch. Our role is advisory and QA unless web development is separately scoped.',
        ],
      },
    ],
    faqs: [
      ['Do we need to redirect every old URL?', 'Every URL that earns impressions, links, internal links or conversions needs an explicit decision: keep, redirect to a close equivalent or retire. Low-value URLs can be left to 404 if nothing useful points to them, but they should be recorded so expected 404s are not mistaken for failures.'],
      ['Should we use 301 or 308 redirects?', 'Use 301 for permanent moves in almost every case. A 308 also preserves the HTTP method, which matters for some APIs or form endpoints but is rarely necessary for normal page moves. Avoid temporary 302s for a permanent migration unless the move is genuinely temporary.'],
      ['Can you review the redirect map our developers built?', 'Yes. Reviewing and stress-testing an existing mapping is a common starting point, including checking for chains, loops, redirects to the homepage, unmapped high-value URLs and incorrect status codes.'],
      ['What should we freeze during launch week?', 'Pause major content rewrites, campaign URL changes and unrelated releases while the migration is being verified. Freezing the site structure for a few days makes it much easier to tell whether a change came from the migration or from something else.'],
      ['How do you handle a traffic dip after launch?', 'We check the leading indicators first: indexation, robots and noindex tags, redirect status codes, 404 volume, rendering and analytics. If nothing technical is broken, we monitor against the baseline and avoid panicked changes that make measurement harder.'],
      ['Can you also build the new website?', 'We can advise and work alongside your existing developer, or scope a build through our web development practice. Keeping the SEO QA independent of the build is often useful even when the same company does both.'],
    ],
    sources: [
      { label: 'Google Search Central: Site moves with URL changes', href: 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes' },
      { label: 'Google Search Central: Redirects and search', href: 'https://developers.google.com/search/docs/crawling-indexing/301-redirects' },
      { label: 'Google Search Console Help: Change of address', href: 'https://support.google.com/webmasters/answer/9370220' },
    ],
    cta: {
      title: 'Protect your search equity before launch.',
      description: 'Tell us the platform, the launch date and what your build team has planned. We will tell you where the migration risks are and what an SEO migration engagement would cover.',
      label: 'Request a migration consultation',
    },
    related: ['technical-seo', 'seo-audit', 'web-development', 'seo'],
  },
  'local-seo': {
    seoTitle: 'Local SEO Services & Google Business Profile',
    seoDescription:
      'Local SEO services for single and multi-location businesses: Google Business Profile optimisation, local landing pages, citations, reviews and local reporting.',
    sections: [
      {
        heading: 'What local SEO covers',
        paragraphs: [
          'Local SEO improves how a business appears for searches with local intent: “near me” queries, service plus city searches, map results and questions about hours, areas served and availability. The main levers are the Google Business Profile, the location page on your website, consistent citations and genuine reviews.',
          'Search engines also look at how clearly the site connects a service to a place. A strong local programme therefore improves both map visibility and the ordinary organic results below the map.',
        ],
      },
      {
        heading: 'Single location or many',
        paragraphs: [
          'For a single location, the work is focused: profile accuracy, one strong local page, category and service terms, review flow and mobile conversion. For businesses with several branches, the challenge changes to governance, templates and location-level reporting.',
        ],
        list: [
          'Google Business Profile setup, categories, services, photos, Q&A and posts.',
          'Location and service-area pages with unique local proof — not city templates with the name swapped.',
          'Citation clean-up and consistent name, address and phone details across core directories.',
          'A review request process that follows platform rules and produces usable, specific responses.',
          'Conversion tracking for calls, direction requests, form fills and bookings where available.',
        ],
      },
    ],
    faqs: [
      ['When should we move from local SEO to multi-location SEO?', 'When you have more than one physical location or service area that needs its own visibility and reporting. Multi-location SEO adds governance, scalable page architecture and per-location measurement.'],
      ['Do you guarantee map pack rankings?', 'No. Local results depend on proximity, competition, profile signals and search engine decisions. We improve the controllable factors and report progress against a clear baseline.'],
    ],
    related: ['multi-location-seo', 'google-business-profile', 'review-management'],
  },
  'landing-page-design': {
    seoTitle: 'Landing Page Design Services for Campaigns & Leads',
    seoDescription:
      'Landing page design services for paid campaigns, launches and lead generation: message-led design, mobile-first builds, form and tracking setup, and A/B test plans.',
    sections: [
      {
        heading: 'What a landing page design engagement includes',
        paragraphs: [
          'A landing page has one job: turn a specific visitor into a specific action. That makes it different from a website page. We design around the traffic source, the promise in the ad or email, the objections a buyer brings and the single next step you want them to take.',
          'Projects usually run from one to three weeks. We can work with your copy team, supply the copy ourselves or edit existing messaging so design and message are decided together.',
        ],
      },
      {
        heading: 'What makes a landing page convert',
        paragraphs: [
          'Most conversion gains come from clarity and relevance before visual polish. The page should confirm within seconds that the visitor is in the right place, then remove friction from the action.',
        ],
        list: [
          'Message match: the headline continues the promise of the ad, email or link that brought the visitor.',
          'A clear proof path: specific facts, process detail, honest references or guarantees you can actually support.',
          'One primary action, with the form kept as short as qualification allows.',
          'Mobile-first layout, fast-loading images and readable typography.',
          'Tracking and a first test plan defined before launch, not after.',
        ],
      },
      {
        heading: 'Built to be tested',
        paragraphs: [
          'We set up conversion events, form routing and UTM handling from day one, then propose the first meaningful A/B test based on the biggest uncertainty in the offer. If traffic is too low for a reliable test, we say so and prioritise qualitative improvements instead of pretending a small sample proves a winner.',
        ],
      },
    ],
    faqs: [
      ['Do you write the landing page copy?', 'Yes, when you want us to. Conversion copywriting can be included so the headline, proof, objections and call to action are designed as one piece.'],
      ['Can you build the page in our CMS?', 'We can build in Next.js, Webflow, WordPress, Shopify or your existing landing page platform, or hand over a production-ready design for your developers.'],
      ['How do you measure landing page success?', 'Against the conversion the page exists for: qualified leads, bookings, sign-ups or sales. We define the event and the baseline before launch.'],
    ],
    related: ['conversion-rate-optimization', 'ab-testing', 'conversion-copywriting'],
  },
  'shopify-seo': {
    seoTitle: 'Shopify SEO Services for Stores & Collections',
    seoDescription:
      'Shopify SEO services for stores and collections: catalogue architecture, faceted navigation rules, product schema and technical fixes for Shopify and Plus.',
    summary:
      'Shopify SEO is the work of helping product, collection and content pages rank for the searches shoppers use before they reach a marketplace. Cedar Click fixes catalogue architecture and filter indexation, improves high-revenue collection and product templates, adds accurate product structured data and measures organic revenue — not just sessions.',
    lastReviewed: '2026-12-18',
    deliverables: [
      ['Shopify technical audit', 'Collection and filter URL rules, canonicals, sitemaps, theme and app performance, structured data, out-of-stock handling and redirect review.'],
      ['Catalogue architecture plan', 'Collection hierarchy, internal linking and faceted navigation decisions that stop filters and variants competing with core category pages.'],
      ['Collection and product content briefs', 'Prioritised templates and copy for the revenue pages that can move: answer-first collection intros, buying criteria, FAQs and product copy guidance.'],
      ['Product and breadcrumb structured data', 'Accurate Product, Offer, BreadcrumbList and Organization markup matched to visible prices, availability and reviews where present.'],
      ['Theme performance recommendations', 'App, script, image and font findings ranked by impact, with developer-ready tickets where Liquid or theme changes are needed.'],
      ['Organic revenue reporting', 'Non-branded organic sessions, impressions, clicks, conversion rate and revenue by collection and product tier, with branded demand reported separately.'],
    ],
    sections: [
      {
        heading: 'Who Shopify SEO is for',
        paragraphs: [
          'This service is built for direct-to-consumer brands and retailers on Shopify or Shopify Plus, including stores with hundreds or thousands of SKUs and teams considering a headless build. The usual triggers are organic revenue stalling while paid costs rise, collection pages failing to rank for category searches, filter URLs multiplying, product descriptions inherited from suppliers, or a theme slowed down by apps and scripts.',
          'It fits teams with a real catalogue and a website they control. If you are pre-launch with no products or traffic, a launch-focused technical setup is a better starting point. If you are moving to Shopify from another platform, pair this with the website migration SEO service so redirects and existing search equity are protected during the move. If you sell mostly through marketplaces and want a first-party store to win branded and long-tail searches, the priority is collection architecture and product content.',
        ],
      },
      {
        heading: 'What the engagement covers',
        paragraphs: [
          'Shopify’s defaults are good for launching a store and weak for scaling a search footprint. Most gains come from fixing the architecture and templates that affect hundreds of URLs, then improving the highest-revenue pages with genuine buying information.',
        ],
        list: [
          'Architecture: collection hierarchy, navigation, internal linking from blog and buying guides to commercial collections, and product-type groupings.',
          'Faceted navigation: explicit index, canonical or robots rules for filter and sort combinations so search engines crawl the useful pages only.',
          'Collection pages: descriptive H1s, answer-first intros, subcategory links, buying criteria, FAQs that answer real shopper questions and contextual links to top products.',
          'Product pages: unique titles and descriptions for priority products, image alt text and file naming, variant handling, out-of-stock policy and related-product links.',
          'Technical Shopify: URL structure and redirects, canonicals, XML sitemap behaviour, duplicate content, product and breadcrumb schema, and search/filter templates.',
          'Performance: theme, app and third-party script audit, image delivery and font loading, with changes prioritised by impact and implementation owner.',
          'Content: blog and guide clusters tied to commercial collections, written for the questions shoppers ask before buying.',
          'Measurement: Search Console and Shopify/GA4 revenue reporting by collection and product tier, not just overall sessions.',
        ],
      },
      {
        heading: 'How the implementation works',
        paragraphs: [
          'We work inside or alongside your Shopify setup without requiring a full replatform. Where a fix needs theme code, we either provide developer-ready tickets or coordinate with your Shopify developer.',
        ],
        list: [
          'Step 1 — Audit and data pull: crawl the store, review Search Console, analytics, Shopify collections/products and theme/apps.',
          'Step 2 — Prioritise by revenue and demand: segment collections and products by revenue, organic demand, margin and competition.',
          'Step 3 — Fix templates and technical rules: faceted URLs, canonicals, schema, internal links and performance items first.',
          'Step 4 — Rewrite priority pages: collection intros, buying guides, product copy and FAQ sections for the top tiers.',
          'Step 5 — QA and release checks: test template changes, structured data, redirects and indexation before and after release.',
          'Step 6 — Measure and iterate: review non-branded organic revenue, query coverage and page performance; expand to the next tier.',
        ],
      },
      {
        heading: 'Timeline and dependencies',
        paragraphs: [
          'A focused Shopify engagement typically runs for eight to twelve weeks, with the biggest technical gains in the first month and content and authority compounding afterwards. Large catalogues are phased by priority tier.',
        ],
        list: [
          'Weeks 1–2: audit, data pull and priority tiers.',
          'Weeks 2–5: faceted navigation rules, template fixes, schema and internal linking.',
          'Weeks 3–10: collection, product and buying-guide content for priority tiers.',
          'Weeks 8–16: measurement review and next-tier roadmap.',
          'Dependencies: collaborator or admin access to Shopify (or a duplicated theme for testing), your theme developer for Liquid changes, Search Console and analytics access, and product/merchandising input on margins, stock and buying criteria.',
        ],
      },
      {
        heading: 'What a sample deliverable looks like (illustrative)',
        paragraphs: [
          'The example below is illustrative, not a client result. It shows the level of specificity in a collection brief and faceted-navigation decision table.',
        ],
        list: [
          'Collection brief: H1 “Waterproof Hiking Jackets”, a 70-word answer-first intro explaining who the range suits and how to choose, three subcategory links, a size and waterproof-rating table, and four shopper FAQs.',
          'Facet decision table: /collections/jackets?filter.color=green → canonical to the base collection with no indexable internal links; /collections/jackets/waterproof → unique indexable collection because it matches a distinct search intent.',
          'Product content template: unique first paragraph with use case and key specs, bullet specifications, care and sizing notes, image alt-text rules and internal links to complementary collections.',
          'Schema check: Product with offers, price, availability and currency matching visible content; BreadcrumbList matching the visible path.',
          'Release QA: sample URLs return 200, canonical tags correct, structured data validates, no new app scripts blocking rendering.',
        ],
      },
      {
        heading: 'How Shopify SEO is measured',
        paragraphs: [
          'Organic sessions are a diagnostic; revenue and qualified orders are the outcome. We set the baseline before changes and separate branded from non-branded demand so brand loyalty does not hide acquisition performance.',
        ],
        list: [
          'Non-branded organic sessions, impressions and clicks for priority collections and products.',
          'Organic conversion rate and revenue by collection and product tier, using Shopify analytics or GA4 where properly configured.',
          'Index coverage and counts of indexable collection and product URLs.',
          'Average position and CTR for priority category queries, used as diagnostics rather than headline claims.',
          'Core Web Vitals and template performance before and after theme changes.',
          'Reporting note: consent settings, analytics gaps and attribution differences between Shopify and GA4 are stated explicitly rather than estimated away.',
        ],
      },
      {
        heading: 'Limitations and realistic expectations',
        paragraphs: [
          'No Shopify SEO engagement can guarantee rankings, revenue or a fixed timeline. Results depend on catalogue competitiveness, brand demand, pricing, reviews, product quality and how quickly theme changes can ship. Shopify also has platform constraints: some URL and template changes require theme development or apps, and app changes can bring their own performance costs.',
          'Content gains are strongest where there is genuine demand and a real point of difference; rewriting thousands of near-identical products will not create demand that does not exist. Expect technical improvements within weeks, content and collection visibility over two to four months, and authority compounding over six months or more.',
        ],
      },
    ],
    faqs: [
      ['How do you handle faceted and filter URLs?', 'We classify each filter combination by shopper intent. Combinations with real search demand can become unique indexable landing pages; the rest are kept crawlable but consolidated with canonical or robots rules so they do not compete with core collections or waste crawl budget.'],
      ['Can you change product and collection URLs safely?', 'Yes, where a change is clearly justified, such as a badly structured handle or a collection consolidation. Every change needs a one-to-one 301 redirect, updated internal links and a post-release check. We avoid URL churn for cosmetic reasons because it adds risk and little value.'],
      ['Can you coordinate with our theme developer?', 'Yes. We provide developer-ready tickets with acceptance criteria for Liquid or theme changes, join planning calls where useful and verify the fix in production after release. Your developer remains responsible for the code change unless separately scoped.'],
      ['What about product schema and rich results?', 'We implement or correct Product, Offer, BreadcrumbList and Organization markup so it matches visible prices, availability and content. Rich results depend on Google’s eligibility rules and merchant programmes; valid schema improves understanding but does not guarantee a specific display.'],
      ['How do you prioritise a large product catalogue?', 'We rank collections and products by revenue, margin, organic demand and competition, then improve the templates and pages in the top tiers first. Long-tail products get a clean, structured template with quality control rather than unreviewed mass-generated copy.'],
      ['Do you need admin access to our store?', 'Collaborator access with theme and analytics permissions is usually enough for auditing and content work. We avoid requesting full owner access by default and document what access is needed and why.'],
    ],
    sources: [
      { label: 'Shopify Help: Search engine optimization', href: 'https://help.shopify.com/en/manual/online-store/discover/seo' },
      { label: 'Google Search Central: Product structured data', href: 'https://developers.google.com/search/docs/appearance/structured-data/product' },
      { label: 'web.dev: Core Web Vitals', href: 'https://web.dev/articles/vitals' },
    ],
    cta: {
      title: 'Make your Shopify catalogue rank beyond the brand name.',
      description: 'Share the store URL and the collections that matter most. We will tell you where the architecture is leaking demand and what we would fix first.',
      label: 'Request a Shopify SEO consultation',
    },
    related: ['ecommerce-seo', 'shopify-development', 'conversion-rate-optimization', 'website-migration-seo'],
  },
  'linkedin-branding': {
    seoTitle: 'LinkedIn Personal Branding Services',
    seoDescription:
      'LinkedIn personal branding services: profile positioning, expert content pillars, ghostwriting with approval and engagement routines for senior leaders.',
    summary:
      'LinkedIn personal branding is the work of making a founder, consultant or senior operator easy to find, easy to trust and clear about who they help. Cedar Click rewrites the profile as a focused landing page, builds content pillars from real expertise, drafts posts in your voice for your approval and sets an engagement routine that fits a busy schedule.',
    lastReviewed: '2026-12-18',
    deliverables: [
      ['Profile audit and rewrite', 'Headline, About section, featured links, experience and banner guidance rewritten around one clear buyer problem and credible proof you can actually support.'],
      ['Positioning and content pillars', 'Three to five themes drawn from the person’s real experience, with a short list of proof points, opinions and stories for each.'],
      ['Monthly content drafts', 'Posts drafted from interviews or voice notes in the person’s voice, with optional short-form video scripts and a simple weekly approval workflow.'],
      ['Engagement routine', 'A 15-minute daily habit for commenting thoughtfully in target communities, plus a list of people and conversations worth following.'],
      ['Measurement and monthly review', 'Profile views from target markets, search appearances, relevant conversations started, link clicks and opportunities attributed to LinkedIn, reviewed each month.'],
    ],
    sections: [
      {
        heading: 'Who LinkedIn personal branding is for',
        paragraphs: [
          'This service fits founders, consultants, agency owners, sales leaders, partners and technical experts whose buyers make decisions partly on trust in a person. It also suits a small group of leaders inside one company who need distinct, credible profiles rather than one corporate voice. Typical triggers are inconsistent posting, a profile that looks like a CV, competitors being more visible in the category, or a desire to create inbound conversations without cold outreach.',
          'The commitment matters more than follower count. Expect one short interview or voice-note session each month and a few minutes to approve drafts and reply to genuine comments. It is a poor fit for anyone looking for purchased connections, engagement pods, automated commenting or generic motivational content. Those tactics create activity without trust and can damage credibility with the exact people you want to reach.',
        ],
      },
      {
        heading: 'What the engagement covers',
        paragraphs: [
          'Personal branding on LinkedIn is part profile optimisation, part editorial strategy and part habit design. We do not manufacture authority or invent expertise; we extract the specific points of view, lessons and examples the person already has and package them clearly.',
        ],
        list: [
          'Profile as a landing page: headline clarity, About narrative, featured proof, experience framing, banner and contact details.',
          'Positioning: who you help, the problems you solve, what you believe differently and the proof that makes it credible.',
          'Content pillars: three to five recurring themes tied to buyer questions, each with formats, proof points and a running idea bank.',
          'Ghostwriting and editing: posts drafted from interviews or voice notes, in the person’s tone, approved before anything is published.',
          'Short-form video support: scripts or talking-point outlines for leaders who want to appear on camera.',
          'Engagement: a practical commenting and relationship routine in relevant communities, plus guidance on replying to inbound comments.',
          'Lead pathways: how interested readers move from a profile or post to a newsletter, site page, booking link or direct message.',
        ],
      },
      {
        heading: 'How the programme is implemented',
        paragraphs: [
          'The first month builds the foundation and voice profile; steady months run a repeatable editorial cycle. The person stays the author — we operate as researcher, editor and production support.',
        ],
        list: [
          'Step 1 — Discovery interview: extract positioning, customer stories, strong opinions, common myths and the questions buyers ask.',
          'Step 2 — Profile rewrite: draft and agree the headline, About section, featured links and visual direction.',
          'Step 3 — Pillar plan: define themes and formats, and build an idea bank of 20–30 prompts so there is never a blank page.',
          'Step 4 — Monthly production: interview or voice notes → drafts → approval → publishing on an agreed cadence.',
          'Step 5 — Engagement: daily commenting routine and weekly relationship actions.',
          'Step 6 — Monthly review: what resonated with the right people, which conversations moved forward and what to adjust next month.',
        ],
      },
      {
        heading: 'Timeline and dependencies',
        paragraphs: [
          'Profile and positioning work usually goes live in the first two weeks. Content rhythm starts in week two or three, and meaningful pattern changes in audience quality and inbound conversations typically take three to six months of consistent publishing.',
        ],
        list: [
          'Weeks 1–2: discovery, positioning and profile rewrite.',
          'Weeks 2–4: pillar plan, idea bank and first batch of approved posts.',
          'Ongoing monthly: interview, drafting, approval, publishing and engagement routine.',
          'Dependencies: the leader’s participation in a short monthly interview and timely approval of drafts; access through LinkedIn’s collaboration tools or agreed publishing process; subject-matter or compliance review where the role or industry requires it.',
        ],
      },
      {
        heading: 'What a sample deliverable looks like (illustrative)',
        paragraphs: [
          'The example below is illustrative and uses a hypothetical operations consultant. It is not a real profile or client result.',
        ],
        list: [
          'Headline options: “Operations consultant helping 20–150 person service firms fix delivery bottlenecks without hiring more managers” and two alternatives for A/B discussion.',
          'About excerpt: three short paragraphs covering who the person helps, the pattern they see in growing firms and two specific examples of work.',
          'Pillar table: delivery bottlenecks / hiring vs process / founder-led sales handoffs, with five post prompts and proof points per pillar.',
          'Post draft structure: a specific observation in the first line, a short story or example with numbers the person actually has, one practical takeaway and a real question — not an engagement-bait question.',
          'Weekly routine: five people to follow, two posts to comment on thoughtfully, one personal story to capture in voice notes.',
        ],
      },
      {
        heading: 'How LinkedIn branding is measured',
        paragraphs: [
          'Follower count is the easiest number to move and the least useful on its own. We report signals that suggest the right people are noticing and starting conversations.',
        ],
        list: [
          'Profile views and search appearances, broken down by geography and role where LinkedIn shows it.',
          'Connection requests and direct messages with real context.',
          'Replies to posts from target buyers or industry peers, and conversations that move to email or a call.',
          'Link clicks to owned pages such as a newsletter, case studies or booking page, and UTM-tagged visits where campaigns use links.',
          'Post-format and topic performance to decide what to repeat and what to retire.',
        ],
      },
      {
        heading: 'Limitations and realistic expectations',
        paragraphs: [
          'Nobody can guarantee followers, engagement rates or leads from LinkedIn personal branding. Platform algorithms change, different topics naturally reach different audience sizes, and a person’s credibility outside the platform limits what content can achieve. We also cannot create authority that does not exist; the service makes real expertise clearer and more consistent.',
          'Attribution is imperfect. Many readers consume content silently and later search for the person or company directly, so self-reported attribution in forms and CRM notes is often as useful as click tracking. Treat personal branding as a medium-term trust channel, not a direct-response campaign.',
        ],
      },
    ],
    faqs: [
      ['Do you publish posts without my approval?', 'Never. You approve every post before it is published, and we build a voice profile from your interviews and writing samples so drafts sound like you. Corrections are easy and expected in the first month.'],
      ['How many posts per week is realistic?', 'Two to three substantive posts a week is a sustainable rhythm for most busy leaders. Consistency over months matters more than posting daily for two weeks and then disappearing. We adjust the cadence to your capacity.'],
      ['Should I post from my company page or my profile?', 'Usually both, with different roles. The personal profile is where buyers follow and trust individual expertise; the company page is the official news and proof source. We can define how they reference and amplify each other without duplicating the same content.'],
      ['Can multiple leaders be included?', 'Yes. A small leadership group can share a pillar framework while keeping distinct voices, interview schedules and approval workflows. We scope the number of profiles and the production volume clearly up front.'],
      ['Do you write in languages other than English?', 'English is our working language. We can draft in other languages with a native reviewer, or work from your translated notes, but we only publish in a language someone qualified has checked.'],
      ['What if I have nothing to say yet?', 'That is what the interview is for. Most experts are sitting on years of examples and strong opinions they have never written down. The idea bank and monthly prompts make the process concrete rather than asking you to invent thought leadership from scratch.'],
    ],
    sources: [
      { label: 'LinkedIn Help: Profile best practices', href: 'https://www.linkedin.com/help/linkedin' },
      { label: 'FTC: Endorsement guides and disclosures', href: 'https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides' },
      { label: 'LinkedIn Marketing Solutions: Page and profile resources', href: 'https://business.linkedin.com/marketing-solutions' },
    ],
    cta: {
      title: 'Make your expertise easier to find and trust.',
      description: 'Share the profile and the buyer you want to reach. We will tell you what is unclear, what content pillars would fit and how a monthly programme would run.',
      label: 'Request a LinkedIn branding consultation',
    },
    related: ['thought-leadership', 'social-media-management', 'ghostwriting'],
  },
  'ppc-audit': {
    seoTitle: 'PPC Audit Services for Google Ads & Paid Media',
    seoDescription:
      'PPC audit services covering Google Ads, Microsoft Ads and paid social: account structure, tracking, creative, bidding and wasted spend, delivered as a ranked action list.',
    sections: [
      {
        heading: 'What a PPC audit checks',
        paragraphs: [
          'A PPC audit finds where paid budget is leaking and what to do about it first. It is a structured review of the account, the tracking behind it and the pages the clicks land on. The output is a ranked list of issues with evidence, expected impact and effort — not a generic best-practice slide deck.',
          'We review accounts whether we manage them or not, and we do not require you to move management to get the audit.',
        ],
      },
      {
        heading: 'Areas we review',
        paragraphs: [
          'The exact checklist changes by platform, but every audit covers the decisions that determine whether spend produces profitable conversions.',
        ],
        list: [
          'Account structure: campaigns, ad groups, match types and overlap between targeting.',
          'Conversion tracking: duplication, attribution gaps, consent mode, offline conversions and spam leads.',
          'Search terms and negative keywords: money spent on queries that will never convert.',
          'Bidding and budget allocation: bid strategy fit, lost impression share and budget-limited campaigns.',
          'Creative and landing pages: message match, ad strength and page conversion friction.',
          'Measurement and reporting: which numbers actually reflect qualified demand and revenue.',
        ],
      },
      {
        heading: 'When a PPC audit makes sense',
        paragraphs: [
          'Common triggers are a rising cost per lead, a new marketing lead inheriting an account, a planned budget increase or a switch of agency. Even a healthy account benefits from an independent review before scaling, because small tracking and structure errors become expensive at higher spend.',
        ],
      },
    ],
    faqs: [
      ['How long does a PPC audit take?', 'Most audits take one to two weeks, depending on account size and how quickly we receive read-only access and conversion data.'],
      ['Will you run the fixes or just hand over a report?', 'Either. You can implement the list with your team or ask us to handle a prioritised remediation sprint. The audit stands alone if you only want the diagnosis.'],
      ['Can you audit accounts managed by another agency?', 'Yes. We work with read-only access, document the findings clearly and do not need to contact your current agency unless you want us to.'],
    ],
    related: ['google-ads', 'ppc-management', 'conversion-tracking'],
  },
  'youtube-seo': {
    seoTitle: 'YouTube SEO Services for Video Discovery',
    seoDescription:
      'YouTube SEO services: channel and video audits, topic research, titles, thumbnails, chapters, descriptions, transcripts and playlists built for YouTube and Google video search.',
    sections: [
      {
        heading: 'What YouTube SEO services include',
        paragraphs: [
          'YouTube is a search engine and a recommendation engine at the same time. Good YouTube SEO helps people find a video when they are looking for an answer, and helps the platform understand who the video is for. That requires relevant topics, clear metadata, strong packaging and content that keeps people watching.',
          'We improve existing channels and videos as well as new uploads. The biggest gains often come from fixing the titles, thumbnails and structure of videos that already get impressions but weak click-through or retention.',
        ],
      },
      {
        heading: 'How YouTube search differs from Google search',
        paragraphs: [
          'On Google, a page can rank for years with occasional updates. On YouTube, performance depends heavily on viewer response: click-through, watch time, satisfaction and session behaviour. Keywords help the system understand a video, but they cannot rescue a video that fails to deliver on its title.',
        ],
        list: [
          'Topic and keyword research based on viewer questions, not only search volume.',
          'Title and thumbnail packaging that is clear at small sizes and honest about the content.',
          'Descriptions, chapters and transcripts that make the video easy to understand and navigate.',
          'Playlist and channel architecture that groups videos by viewer intent.',
          'Creative direction on intros, pacing and calls to action.',
        ],
      },
      {
        heading: 'What we measure',
        paragraphs: [
          'We track impressions, click-through rate, average view duration, returning viewers, traffic from YouTube search and Google video results, and the actions that matter to the business such as site visits, demo requests or subscribers from the target audience. We do not buy views or promise specific rankings.',
        ],
      },
    ],
    faqs: [
      ['Do you optimise existing videos or only new ones?', 'Both. Updating titles, descriptions, chapters and playlists for strong existing videos is often the fastest win. New videos get a repeatable brief and metadata system.'],
      ['Do you produce the videos?', 'We can, through our video production and short-form teams, or work with your existing footage and editors.'],
      ['Can you guarantee rankings or views?', 'No. YouTube controls distribution and audience response matters. We improve discoverability, clarity and measurement.'],
    ],
    related: ['video-production', 'short-form-video', 'content-strategy'],
  },
  'online-reputation-management': {
    seoTitle: 'Online Reputation Management Services',
    seoDescription:
      'Online reputation management and monitoring: brand search audits, review programmes, owned-asset fixes, response playbooks and monthly reporting.',
    summary:
      'Online reputation management is the ongoing work of monitoring what search engines, review sites, news, social platforms and AI answers say about a business — then responding accurately and strengthening the assets you control. Cedar Click builds a monitoring, review and response programme for companies, leaders and multi-location teams that need the public picture to be fair and accurate.',
    lastReviewed: '2026-12-18',
    deliverables: [
      ['Reputation baseline audit', 'A structured review of brand, product and leadership search results, review platforms, news, forums and AI answers, recording who controls each result and what is inaccurate or outdated.'],
      ['Monitoring and alert setup', 'A defined query and platform watchlist with noise filters, an owner for each mention type and response time targets so issues are seen while there is still time to act.'],
      ['Review programme and response templates', 'A compliant process for requesting genuine reviews, human response guidance for positive, neutral and negative feedback, and a monthly themes summary for operations.'],
      ['Owned asset plan', 'A prioritised list of profiles, pages and content that should rank for your brand and leadership names, with structured data and consistency fixes.'],
      ['Response playbook and escalation ladder', 'Pre-approved holding positions, approval roles and escalation thresholds for high-risk reviews, complaints, press enquiries or viral posts.'],
      ['Monthly reputation report', 'Review volume, rating and recency by location or product, mention log with response status, brand search result mix and accuracy of AI-generated descriptions.'],
    ],
    sections: [
      {
        heading: 'Who online reputation management is for',
        paragraphs: [
          'This service fits organisations where what appears for the brand name affects trust and sales: professional services firms, clinics and healthcare groups, hospitality and retail brands, SaaS and ecommerce companies, franchises with multiple locations, and founders or executives whose personal name is part of the brand. It is also useful ahead of fundraising, partnerships, acquisitions or a major PR push when scrutiny will increase.',
          'The trigger is usually one of three things: an inaccurate or unfair result appearing for an important search, a review problem that local teams are handling inconsistently, or growth that has made the business more visible to critics as well as customers. It is a poor fit for anyone looking for fake reviews, astroturfing, blackmail-style takedowns or guaranteed removal of truthful criticism. Those tactics create legal, platform and reputational risk.',
        ],
      },
      {
        heading: 'What the service covers — and what it deliberately does not',
        paragraphs: [
          'Reputation work has three practical parts: know what is being said, respond well when it matters and make sure the strongest accurate assets are easy to find. We keep those separate so effort goes to actions that actually change the picture.',
        ],
        list: [
          'Monitoring: brand, product and leadership searches; review sites; news; forums and communities; social mentions; and a fixed panel of AI prompts where the brand or category appears.',
          'Response: agreed owners, response windows, human reply templates and escalation routes for legal, safety or high-visibility issues.',
          'Reviews: compliant request flows at the right moment, responses to negative feedback and monthly theme reporting to operations.',
          'Owned assets: accurate profiles, FAQ and about pages, leadership pages, structured data and content that deserve to rank for your names.',
          'Third-party correction: working with publishers, directories and platforms to fix factual errors where you have standing to ask.',
          'Not included: buying reviews or followers, writing fake positive content disguised as independent reviews, or promising removal of legitimate criticism. Removal is only realistic where content breaks a platform or legal rule, usually with advice from qualified counsel.',
        ],
      },
      {
        heading: 'How the programme is implemented',
        paragraphs: [
          'We start with evidence and a clear decision chain, because reputation incidents are handled badly when nobody knows who can approve a response. The programme is designed to become a routine your team can run, with Cedar Click leading or supporting.',
        ],
        list: [
          'Step 1 — Audit: agree priority names, markets and platforms; document current brand search results, review profile and notable mentions.',
          'Step 2 — Listen: configure monitoring, tune alerts for signal, and establish a weekly mention review.',
          'Step 3 — Playbook: agree response tone, approval roles, escalation thresholds and holding positions for common scenarios.',
          'Step 4 — Reviews: launch or repair the review request flow, set response SLAs and create a themes loop with operations.',
          'Step 5 — Owned assets: fix facts and profiles, then create or improve the pages that should occupy brand search results.',
          'Step 6 — Review: report monthly, update the playbook after real incidents and re-test AI descriptions on a schedule.',
        ],
      },
      {
        heading: 'Timeline and dependencies',
        paragraphs: [
          'Operational fixes move quickly; search result composition and review profiles take months to shift. We set expectations around leading indicators first, then lagging outcomes.',
        ],
        list: [
          'Weeks 1–3: audit, priority list, monitoring and alert setup.',
          'Weeks 2–4: response playbook, review workflow and ownership agreed with your team.',
          'Weeks 3–8: profile corrections, review request rollout and priority owned-asset fixes.',
          'Months 2–6: ongoing monitoring, review growth, content and outreach to strengthen accurate results.',
          'Dependencies: admin or manager access to review platforms and Google Business Profile, a named client owner for approvals, escalation contacts, and legal or compliance involvement where issues are regulated or contested.',
        ],
      },
      {
        heading: 'What a sample deliverable looks like (illustrative)',
        paragraphs: [
          'The example below is an illustrative sample, not a client report. It shows the structure of the monthly view and a short response playbook excerpt.',
        ],
        list: [
          'Brand search snapshot: the top ten results for “brand name” and “brand name reviews”, classified as owned, earned, directory, review platform or negative/unverified, with the action for each.',
          'Review scorecard: total reviews, average rating, review recency and response rate for each location or product line, compared with last month.',
          'Mention log columns: date, platform, summary, sentiment, severity, owner, response window, status and link.',
          'Response excerpt — factual error in a review: thank the reviewer, state the verified facts briefly without arguing, invite them to contact a named channel, and flag the underlying process issue internally.',
          'AI accuracy check row: prompt, platform, description returned, accurate/partly/wrong, correction needed on which owned page.',
        ],
      },
      {
        heading: 'How reputation work is measured',
        paragraphs: [
          'Reputation does not reduce to a single score. We report a small set of indicators that show whether monitoring is working, whether the team is responding well and whether the public picture is becoming more accurate.',
        ],
        list: [
          'Review volume, average rating, recency and response rate by location or product.',
          'Brand search result mix for a fixed set of brand and leadership queries, tracked manually or with a rank tracker.',
          'Mention response time and percentage of high-risk mentions handled within the agreed window.',
          'Accuracy and sentiment of AI-generated brand descriptions on a fixed prompt panel.',
          'Referral traffic, branded search demand and lead quality where analytics and CRM data are available — treated as context, not proof of causation.',
        ],
      },
      {
        heading: 'Limitations and realistic expectations',
        paragraphs: [
          'Search results and AI answers are personalised, localised and change over time, so no one can guarantee a particular ordering or a clean first page. Review platforms and publishers control their own content and timelines; corrections can take days or be declined.',
          'Truthful negative feedback is not something we try to erase. The durable approach is to respond well, fix the underlying problem, earn more genuine positive feedback and make accurate owned content stronger. Expect weeks for operational improvements and months for meaningful shifts in search results. Legal removal, defamation claims or regulatory complaints should be handled with qualified legal counsel.',
        ],
      },
    ],
    faqs: [
      ['What do you monitor for reputation?', 'We monitor a defined set of brand, product and leadership queries, review platforms, news and trade press, social mentions, forums and community sites, plus a fixed panel of AI prompts. Alerts are tuned so the team sees material mentions without drowning in noise.'],
      ['Should we respond to every review?', 'Every negative review deserves a response, and most positive reviews benefit from a brief human reply. The aim is to be specific and calm rather than defensive, take detailed conversations private when needed and fix recurring issues behind the scenes.'],
      ['How do you handle a false or defamatory claim?', 'First we verify the facts and document the claim. Where it is on a platform or publisher you have standing with, we help prepare a factual correction request. For legal questions such as defamation or privacy, we work alongside qualified counsel rather than giving legal advice ourselves.'],
      ['Can you help with Google Business Profile reviews?', 'Yes. We help set up compliant review request flows, write response guidance and templates, review profile permissions and monitor review performance by location. We do not buy, gate or incentivise reviews.'],
      ['Do you work with our legal or compliance team?', 'Yes. In regulated sectors and for sensitive issues, approval and escalation routes are built into the playbook from the start so nobody responds in a hurry without the right sign-off.'],
      ['What access do you need to start?', 'We need manager access to relevant review profiles and Google Business Profile, plus a named person on your side to approve responses and escalate issues. Monitoring of public sources needs no access at all.'],
    ],
    sources: [
      { label: 'Google Business Profile Help: Manage reviews', href: 'https://support.google.com/business/answer/3474050' },
      { label: 'Google Search Central: Remove or report content', href: 'https://support.google.com/websearch/answer/2743721' },
      { label: 'FTC: Consumer reviews and endorsements guidance', href: 'https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides' },
    ],
    cta: {
      title: 'Know what people find when they search your name.',
      description: 'Tell us the brand, the names that matter and what triggered the concern. We will review the public picture and outline a monitoring and response programme that fits your risk.',
      label: 'Request a reputation consultation',
    },
    related: ['review-management', 'public-relations', 'brand-entity-optimization', 'crisis-communications'],
  },
  'competitor-analysis': {
    seoTitle: 'SEO Competitor Analysis Services',
    seoDescription:
      'SEO competitor analysis services: identify which competitors win your commercial queries, where they earn visibility and links, and where you can realistically outperform them.',
    sections: [
      {
        heading: 'What SEO competitor analysis includes',
        paragraphs: [
          'Competitor research is only useful when it changes a decision. Our SEO competitor analysis service identifies who genuinely occupies your target search results, which pages and topics earn their visibility, and where the gaps are that you can credibly close. The output is a prioritised brief for content, on-page work and authority building.',
          'We start from real search results for your commercial clusters, then compare the websites and content behind them. Industry lists and well-known agency names are starting points at best, not automatic competitors.',
        ],
      },
      {
        heading: 'Real search competitors are not always the obvious names',
        paragraphs: [
          'The sites that win your queries may be specialist agencies, niche publishers, review sites, directories or software platforms. Their strengths differ. One may dominate comparison content, another may own local pages, another may attract links through original research. Treating all of them as one generic rival leads to vague recommendations.',
        ],
        list: [
          'Query cluster map: your priority commercial and informational terms, grouped by intent.',
          'SERP and page review: which competitor pages rank and why their format matches the intent.',
          'Content gap analysis: topics, comparisons and answers your competitors cover and you do not.',
          'On-page and technical comparison: titles, headings, internal links, schema and site architecture.',
          'Authority signals: referring domains, link types and link-worthy assets you can observe.',
          'Opportunity scoring: gaps ranked by business impact, evidence and effort.',
        ],
      },
      {
        heading: 'What you receive',
        paragraphs: [
          'You get a written report with a comparison table, a keyword-to-URL opportunity map, the competitor pages worth studying directly and a short list of actions to take first. We can also benchmark your site against the same criteria so the difference is visible rather than assumed.',
        ],
      },
    ],
    faqs: [
      ['Do you need access to our Search Console and analytics?', 'They help because they show real queries and conversions, but they are not required. We can start from public search results and your target service list.'],
      ['Is competitor analysis only about keywords?', 'No. Keywords show the demand, but we also review page format, content depth, internal linking, technical structure, authority signals and conversion journeys.'],
      ['Can you combine it with an SEO audit?', 'Yes. An audit covers your own site. Competitor analysis shows the standard you are competing against, so the two work well together.'],
    ],
    related: ['seo-audit', 'keyword-research', 'growth-strategy'],
  },
  'responsive-web-design': {
    seoTitle: 'Responsive Web Design Services & Mobile Fixes',
    seoDescription:
      'Responsive web design services for sites that need to work on every screen: mobile-first layouts, touch navigation, readable typography, image optimisation and accessibility.',
    sections: [
      {
        heading: 'What responsive web design services cover',
        paragraphs: [
          'Responsive web design makes one website work across phones, tablets, laptops and large screens without separate mobile URLs. The goal is not only that nothing breaks. Navigation must stay usable, text must be readable, images must load fast and actions must be easy to reach with a thumb.',
          'We help with new designs and with existing sites that were built for desktop and retrofitted for mobile. When a site has deep structural problems, we tell you honestly whether a focused fix or a rebuild is the better use of budget.',
        ],
      },
      {
        heading: 'Signs your site needs responsive work',
        paragraphs: [
          'These issues are easy to see on real devices and in analytics, and they affect conversion as well as search experience.',
        ],
        list: [
          'Horizontal scrolling, clipped text or overlapping elements on small screens.',
          'Tiny tap targets, hidden calls to action or navigation that is hard to use without zooming.',
          'Large desktop images loading on mobile or slow layout shifts as content appears.',
          'Forms with fields that are awkward to complete on a phone.',
          'Content or interactive features that only work with a mouse.',
        ],
      },
      {
        heading: 'How we build and test',
        paragraphs: [
          'We design mobile layouts first, use flexible grids and images, and test on real screen sizes rather than one browser window. Performance, accessibility and conversion tracking are checked as part of the build. Existing URLs, rankings and analytics are protected through a redirect and QA plan when layouts or templates change.',
        ],
      },
    ],
    faqs: [
      ['Can you fix an existing site instead of redesigning it?', 'Yes. Many sites need targeted responsive fixes to key templates rather than a full redesign. We assess the scope first and recommend the smaller change when it solves the problem.'],
      ['Will a responsive fix affect SEO?', 'It should improve the experience. We protect URLs and rankings by checking redirects, canonicals and content parity where templates change.'],
      ['How long does it take?', 'Focused template fixes often take one to three weeks. A full responsive redesign typically takes four to eight weeks, depending on page count and approvals.'],
    ],
    related: ['web-design', 'web-accessibility', 'website-speed-optimization'],
  },
  'customer-journey-automation': {
    seoTitle: 'Customer Journey Automation Services',
    seoDescription:
      'Customer journey automation services across email, SMS, CRM and product events: journey mapping, triggers, conditions, lifecycle flows, testing and handoff reporting.',
    sections: [
      {
        heading: 'What customer journey automation is',
        paragraphs: [
          'Customer journey automation sends the right message at the right stage without someone manually queuing it every time. A journey can be triggered by a sign-up, a purchase, an abandoned cart, a support issue, a renewal date or behaviour in the product. Once triggered, the path follows rules and timing agreed in advance.',
          'Good automation is not “set and forget”. Data changes, customers behave unpredictably and messages that were useful last year can become noise. We build journeys that can be understood, measured and improved by your team.',
        ],
      },
      {
        heading: 'Journeys we build most often',
        paragraphs: [
          'The right list depends on your business model, lifecycle and data. Typical programmes include:',
        ],
        list: [
          'Welcome and onboarding: help new subscribers or customers reach their first real value.',
          'Abandoned action recovery: cart, quote, trial or booking steps with helpful follow-up.',
          'Lead nurture: answer common objections and route ready buyers to sales.',
          'Post-purchase and repeat: delivery help, cross-sell, loyalty and replenishment messages.',
          'Win-back and renewal: re-engage quiet customers and support upcoming renewals.',
          'Internal handoffs: notify sales or support when a high-intent event happens.',
        ],
      },
      {
        heading: 'How we keep automation useful',
        paragraphs: [
          'Each journey starts with a clear purpose, an exit rule and a measurement plan. We map the data and events available, write the logic, set frequency caps so customers are not hit by several journeys at once, and test every branch before launch. After launch we review conversion, unsubscribe and complaint rates, then simplify or retire what is not earning its place.',
        ],
      },
    ],
    faqs: [
      ['Which platforms do you build on?', 'Klaviyo, Mailchimp, HubSpot, Customer.io, ActiveCampaign, Brevo and similar tools, plus CRM automation where needed. We recommend based on your stack, data and team.'],
      ['Do we need a CRM before we start?', 'Not always. Some journeys work from email and website events alone. A CRM becomes important when sales handoff, lifecycle stages or customer-level reporting are part of the goal.'],
      ['How do you measure journey automation?', 'Against the outcome each journey exists for: activation, conversion, repeat purchase, retention or qualified handoff. We report performance per journey and remove conflicting or low-value messages.'],
    ],
    related: ['email-automation', 'marketing-automation', 'lead-nurturing'],
  },
}
