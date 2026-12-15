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
      'Voice search SEO services: conversational query research, answer-first content, local signals and speakable structured data for Google, Siri, Alexa and AI assistants.',
    sections: [
      {
        heading: 'What voice search optimization covers',
        paragraphs: [
          'Voice search optimization is the practice of making a business easy to quote as the answer to a spoken query. People do not speak in keyword fragments. They ask full questions such as “where is the nearest dentist open on Saturday” or “how much does an SEO audit cost”. The answer is usually read from a featured snippet, a local business profile, an FAQ block or another source an assistant trusts.',
          'The work therefore overlaps with SEO, AEO and local SEO. We focus on the queries where a spoken answer has commercial value: location, opening hours, service availability, pricing approach, comparisons and common buying questions.',
        ],
      },
      {
        heading: 'How our voice search SEO services work',
        paragraphs: [
          'We start with the questions real customers already ask in sales calls, support tickets and search data, then connect each question to the right page. We do not create a separate page for every phrasing.',
        ],
        list: [
          'Conversational query research: question length, phrasing and local intent for your priority services.',
          'Answer-first content: a direct 40–60 word answer under a question-led heading, followed by useful detail.',
          'Structured data that matches visible content, including FAQ or Service mark-up where eligible.',
          'Local and entity checks: Google Business Profile facts, consistent contact details and mobile page speed.',
          'Measurement using Search Console query patterns, calls, profile actions and assisted conversions.',
        ],
      },
      {
        heading: 'What can honestly be measured',
        paragraphs: [
          'Voice assistants do not report every spoken query, so direct attribution is limited. We record the question patterns the site starts to earn, featured snippet and FAQ visibility, mobile speed and the conversion actions that follow. We do not promise a set number of voice results because the assistant platforms control which source they read.',
        ],
      },
    ],
    faqs: [
      ['Is voice search optimization different from AEO?', 'They overlap heavily. AEO is the broader discipline of being selected as a direct answer across snippets, People Also Ask, voice and AI surfaces. Voice work adds spoken-query research, local context and concise phrasing to the same foundations.'],
      ['Does voice search still matter with AI assistants?', 'Yes. Voice assistants and AI answer systems still reward clear questions, short direct answers, accurate entity facts and fast mobile pages. Optimising for spoken questions strengthens those signals at the same time.'],
    ],
    related: ['answer-engine-optimization', 'featured-snippet-optimization', 'people-also-ask-optimization'],
  },
  'google-ai-overviews-optimization': {
    seoTitle: 'AI Overviews SEO Services & Google AI Optimization',
    seoDescription:
      'AI Overviews SEO services that improve eligibility in Google AI Overviews and AI Mode with clear answers, entity consistency, structured data and query-fan-out content.',
    sections: [
      {
        heading: 'What is AI Overviews SEO?',
        paragraphs: [
          'AI Overviews SEO is the work of making a page clear, verifiable and relevant enough to be selected as a source inside Google’s AI-generated summaries. It is not a separate technical channel. Google draws on pages it already indexes and ranks, then builds an answer that may combine several sources and follow related sub-questions.',
          'That means the foundations still matter: crawlability, page speed, strong titles and headings, accurate structured data and original expertise. What changes is the emphasis on direct answers, named authors, current dates and corroborating facts that a system can quote without distorting them.',
        ],
      },
      {
        heading: 'What we change on the page',
        paragraphs: [
          'We review priority pages query by query, then make targeted edits rather than rewriting everything. The aim is a page that satisfies a human buyer and is easy for an answer system to extract correctly.',
        ],
        list: [
          'Answer-first structure: a plain definition or conclusion near the top, followed by evidence and practical detail.',
          'Query fan-out coverage: the related questions, comparisons and steps a buyer is likely to ask next.',
          'Entity clarity: consistent company facts, service names, locations, author attribution and dates.',
          'Accurate schema for the page type, matched to content that is visible to users.',
          'Internal links to supporting guides and services that reinforce the topic relationship.',
        ],
      },
      {
        heading: 'How we measure AI Overview visibility',
        paragraphs: [
          'Google controls AI Overviews and their sources, so nobody can guarantee placement. We build a fixed panel of the buyer questions that matter to your business, record whether the brand or site appears, check the accuracy of the description and track which competitor sources are cited. We review that panel over time alongside Search Console and referral data so changes are judged on patterns, not one-off screenshots.',
        ],
      },
    ],
    faqs: [
      ['Can you guarantee placement in Google AI Overviews?', 'No. Google decides when an AI Overview appears and which sources it uses. We improve eligibility, clarity and evidence, then measure changes honestly.'],
      ['Which pages are the best candidates?', 'Pages that already rank on page one for question-led or commercial queries, explain a topic clearly and carry real expertise. Improving those pages usually gives a faster signal than publishing new thin content.'],
      ['Is AI Overviews SEO different from GEO?', 'They share foundations. GEO covers the wider set of AI answer engines such as ChatGPT, Gemini and Perplexity. AI Overviews work focuses on Google’s search features and their specific presentation.'],
    ],
    related: ['ai-search-content-optimization', 'generative-engine-optimization', 'answer-engine-optimization'],
  },
  'website-migration-seo': {
    seoTitle: 'SEO Website Migration Services & Consultant',
    seoDescription:
      'SEO website migration services for replatforms, redesigns and domain changes: URL mapping, redirect QA, pre-launch checks and post-launch indexation monitoring.',
    sections: [
      {
        heading: 'What an SEO migration covers',
        paragraphs: [
          'A website migration changes the URL structure, platform, domain or templates that search engines already understand. Search visibility is easiest to lose when those changes are treated as a purely technical release. An SEO migration service protects the signals you already earned: URLs, internal links, backlinks, structured data, page content and crawl behaviour.',
          'We work alongside your developers, platform partner or in-house team. We do not need to own the build to protect it, but we do need to see the URL plan and staging environment before launch.',
        ],
      },
      {
        heading: 'The migration checklist we run',
        paragraphs: [
          'The exact tickets depend on the platform, but the sequence is consistent. Each step produces a written artefact your team can act on.',
        ],
        list: [
          'Baseline: crawl the current site and record priority URLs, rankings, traffic, conversions and backlinks.',
          'URL inventory and mapping: map every valuable old URL to one new destination, with 301 or 308 redirects at the server level.',
          'Pre-launch QA: robots, canonicals, hreflang, sitemaps, structured data, internal links, analytics and forms tested in staging.',
          'Launch support: check redirects, status codes, noindex tags and rendering immediately after go-live.',
          'Post-launch monitoring: index coverage, 404s, redirect chains, crawl errors and priority rankings watched closely for weeks.',
        ],
      },
      {
        heading: 'What can go wrong after launch',
        paragraphs: [
          'Common failures are not exotic. A staging noindex tag reaches production. Redirects point to pages that redirect again. High-value URLs are mapped to the homepage. JavaScript rendering hides content from crawlers. Analytics breaks and nobody notices for two weeks. A named checklist and post-launch monitoring catch these before they compound.',
          'We cannot promise zero traffic change because search engines decide how quickly they process new URLs and how much visibility carries over. We can promise a documented plan, tested redirects and fast action if something regresses.',
        ],
      },
    ],
    faqs: [
      ['How early should we involve an SEO migration consultant?', 'Before the URL architecture and redirect rules are final. Changes to page templates and URL structure are much cheaper to fix in planning than after launch.'],
      ['Do you work with our development agency?', 'Yes. We provide developer-ready requirements, join planning calls and review staging builds. Your build partner stays responsible for implementation while we verify search requirements.'],
      ['What happens after the migration?', 'We monitor indexation, 404s, redirect chains and priority rankings, then hand over a closeout report with remaining fixes and a longer-term monitoring plan.'],
    ],
    related: ['technical-seo', 'seo-audit', 'web-development'],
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
      'Shopify SEO services for product and collection pages: catalogue architecture, faceted navigation, product schema, content and technical fixes for Shopify and Shopify Plus.',
    sections: [
      {
        heading: 'What Shopify SEO services cover',
        paragraphs: [
          'Shopify is a strong platform for selling, but its defaults do not produce a strong search footprint at scale. Collections compete with filters, product pages inherit thin manufacturer copy, and theme apps add scripts that slow every template. Our Shopify SEO service fixes the architecture first, then improves the pages that carry revenue.',
          'We work with your theme, apps and data. Where a fix needs Liquid development, we either ship it with your developer or through our Shopify development team.',
        ],
      },
      {
        heading: 'The Shopify SEO issues we see most',
        paragraphs: [
          'Most stores share a familiar set of constraints. Prioritising them by revenue impact usually delivers more than adding blog posts.',
        ],
        list: [
          'Collection and filter URLs indexed in competing combinations, diluting relevance and crawl budget.',
          'Product pages with duplicated manufacturer descriptions and weak internal links to related collections.',
          'Missing or inconsistent Product and Breadcrumb structured data.',
          'Image files that are oversized or renamed poorly, hurting speed and image search.',
          'Theme and app scripts slowing mobile pages and interactions.',
          'Blog content disconnected from the commercial collection pages it should support.',
        ],
      },
      {
        heading: 'How we prioritise a Shopify catalogue',
        paragraphs: [
          'Large catalogues cannot be rewritten by hand overnight. We segment products and collections by revenue, organic demand and competition, then apply unique content and links to the pages that can move. Long-tail products get a clean, structured template with human quality control rather than mass-generated text. Faceted navigation gets explicit index, canonical or robots rules so search engines crawl the useful combinations only.',
        ],
      },
    ],
    faqs: [
      ['Do you work with Shopify Plus and headless storefronts?', 'Yes. We work with standard Shopify, Shopify Plus and headless setups, and we adjust the technical plan to the theme, apps and release process you use.'],
      ['How do you handle thousands of product pages?', 'We prioritise by revenue and search demand, improve the highest-value templates and pages first, then use structured content and quality control for the long tail instead of publishing unreviewed auto-generated copy.'],
      ['Can you fix theme speed?', 'Usually. We audit apps, third-party scripts, images and font loading, then recommend or implement the changes with the best performance impact.'],
    ],
    related: ['ecommerce-seo', 'shopify-development', 'conversion-rate-optimization'],
  },
  'linkedin-branding': {
    seoTitle: 'LinkedIn Personal Branding Services for Leaders',
    seoDescription:
      'LinkedIn personal branding services for founders and senior operators: profile optimisation, content strategy, ghostwriting, engagement routines and short-form video.',
    sections: [
      {
        heading: 'What LinkedIn personal branding services include',
        paragraphs: [
          'People buy from people they can see and understand. LinkedIn personal branding makes a founder or senior operator easy to find, easy to trust and clear about what they help with. The work covers the profile as a landing page, a content plan built on real expertise and a repeatable routine that fits a busy schedule.',
          'We do not manufacture thought leadership. We interview you, extract the points of view and lessons you genuinely have, then turn them into posts, comments and short videos in your voice.',
        ],
      },
      {
        heading: 'Who it is for',
        paragraphs: [
          'This service fits founders, consultants, agency owners, sales leaders and technical experts who want inbound conversations from their market. It also works for a small group of leaders inside one company where a single brand voice is not enough.',
          'It is a poor fit for anyone looking for purchased followers, engagement pods or generic motivational posts. Those tactics create activity without trust and can damage credibility.',
        ],
      },
      {
        heading: 'What good looks like',
        paragraphs: [
          'Success is not a follower count. We look at profile views from the right markets, connection requests with context, replies from potential buyers and the conversations that move into email or calls.',
        ],
        list: [
          'Profile rewrite: headline, About section, featured links and experience focused on a clear buyer problem.',
          'Content pillars: three to five themes drawn from real expertise, not recycled industry news.',
          'Ghostwriting and editing: posts drafted from interviews or voice notes, approved by you before publishing.',
          'Engagement routine: a short daily habit for thoughtful comments in your target community.',
          'Monthly review: formats, topics and conversations that created real opportunities.',
        ],
      },
    ],
    faqs: [
      ['Do you write posts in my voice?', 'Yes. We start with an interview and voice notes, draft in your tone, and you approve every post. We do not publish anything under your name without sign-off.'],
      ['How much time do I need to give?', 'Usually one short interview or voice-note session each month, plus a few minutes to approve drafts and reply to genuine comments.'],
      ['Do you guarantee followers or leads?', 'No. Anyone guaranteeing a specific number is guessing or buying activity. We commit to a consistent, credible programme and honest reporting on reach, replies and conversations.'],
    ],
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
    seoTitle: 'Online Reputation Management & Monitoring Services',
    seoDescription:
      'Online reputation monitoring and management services: brand search results, review sites, social mentions and AI answers, with response playbooks and an owned-asset strategy.',
    sections: [
      {
        heading: 'What online reputation monitoring covers',
        paragraphs: [
          'Online reputation monitoring is the work of watching what is said about your company, brand and leaders across news, review sites, social platforms, forums, search results and AI-generated answers. The point is to learn about a problem while there is still time to respond.',
          'Monitoring alone does not fix anything. We pair it with a clear response plan and a practical programme to strengthen the assets you control, so the overall picture people find is accurate and fair.',
        ],
      },
      {
        heading: 'From monitoring to action',
        paragraphs: [
          'We agree what matters to the business and who responds to each type of mention. Alerts are tuned to avoid noise, and every negative or high-risk signal has an owner and a response window.',
        ],
        list: [
          'Brand and search monitoring: core brand queries, review platforms, news, forums and AI answers.',
          'Review programme: compliant requests, human responses and themes fed back to operations.',
          'Owned asset strategy: profile pages, content and structured data that deserve to rank for your name.',
          'Crisis readiness: escalation rules, holding statements and a named decision chain.',
          'Third-party correction: working with publishers or platforms where information is wrong.',
        ],
      },
      {
        heading: 'What we do not do',
        paragraphs: [
          'We do not buy fake reviews, manufacture brand mentions or promise to remove accurate criticism. Removal is only realistic where content genuinely breaks a platform or legal rule. Most durable reputation work is about earning stronger, more accurate results and responding well when something goes wrong.',
        ],
      },
    ],
    faqs: [
      ['What does reputation monitoring track?', 'Brand and leadership searches, Google Business Profile and review sites, social mentions, news and forum posts, and a fixed panel of AI prompts where the brand or category appears.'],
      ['How quickly can you respond to a new mention?', 'During a monitoring engagement we set an alert threshold and response window with your team. Urgent issues such as a safety complaint or a high-visibility post can be escalated the same day.'],
      ['Can you help remove negative reviews?', 'Only where a review violates the platform’s policy. Otherwise we focus on generating more genuine reviews, responding properly and strengthening the pages that appear for your brand.'],
    ],
    related: ['review-management', 'public-relations', 'brand-entity-optimization'],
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
