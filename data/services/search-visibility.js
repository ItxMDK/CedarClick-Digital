import { s } from './_helper'

// Additional search-visibility services. These are distinct offerings, not
// renamed duplicates of the core SEO, AEO and GEO pages.
export const searchVisibilityServices = [
  s('enterprise-seo', 'Enterprise SEO', {
    tagline: 'Search operations for complex, multi-team websites.',
    summary:
      'Enterprise SEO for large sites with many templates, markets, stakeholders and release cycles. We build governance, prioritisation and monitoring that survive real engineering processes.',
    icon: 'building',
    timeline: 'Ongoing programme',
    deliverables: [
      ['Governance model', 'A shared backlog, owners, release checkpoints and escalation paths across marketing and engineering.'],
      ['Template-level audits', 'Issues grouped by page type so one fix improves thousands of URLs.'],
      ['Monitoring & reporting', 'Index coverage, performance, log-file signals and release regressions tracked continuously.'],
    ],
    faqs: [
      ['How is enterprise SEO different?', 'The work is less about writing one page and more about prioritisation, governance and shipping changes across many teams and templates.'],
      ['Can you work with our product and engineering teams?', 'Yes. We join planning rituals and provide developer-ready tickets with acceptance criteria.'],
    ],
  }),
  s('wordpress-seo', 'WordPress SEO', {
    tagline: 'Make WordPress work for search, not against it.',
    summary:
      'SEO for WordPress sites: theme and plugin performance, template markup, taxonomy structure, content architecture and technical hygiene. We work with your stack rather than replacing it.',
    icon: 'code',
    timeline: '3–8 weeks',
    deliverables: [
      ['Plugin & theme audit', 'SEO plugin configuration, duplicate markup, redirects, sitemaps and performance costs reviewed.'],
      ['Template SEO', 'Canonical, robots, schema and heading logic implemented at the template level.'],
      ['Content cleanup', 'Thin tags, duplicate archives and old posts consolidated or noindexed where appropriate.'],
    ],
    faqs: [
      ['Can you fix a slow WordPress site?', 'Often. We audit plugins, theme assets, caching and hosting, then prioritise changes by impact.'],
      ['Do we need to change hosts?', 'Not automatically. We test the current stack first and recommend a move only when the evidence supports it.'],
    ],
  }),
  s('shopify-seo', 'Shopify SEO', {
    tagline: 'Search visibility for product and collection pages.',
    summary:
      'SEO for Shopify stores: collection architecture, product-page relevance, faceted navigation, image SEO and content that captures demand before shoppers reach a marketplace.',
    icon: 'bag',
    timeline: '4–10 weeks',
    deliverables: [
      ['Collection architecture', 'Category, collection and filter rules designed for crawl efficiency and shopper intent.'],
      ['Product optimisation', 'Titles, descriptions, images, internal links and Product schema handled at scale.'],
      ['Technical Shopify checks', 'Redirects, duplicate URLs, sitemap behaviour and theme performance reviewed.'],
    ],
    faqs: [
      ['Do you work with Shopify Plus?', 'Yes, including larger catalogues and multi-store setups.'],
      ['Can you write copy for thousands of products?', 'We prioritise top revenue pages and use structured templates with human review for the long tail.'],
    ],
  }),
  s('saas-seo', 'SaaS SEO', {
    tagline: 'Turn product complexity into search demand.',
    summary:
      'SEO for SaaS teams: comparison and alternative pages, integration content, use-case clusters and technical foundations. Built to support demos and trials, not just blog traffic.',
    icon: 'cloud',
    timeline: 'Ongoing programme',
    deliverables: [
      ['Use-case architecture', 'Problem, comparison, integration and alternative content mapped to the buyer journey.'],
      ['Product-led technical SEO', 'Rendering, metadata and indexation checked across marketing and product-led pages.'],
      ['Pipeline reporting', 'Content and search performance connected to trials and qualified pipeline where data allows.'],
    ],
    faqs: [
      ['Can you work with a product-led signup flow?', 'Yes. We connect acquisition content to activation and trial data so the programme is judged on more than signups.'],
      ['How do you handle review-site competition?', 'We build credible comparison and alternative pages with clear criteria and honest trade-offs.'],
    ],
  }),
  s('website-migration-seo', 'Website Migration SEO', {
    tagline: 'Move the site without losing the search equity.',
    summary:
      'SEO support for replatforms, domain changes and URL migrations. We plan redirects, preserve equity and monitor indexation before and after launch.',
    icon: 'route',
    timeline: '4–8 weeks',
    deliverables: [
      ['URL inventory & mapping', 'Every important URL mapped to its destination, with redirect rules and priority checks.'],
      ['Pre-launch QA', 'Robots, canonicals, sitemaps, hreflang, rendering and analytics verified in staging.'],
      ['Post-launch monitoring', 'Index coverage, 404s, redirect chains and performance tracked closely after release.'],
    ],
    faqs: [
      ['Can you guarantee no traffic loss?', 'No. Careful migration reduces risk but search systems react in their own way. We monitor and fix issues quickly.'],
      ['When should we involve you?', 'Before the technical plan is final. Redirect architecture is much cheaper to fix before launch.'],
    ],
  }),
  s('image-seo', 'Image SEO', {
    tagline: 'Make visual assets discoverable.',
    summary:
      'Image search and accessibility optimisation: file naming, alt text, captions, compression, structured data and image sitemaps. Useful for e-commerce, travel, food and visual catalogues.',
    icon: 'image',
    timeline: '2–5 weeks',
    deliverables: [
      ['Image audit', 'Alt text quality, file sizes, formats, lazy loading and indexation reviewed.'],
      ['Technical implementation', 'Responsive images, compression, sitemaps and metadata configured correctly.'],
      ['Accessibility review', 'Decorative versus informative images handled with appropriate text alternatives.'],
    ],
    faqs: [
      ['Does image SEO still matter?', 'Yes for visual search, accessibility and page experience. It is usually part of a broader technical programme.'],
      ['Can you optimise user-uploaded images?', 'We can set rules and pipelines; manual review may be needed for high-value pages.'],
    ],
  }),
  s('youtube-seo', 'YouTube SEO', {
    tagline: 'Help the right videos get discovered.',
    summary:
      'YouTube optimisation: titles, thumbnails, chapters, descriptions, transcripts and playlist structure. Designed for both YouTube search and Google video results.',
    icon: 'play',
    timeline: '3–6 weeks',
    deliverables: [
      ['Channel & video audit', 'Titles, thumbnails, descriptions, chapters and retention signals reviewed.'],
      ['Metadata system', 'Repeatable structures for series, playlists and transcripts.'],
      ['Search & discovery plan', 'Topics and formats mapped to real viewer questions.'],
    ],
    faqs: [
      ['Can you guarantee views?', 'No. We improve discoverability and clarity; audience response still depends on the content.'],
      ['Do you produce the videos?', 'We can, through our video practice, or optimise existing footage.'],
    ],
  }),
  s('google-search-console-optimization', 'Search Console Optimization', {
    tagline: 'Use the data you already have.',
    summary:
      'Configuration and analysis of Google Search Console: property setup, sitemaps, performance reporting, index coverage, enhancements and alert workflows.',
    icon: 'search',
    timeline: '1–3 weeks',
    deliverables: [
      ['Property & access setup', 'Domain property, users, sitemaps and verification checked.'],
      ['Performance analysis', 'Query, page and country data turned into a prioritised opportunity list.'],
      ['Monitoring workflow', 'Alerts and a monthly review process for coverage and enhancements.'],
    ],
    faqs: [
      ['Is Search Console enough for SEO?', 'No, but it is a primary first-party data source. We combine it with crawling, analytics and revenue data.'],
      ['Can you clean up old properties?', 'Yes. We audit access and verification, then document what should be kept or removed.'],
    ],
  }),
  s('seo-monitoring', 'SEO Monitoring', {
    tagline: 'Catch regressions before they cost money.',
    summary:
      'Ongoing technical and performance monitoring: index coverage, canonical changes, robots edits, broken links, Core Web Vitals and ranking shifts with alert thresholds.',
    icon: 'activity',
    timeline: 'Monthly',
    deliverables: [
      ['Alert configuration', 'Thresholds for coverage drops, canonical changes, robots edits and performance regressions.'],
      ['Monthly health review', 'A short report on what changed and what needs action.'],
      ['Release checks', 'SEO QA added to significant deployments where possible.'],
    ],
    faqs: [
      ['We already have an SEO agency. Can you monitor independently?', 'Yes. Monitoring can be a standalone assurance layer.'],
      ['Which tools do you use?', 'Search Console, analytics, crawlers and custom checks depending on the stack.'],
    ],
  }),
  s('featured-snippet-optimization', 'Featured Snippet Optimization', {
    tagline: 'Shape content for direct answer placement.',
    summary:
      'AEO work focused on featured snippets and direct answers: question-led headings, concise definitions, lists, tables and evidence that makes a passage easy to select.',
    icon: 'star',
    timeline: '3–6 weeks',
    deliverables: [
      ['Snippet opportunity map', 'Questions where the site has a credible chance to appear.'],
      ['Answer formatting', 'Definitions, steps, comparisons and tables structured for extraction.'],
      ['Measurement', 'Snippet presence tracked alongside rankings and qualified traffic.'],
    ],
    faqs: [
      ['Can you guarantee a featured snippet?', 'No. Search engines decide placement. We improve the clarity and evidence of the page.'],
      ['Does this hurt conversions?', 'A zero-click answer can reduce visits. We prioritise questions where visibility still supports the business.'],
    ],
  }),
  s('people-also-ask-optimization', 'People Also Ask Optimization', {
    tagline: 'Cover the follow-up questions buyers ask.',
    summary:
      'Research and content structure for People Also Ask: related questions, concise answers, supporting depth and internal links that keep the topic connected.',
    icon: 'message',
    timeline: '3–6 weeks',
    deliverables: [
      ['PAA research', 'Question clusters mapped to existing pages and content gaps.'],
      ['Answer blocks', 'Short direct answers with links to deeper sections or related pages.'],
      ['Coverage tracking', 'Presence and question expansion reviewed over time.'],
    ],
    faqs: [
      ['Should every question get its own page?', 'No. Many questions belong inside a strong existing page. We avoid thin duplicate URLs.'],
      ['How often do PAA results change?', 'Frequently. We track patterns rather than treating one appearance as permanent.'],
    ],
  }),
  s('voice-search-optimization', 'Voice Search Optimization', {
    tagline: 'Write for the way people speak.',
    summary:
      'Conversational search optimisation for voice assistants: natural-language questions, local intent, concise answers and clear entity information.',
    icon: 'mic',
    timeline: '3–6 weeks',
    deliverables: [
      ['Conversational query research', 'How people phrase spoken questions in the category and market.'],
      ['Answer-first content', 'Short, speakable answers with location and entity context.'],
      ['Local & mobile checks', 'Profile accuracy, mobile speed and accessibility reviewed.'],
    ],
    faqs: [
      ['Which assistants do you optimise for?', 'We focus on the underlying search and answer systems rather than one device.'],
      ['Can voice search be measured directly?', 'Direct attribution is limited. We use query patterns, calls and profile actions as proxies.'],
    ],
  }),
  s('faq-optimization', 'FAQ Optimization', {
    tagline: 'Turn FAQs into useful, retrievable answers.',
    summary:
      'Audit, rewrite and structure FAQ content so it answers real questions, reduces support contact and is eligible for rich results where guidelines allow.',
    icon: 'list',
    timeline: '2–4 weeks',
    deliverables: [
      ['Question audit', 'Real support, sales and search questions gathered and deduplicated.'],
      ['Answer rewrites', 'Direct answers with context, links and clear ownership.'],
      ['FAQ schema', 'Accurate FAQPage markup only where the content is visible and eligible.'],
    ],
    faqs: [
      ['Does FAQ schema still get rich results?', 'Eligibility changes. We implement accurate markup and do not promise a specific display.'],
      ['Where should FAQs live?', 'On the page where the question is relevant, not a single catch-all page.'],
    ],
  }),
  s('entity-seo', 'Entity SEO', {
    tagline: 'Make the business easy to identify and verify.',
    summary:
      'Entity clarity across the web: consistent company facts, named people, service categories, locations, structured data and third-party corroboration.',
    icon: 'brain',
    timeline: '3–8 weeks',
    deliverables: [
      ['Entity audit', 'Owned and third-party descriptions of the business compared.'],
      ['Fact sheet & schema', 'A canonical set of facts and appropriate Organization/LocalBusiness markup.'],
      ['Corroboration plan', 'Directories, profiles and PR targets that should repeat the same facts.'],
    ],
    faqs: [
      ['Is entity SEO the same as brand SEO?', 'It overlaps. Entity work focuses on how machines identify and connect the business to its services and people.'],
      ['Can you guarantee a knowledge panel?', 'No. Google controls knowledge panels; we improve the underlying evidence.'],
    ],
  }),
  s('ai-answer-visibility-audit', 'AI Answer Visibility Audit', {
    tagline: 'Measure what AI systems say about you.',
    summary:
      'A structured audit of brand visibility across AI answer surfaces. We record a fixed prompt panel, accuracy, citations, omissions and competitor presence — without claiming control over any model.',
    icon: 'scan',
    timeline: '2–4 weeks',
    deliverables: [
      ['Prompt panel', 'A stable set of category, comparison, problem and brand prompts.'],
      ['Visibility record', 'Mentions, accuracy, links, position and cited sources per prompt.'],
      ['Priority actions', 'The evidence, entity and content changes worth making first.'],
    ],
    faqs: [
      ['Can you guarantee AI citations?', 'No. Generative answers vary and are controlled by the platforms. We improve the evidence base and measure patterns.'],
      ['How often should the audit run?', 'Quarterly is usually enough for a trend; monthly for active programmes.'],
    ],
  }),
  s('chatgpt-search-visibility', 'ChatGPT Search Visibility', {
    tagline: 'Understand how ChatGPT describes and cites you.',
    summary:
      'Visibility work for ChatGPT search and browsing experiences: entity consistency, crawl access, citation-worthy content and a repeatable prompt panel for measurement.',
    icon: 'bot',
    timeline: '4–8 weeks',
    deliverables: [
      ['Access & crawl review', 'Robots and content accessibility checked for the crawlers you choose to allow.'],
      ['Citation assets', 'Original evidence, clear definitions and comparison content that models can quote.'],
      ['Prompt panel', 'A fixed set of buyer prompts recorded before and after changes.'],
    ],
    faqs: [
      ['Do you block or allow AI crawlers?', 'That is your business decision. We explain the trade-offs between control, citation and referral traffic.'],
      ['Can you guarantee inclusion?', 'No. We improve discoverability and accuracy; the platform decides what it returns.'],
    ],
  }),
  s('google-ai-overviews-optimization', 'Google AI Overviews Optimization', {
    tagline: 'Improve eligibility for AI-generated search summaries.',
    summary:
      'Content and technical work aimed at Google AI features: clear answers, named expertise, structured data, crawlable content and measurement of AI overview presence.',
    icon: 'sparkles',
    timeline: '4–8 weeks',
    deliverables: [
      ['AI feature audit', 'Pages reviewed for extractability, evidence and entity clarity.'],
      ['Content restructuring', 'Direct answers, supporting detail and source references.'],
      ['Visibility tracking', 'A fixed query panel recording AI overview presence where available.'],
    ],
    faqs: [
      ['Does this replace technical SEO?', 'It builds on SEO foundations but focuses on being selected inside a generated summary.'],
      ['Can you force an AI overview?', 'No. Google controls the feature and its sources.'],
    ],
  }),
  s('gemini-search-visibility', 'Gemini Search Visibility', {
    tagline: 'Make the evidence clearer for Gemini experiences.',
    summary:
      'Visibility preparation for Gemini and Google’s AI surfaces: entity consistency, source quality, structured facts and content that is easy to verify and cite.',
    icon: 'gem',
    timeline: '4–8 weeks',
    deliverables: [
      ['Evidence review', 'Owned pages and third-party sources compared for consistency.'],
      ['Content improvements', 'Definitions, comparisons and expert explanations strengthened.'],
      ['Measurement panel', 'Prompts recorded to track mentions, accuracy and citations.'],
    ],
    faqs: [
      ['Can you optimise directly for Gemini?', 'We can improve the public evidence and technical access. We cannot control the model’s output.'],
      ['Does this overlap with Google SEO?', 'Yes. The foundations are shared; the content and evidence emphasis differs.'],
    ],
  }),
  s('perplexity-visibility', 'Perplexity Visibility', {
    tagline: 'Earn accurate mentions in cited answers.',
    summary:
      'Visibility work for Perplexity and similar cited-answer engines: source quality, clear facts, independent corroboration and a measured prompt panel.',
    icon: 'telescope',
    timeline: '4–8 weeks',
    deliverables: [
      ['Source audit', 'Which pages and third-party sources inform current answers.'],
      ['Citation-ready content', 'Original data and definitive explanations with clear attribution.'],
      ['Prompt tracking', 'Mentions, links and accuracy recorded over time.'],
    ],
    faqs: [
      ['Does Perplexity favour certain sources?', 'It cites the sources it retrieves. We focus on being accurate, accessible and corroborated.'],
      ['Can you remove a wrong citation?', 'We can correct our own content and pursue updates elsewhere. Third-party pages are outside our control.'],
    ],
  }),
  s('ai-citation-optimization', 'AI Citation Optimization', {
    tagline: 'Make your pages easier to quote accurately.',
    summary:
      'Structured, evidence-led content designed to be cited by AI systems: clear definitions, original data, named expertise, dates and source transparency.',
    icon: 'quote',
    timeline: '4–8 weeks',
    deliverables: [
      ['Citation audit', 'Existing pages assessed for quotable, verifiable statements.'],
      ['Evidence formatting', 'Stats, definitions and claims given context, dates and sources.'],
      ['Corroboration', 'Third-party mentions and profiles aligned with the same facts.'],
    ],
    faqs: [
      ['What makes content citable?', 'Specificity, clarity, named expertise and verifiable evidence. Generic summaries are easy to replace.'],
      ['Do you fabricate statistics?', 'Never. If we lack data, we say so or recommend original research.'],
    ],
  }),
  s('brand-entity-optimization', 'Brand Entity Optimization', {
    tagline: 'One consistent identity across the web.',
    summary:
      'Align the company name, description, services, people and locations across owned and third-party profiles so search and AI systems see one coherent entity.',
    icon: 'building',
    timeline: '3–6 weeks',
    deliverables: [
      ['Fact inventory', 'Every public profile and description catalogued.'],
      ['Canonical facts', 'Approved descriptions, categories and people documented.'],
      ['Profile updates', 'Priority directories, social profiles and partner pages corrected.'],
    ],
    faqs: [
      ['Which profiles matter most?', 'Website, Google Business Profile, LinkedIn, major directories and industry-specific listings usually come first.'],
      ['How long does alignment take?', 'Owned profiles are fast; third-party updates depend on each platform.'],
    ],
  }),
  s('topical-authority-development', 'Topical Authority Development', {
    tagline: 'Build depth around the subjects you want to own.',
    summary:
      'A structured content programme that covers a topic thoroughly: pillar pages, supporting articles, internal links and original expertise rather than volume for its own sake.',
    icon: 'layers',
    timeline: 'Ongoing programme',
    deliverables: [
      ['Topic map', 'Priority clusters, questions and content types mapped to intent.'],
      ['Pillar & support plan', 'Hub pages and supporting articles with clear internal links.'],
      ['Quality review', 'Originality, evidence, author visibility and refresh cadence.'],
    ],
    faqs: [
      ['How much content do we need?', 'Enough to answer the topic credibly, not a fixed number. Quality and coverage matter more than volume.'],
      ['Can you refresh existing content?', 'Yes. Consolidation and refresh often outperform publishing another thin article.'],
    ],
  }),
  s('ai-search-content-optimization', 'AI Search Content Optimization', {
    tagline: 'Write for both people and retrieval systems.',
    summary:
      'Rewrite priority pages for AI-assisted search: answer-first structure, explicit conclusions, entity clarity, tables and evidence — without turning the page into keyword soup.',
    icon: 'pen',
    timeline: '3–8 weeks',
    deliverables: [
      ['Page prioritisation', 'High-value pages selected by intent and current performance.'],
      ['Rewrite briefs', 'Structure, questions, evidence and internal links defined.'],
      ['Human editing', 'Drafts checked for accuracy, voice and usefulness before publication.'],
    ],
    faqs: [
      ['Is this AI-written content?', 'AI may assist research, but the page is briefed and edited by a human. We do not publish unreviewed output.'],
      ['Will this hurt readability?', 'The goal is the opposite: clearer answers and better structure for humans first.'],
    ],
  }),
  s('generative-search-audit', 'Generative Search Audit', {
    tagline: 'A baseline for AI search visibility.',
    summary:
      'An audit of how generative search systems describe the brand, which sources they cite and where the evidence is thin, inconsistent or missing.',
    icon: 'scan',
    timeline: '2–4 weeks',
    deliverables: [
      ['Prompt baseline', 'A fixed buyer-question panel across major AI surfaces.'],
      ['Source analysis', 'Cited pages, competitor presence and factual errors recorded.'],
      ['Action plan', 'Entity, content and PR priorities ranked by likely impact.'],
    ],
    faqs: [
      ['Can results be reproduced exactly?', 'No. Generative answers vary. We report patterns and direction, not deterministic rankings.'],
      ['Is this useful for a small business?', 'Yes, especially where buyers research through AI assistants before contacting a provider.'],
    ],
  }),
  s('ai-brand-mention-monitoring', 'AI Brand Mention Monitoring', {
    tagline: 'Track how AI answers change over time.',
    summary:
      'A repeatable monitoring process for brand mentions and citations across AI answer surfaces, with monthly reporting on accuracy, omissions and competitor share.',
    icon: 'bell',
    timeline: 'Monthly',
    deliverables: [
      ['Monitoring panel', 'Stable prompts and recording rules.'],
      ['Monthly report', 'Mentions, accuracy, citations and notable changes.'],
      ['Escalation', 'Factual errors and high-risk misdescriptions flagged for action.'],
    ],
    faqs: [
      ['Which platforms do you monitor?', 'Google AI surfaces, ChatGPT, Gemini and Perplexity, depending on your market.'],
      ['How is this different from social listening?', 'It focuses on AI-generated answers and citations rather than public posts and sentiment.'],
    ],
  }),
]
