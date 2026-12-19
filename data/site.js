export const site = {
  name: 'Cedar Click',
  shortName: 'Cedar Click',
  legalName: 'Cedar Click',
  tagline: 'Digital marketing that clicks.',
  description:
    'Cedar Click is a privately held, full-service digital marketing company covering SEO, AEO, GEO, paid media, content, social, web and AI automation.',
  url: 'https://cedarclick.netlify.app',
  // Contact details are intentionally centralised here. Replace the placeholders
  // with verified business details before launch.
  email: 'ItxMDK@proton.me',
  phone: null,
  phoneHref: null,
  address: 'Remote-first · Worldwide',
  addressLine: 'Worldwide',
  country: 'Worldwide',
  hours: 'Flexible across client time zones',
  // Only add verified profiles. An empty array hides the social links in the UI.
  socials: [],
}

export const navLinks = [
  { href: '/services', label: 'Services', hasMenu: true },
  { href: '/industries', label: 'Industries' },
  { href: '/work', label: 'Work' },
  { href: '/blog', label: 'Blog' },
  { href: '/articles', label: 'Articles' },
  { href: '/about', label: 'About' },
]

// Capability facts only. No client counts, ratings or performance claims are
// published until they can be verified.
// The services count below is verified against the catalogue by
// scripts/audit-data.mjs so the homepage, about page and schema can never drift
// from the real number of service routes.
export const stats = [
  { value: '170', label: 'services offered' },
  { value: '12', label: 'service categories' },
  { value: '3', label: 'search disciplines' },
  { value: 'Worldwide', label: 'service coverage' },
]

export const marqueeItems = [
  'SEO',
  'Answer Engine Optimization',
  'Generative Engine Optimization',
  'Paid Media',
  'Content Strategy',
  'Social Media',
  'Email & Lifecycle',
  'Web & CRO',
  'Analytics',
  'AI Automation',
  'Digital PR',
  'Conversion Optimization',
]

export const processSteps = [
  {
    number: '01',
    title: 'Discover & audit',
    duration: '1–2 weeks',
    description:
      'We map the business goal, the buyer, the funnel and the evidence. You leave with a clear diagnosis of what is working, what is wasting money and what deserves to happen first.',
    deliverables: ['Stakeholder workshop', 'Channel & funnel audit', 'Baseline metrics'],
  },
  {
    number: '02',
    title: 'Strategy & plan',
    duration: '1–2 weeks',
    description:
      'The diagnosis becomes a prioritised plan: channels, messages, content, budget logic and the measures that will decide whether the work is succeeding.',
    deliverables: ['90-day roadmap', 'Messaging & offer', 'Measurement plan'],
  },
  {
    number: '03',
    title: 'Execute',
    duration: 'Ongoing',
    description:
      'Campaigns, content, creative and technical work ship in a visible weekly rhythm. You see real work in real channels, not a status deck about work.',
    deliverables: ['Live campaigns', 'Published content', 'Weekly progress notes'],
  },
  {
    number: '04',
    title: 'Measure & scale',
    duration: 'Monthly',
    description:
      'We review what moved, what did not and why. Budget and effort shift toward the channels that create qualified demand — and away from the ones that only look busy.',
    deliverables: ['Monthly review', 'Test backlog', 'Next-quarter plan'],
  },
]

export const principles = [
  {
    title: 'Senior people, doing the work',
    description:
      'The strategist who audits your account is the person who runs it. No layers of account managers translating decisions into busywork.',
  },
  {
    title: 'Measurable over impressive',
    description:
      'We agree the numbers that matter before we start, then optimise against them. A beautiful campaign that cannot be measured is a hobby.',
  },
  {
    title: 'One team, one plan',
    description:
      'Search, paid, content, web and analytics sit together. That removes the gap where agencies blame each other for the same broken funnel.',
  },
  {
    title: 'No black boxes',
    description:
      'You own the ad accounts, analytics, content and data. If you ever leave, you leave with everything.',
  },
]

// Client-experience standards — not testimonials. We do not publish invented
// quotes. Verified client feedback is shared only with written permission.
export const commitments = [
  {
    title: 'A named senior lead',
    description:
      'The person who scopes your engagement stays close to the work. You always know who is accountable.',
  },
  {
    title: 'A written scope first',
    description:
      'Deliverables, assumptions, exclusions and the review cadence are agreed before work begins.',
  },
  {
    title: 'Your accounts stay yours',
    description:
      'Ad accounts, analytics, content, code and data remain under your ownership and control.',
  },
  {
    title: 'Plain monthly reporting',
    description:
      'What changed, why it changed and what happens next. No forty-page vanity deck.',
  },
  {
    title: 'No invented proof',
    description:
      'We publish results only when the client approves the facts. References are available on request.',
  },
  {
    title: 'Security by default',
    description:
      'Least-privilege access, no secrets in repositories and documented data handling.',
  },
]

// Practice structure, not fabricated biographies.
export const practices = [
  {
    title: 'Search & AI Visibility',
    icon: 'search',
    tone: 'brand',
    description:
      'Technical SEO, content architecture, local and international search, AEO and GEO — measured as one visibility programme.',
  },
  {
    title: 'Paid Media',
    icon: 'megaphone',
    tone: 'amber',
    description:
      'Google, Meta, LinkedIn, TikTok, Amazon and programmatic campaigns built around qualified demand and contribution margin.',
  },
  {
    title: 'Content & Brand',
    icon: 'pen',
    tone: 'coral',
    description:
      'Positioning, messaging, editorial strategy, long-form content and brand systems that make a business easier to understand.',
  },
  {
    title: 'Social & Community',
    icon: 'users',
    tone: 'sky',
    description:
      'Channel strategy, always-on publishing, creator partnerships, short-form video and community care.',
  },
  {
    title: 'Lifecycle & Automation',
    icon: 'mail',
    tone: 'violet',
    description:
      'Email, SMS, CRM, lead nurturing and AI-assisted workflows that turn one-time buyers into repeat customers.',
  },
  {
    title: 'Web, CRO & Analytics',
    icon: 'monitor',
    tone: 'emerald',
    description:
      'Websites, landing pages, conversion experiments, tracking, dashboards and measurement you can trust.',
  },
]

export const values = [
  {
    title: 'Outcomes are the brief',
    description:
      'We start with the business result and work backwards. Activity is not progress, and a busy calendar is not a strategy.',
  },
  {
    title: 'Clarity beats cleverness',
    description:
      'We write plainly, present honestly and avoid jargon. If we cannot explain a decision simply, we do not understand it yet.',
  },
  {
    title: 'Own the number',
    description:
      'Every programme has a named owner and a metric. When something underperforms, we say so before the client has to ask.',
  },
  {
    title: 'Leave it better',
    description:
      'Every handover includes documentation, training and systems your team can run without us. Dependency is not a retention strategy.',
  },
]

export const faqs = [
  {
    q: 'How quickly can we start?',
    a: 'Most engagements begin within one to two weeks of the first call. Audits and strategy sprints can start sooner when access is ready.',
  },
  {
    q: 'Do you work with businesses outside your home market?',
    a: 'Yes. Cedar Click is remote-first and works with clients worldwide. Meetings are scheduled to overlap with your time zone, and communication is async-friendly.',
  },
  {
    q: 'Why do you not publish prices?',
    a: 'Because the honest answer depends on scope, competition, market and what already exists. A fixed public price would either be wrong for most businesses or force us to sell a package that does not fit. We scope the work first, then give a clear written proposal with no hidden line items.',
  },
  {
    q: 'Do you guarantee rankings, traffic or AI citations?',
    a: 'No. Search engines and AI systems control their own results. We commit to a clear plan, transparent reporting and measurable progress against agreed baselines. Anyone who guarantees inclusion is selling something they cannot control.',
  },
  {
    q: 'Who owns the accounts, content and data?',
    a: 'You do. Ad accounts, analytics, content, creative files and CRM data remain yours. We work with access you can revoke at any time.',
  },
  {
    q: 'How do you report on performance?',
    a: 'A short monthly review tied to agreed KPIs, plus a live dashboard where useful. We report what changed, why it changed and what we are doing next — not a forty-page deck.',
  },
  {
    q: 'Can you work with our in-house team?',
    a: 'Often that is the best arrangement. We can lead a channel, embed alongside your marketers, or train the team and hand over the system.',
  },
  {
    q: 'Do you use AI in your work?',
    a: 'Yes, where it improves speed or quality — research, drafting, reporting and workflow automation. Every public-facing deliverable is reviewed by a human who understands the subject and your voice.',
  },
  {
    q: 'Can we see case studies or testimonials?',
    a: 'We publish case studies and client quotes only with written permission and verified facts. During a proposal conversation we can share relevant references and explain exactly what was measured.',
  },
  {
    q: 'What happens after a campaign or retainer ends?',
    a: 'You keep the accounts, assets, documentation and learning. We can hand over to your team, continue on a new scope, or leave quietly. There is no hostage clause.',
  },
]

export const contactReasons = [
  'SEO, AEO or GEO',
  'Paid media & advertising',
  'Content & brand',
  'Social media',
  'Website, design or CRO',
  'Email & lifecycle marketing',
  'Full growth programme',
  'Free website audit',
  'Request a consultation',
  'Something else',
]

// Page-specific FAQ sets.
//
// The same question answered verbatim on several URLs competes with itself in
// search and produces near-duplicate FAQPage markup. Each commercial page
// therefore gets questions that match the intent of that page only. The shared
// agency-level set in `faqs` above stays on `/faq` and the homepage.

export const contactFaqs = [
  {
    q: 'What happens after I send the contact form?',
    a: 'A senior member of the team reads it — not a chatbot and not a sales development rep. You get a reply within one business day, usually with two or three clarifying questions and an honest view of whether we are the right fit.',
  },
  {
    q: 'How much detail should I include?',
    a: 'The business goal, the constraint you have noticed and any deadline is enough. You do not need a finished brief, a media plan or a deck. If you already know which service you want, name it; if not, describe the problem and we will suggest the shortest credible path.',
  },
  {
    q: 'Can I reach you another way?',
    a: 'Yes. Email works best for anything that needs detail or attachments. If your question is simple, a short email is faster than a call for both of us. There is no phone line or office visit — Cedar Click is remote-first and works across time zones.',
  },
  {
    q: 'Do you sign NDAs before a first conversation?',
    a: 'Yes, if you need one. Send yours with the enquiry or ask for a mutual NDA. We can discuss the shape of a problem without seeing confidential commercial data, so a first call is usually possible before paperwork.',
  },
]

export const consultationFaqs = [
  {
    q: 'What actually happens in the consultation?',
    a: 'A 30–45 minute working conversation with the practice lead who would run the work. We map the goal, the constraint and what has already been tried, then outline what we would do first and what we would deliberately leave alone. It is a diagnostic, not a pitch.',
  },
  {
    q: 'Is the consultation free, and is there an obligation?',
    a: 'It is free and there is no obligation. If we think a smaller scope, a different agency or your in-house team is the better answer, we will say so in the call rather than after three follow-ups.',
  },
  {
    q: 'Who will be on the call?',
    a: 'The senior lead for the relevant discipline, plus whoever from your side knows the commercial context. We do not send a separate salesperson, because the person who scopes the work is the person who delivers it.',
  },
  {
    q: 'What should I prepare?',
    a: 'Useful, not mandatory: your main commercial goal, the channels you already run, access to analytics if you want a live view, and the one number that would tell you this engagement worked. If you have none of that yet, the call is still worth having.',
  },
  {
    q: 'How soon can we start after the call?',
    a: 'Most engagements begin within one to two weeks of an agreed scope. Audits and strategy sprints can start sooner when access is ready. You receive a written proposal with deliverables, assumptions and exclusions before anything begins.',
  },
  {
    q: 'What if we are not ready to buy?',
    a: 'Then we will tell you what to fix first without us. Several useful actions are usually available before any budget is committed, and saying so costs us a sale but earns the next conversation.',
  },
]

// Homepage questions. Deliberately different from `/faq` so the two URLs do not
// publish identical FAQPage markup. These are the questions a first-time
// visitor arrives with, not the deeper engagement questions on /faq.
export const homeFaqs = [
  {
    q: 'What does Cedar Click actually do?',
    a: 'We plan and run digital marketing for businesses that need qualified demand: search visibility (SEO, AEO and GEO), paid media, content, social, lifecycle email, web and conversion work, and the analytics that tie them together. You can start with one discipline or run several as one programme.',
  },
  {
    q: 'Who is this built for?',
    a: 'Local businesses, e-commerce stores, B2B and SaaS teams and professional practices. The common thread is a business with a real offer and a clear growth constraint, rather than someone looking for the cheapest possible retainer.',
  },
  {
    q: 'How is the work priced?',
    a: 'Scoped per engagement. There is no public price list because the honest number depends on competition, market and what already exists. You receive a written proposal with deliverables, assumptions and exclusions before anything begins.',
  },
  {
    q: 'How quickly do results appear?',
    a: 'Paid media and technical fixes can move within days to weeks. Content and authority usually compound over three to six months. We agree a baseline and review cadence up front so progress is judged against evidence rather than impressions.',
  },
  {
    q: 'What if it does not work?',
    a: 'We report against the baseline we set, say so early when something underperforms, and you keep every account, asset and piece of documentation throughout. There is no hostage clause and no long notice period designed to trap you.',
  },
]

// Process questions. `/process` explains how work is delivered, so its FAQs
// stay about delivery rather than repeating the commercial set on /faq.
export const processFaqs = [
  {
    q: 'How long is the first phase?',
    a: 'Discovery and audit usually takes one to two weeks, depending on the number of channels, how much access we are given and how quickly your team can join a workshop. You receive a written diagnosis before any implementation begins.',
  },
  {
    q: 'Do we have to commit to all four phases?',
    a: 'No. Many engagements stop after the diagnosis because it answers the question that was blocking a decision. Others start with strategy and implement in-house. We will tell you when stopping is the sensible option.',
  },
  {
    q: 'What do we actually see each week?',
    a: 'Work in progress rather than a status deck: tickets moving, content in review, campaigns live, test results and the next week planned. You get a short written note so decisions are traceable.',
  },
  {
    q: 'Who is accountable if a phase slips?',
    a: 'The named senior lead for the engagement. If something is going to miss, you hear it from them before the deadline rather than in the next monthly review.',
  },
]

// Engagement-model questions. `/engagement` covers scoping and commercials, so
// it asks what buyers need before signing rather than what /faq already covers.
export const engagementFaqs = [
  {
    q: 'What are the three engagement shapes?',
    a: 'A focused sprint with a defined finish line, a monthly partnership for continuous work, and an embedded arrangement where we join your team inside your tools and rituals. The shape should follow the problem, not the other way around.',
  },
  {
    q: 'How is scope agreed?',
    a: 'In writing, before work starts. The proposal states deliverables, the team, assumptions, exclusions, the review cadence and what would count as success. Anything outside that scope is a separate conversation, not a surprise invoice.',
  },
  {
    q: 'What are the notice terms?',
    a: 'Retainers run on a short, stated notice period — typically one month — and there is no exit fee. You keep accounts, assets, documentation and data throughout, so leaving is straightforward by design.',
  },
  {
    q: 'Can the engagement change shape later?',
    a: 'Yes, and it often should. A sprint frequently turns into a partnership once the diagnosis is clear, and a partnership can step back to advisory work. We review the shape at each quarterly outcomes review.',
  },
]

export const servicesFaqs = [
  {
    q: 'How do I choose between similar services?',
    a: 'Start from the constraint, not the label. If organic visibility is the bottleneck, the SEO cluster is the likely entry point. If traffic arrives but does not convert, the web and CRO services matter more. The detail pages explain scope and boundaries; a short conversation usually settles the rest.',
  },
  {
    q: 'Can services be combined into one engagement?',
    a: 'Yes, and they often should be. Search, content and web work share foundations, so running them as one programme avoids the gap where two suppliers fix the same problem twice or blame each other for it.',
  },
  {
    q: 'Are all listed services delivered in-house?',
    a: 'The strategy, search, content, analytics and paid work is led in-house by a named senior lead. Where a service needs specialist production — video, photography or a specific platform build — we say so and either bring in a vetted specialist or work with your existing partner.',
  },
  {
    q: 'Why is there no price list?',
    a: 'Because a fixed public price would either be wrong for most businesses or force us to sell a package that does not fit. Scope, competition and what already exists change the number. You get a clear written proposal with no hidden line items before work begins.',
  },
]

export const growthPillars = [
  {
    key: 'seo',
    label: 'SEO',
    title: 'Search Engine Optimization',
    href: '/services/seo',
    description:
      'Rank for the queries that already carry buying intent. Technical foundations, content architecture and authority that compounds.',
  },
  {
    key: 'aeo',
    label: 'AEO',
    title: 'Answer Engine Optimization',
    href: '/services/answer-engine-optimization',
    description:
      'Be the direct answer in snippets, People Also Ask, voice search and AI answer surfaces — with clear, verifiable expertise.',
  },
  {
    key: 'geo',
    label: 'GEO',
    title: 'Generative Engine Optimization',
    href: '/services/generative-engine-optimization',
    description:
      'Improve the clarity and consistency of the evidence AI systems use about your brand. We never promise guaranteed citations.',
  },
]

export const industries = [
  'Real estate',
  'Healthcare',
  'SaaS',
  'E-commerce',
  'Education',
  'Finance',
  'Hospitality',
  'Professional services',
  'Manufacturing',
  'Non-profit',
  'Travel',
  'Startups',
]
