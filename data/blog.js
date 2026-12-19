export const blogPosts = [
  {
    slug: 'google-ai-mode-changed-the-click',
    title: 'Google’s AI Mode changed the click. Here is what to measure now.',
    excerpt:
      'Impressions are rising while clicks fall. That is not automatically a crisis — but it does mean your old dashboard is answering the wrong question.',
    category: 'Search & AI',
    date: '2026-12-04',
    updated: '2026-12-04',
    readTime: '5 min read',
    author: 'Cedar Click Editorial',
    authorRole: 'Editorial team',
    tone: 'brand',
    featured: true,
    content: [
      {
        paragraphs: [
          'AI-generated answers now sit at the top of a growing share of informational queries. The result is a pattern many marketing teams are seeing in Search Console: impressions climb, average position looks healthy, and clicks quietly decline.',
          'The instinct is to panic about traffic. The more useful response is to separate demand that ends on the results page from demand that still needs a destination.',
        ],
      },
      {
        heading: 'Split your queries into three jobs',
        paragraphs: [
          'Not every search has the same commercial job. We sort priority queries into three groups: research, comparison and action.',
        ],
        list: [
          'Research queries (“what is answer engine optimization”) increasingly end in an AI summary. Visibility matters, clicks less so.',
          'Comparison queries (“best CRM for agencies”) still produce clicks, but the shortlist is shaped by what the answer cites.',
          'Action queries (“CRM implementation agency in your city”) remain high-intent and are far less likely to be fully answered on the page.',
        ],
        after: [
          'If your traffic mix is heavily research-led, a click decline may be structural. Replacing that traffic with more comparison and action content is a strategy decision, not a reporting tweak.',
        ],
      },
      {
        heading: 'Measure citation, not just position',
        paragraphs: [
          'We now track a fixed panel of buyer prompts across Google AI overviews, ChatGPT, Gemini and Perplexity. For each prompt we record whether the brand is mentioned, linked, described accurately or absent. That panel sits alongside rankings in the monthly review.',
          'It is imperfect and non-deterministic. It is still more useful than pretending a ranking position describes the whole journey.',
        ],
      },
      {
        heading: 'Protect the pages that still earn clicks',
        paragraphs: [
          'Comparison pages, pricing pages, local service pages and anything with a genuine transaction intent deserve investment. Make the next step obvious, keep the facts current and give people a reason to visit rather than accept the summary.',
          'The blunt version: stop spending equal effort on pages whose only outcome is a paragraph in someone else’s answer. Put the effort where a click still changes the decision.',
        ],
      },
    ],
  },
  {
    slug: 'five-blocks-of-an-answer-ready-page',
    title: 'AEO in practice: five blocks every answer-ready page needs',
    excerpt:
      'Answer engines do not reward keyword density. They reward pages that are easy to extract, verify and trust. Here is the structure we use.',
    category: 'AEO',
    date: '2026-11-28',
    updated: '2026-11-28',
    readTime: '6 min read',
    author: 'Cedar Click Editorial',
    authorRole: 'Editorial team',
    tone: 'sky',
    featured: true,
    content: [
      {
        paragraphs: [
          'Answer Engine Optimization is often reduced to “add an FAQ section”. That helps, but it misses the point. AEO is about making the evidence chain obvious enough that a system can select your page as the answer.',
          'These are the five blocks we check on every priority page.',
        ],
      },
      {
        heading: '1. A direct answer in the first 60 words',
        paragraphs: [
          'State the answer plainly before the context. If the question is “what does AEO mean?”, the opening paragraph should define it without forcing a reader or a parser to hunt through a story about the history of search.',
        ],
      },
      {
        heading: '2. A named, credible author',
        paragraphs: [
          'Answer systems increasingly look for evidence that a real expert wrote the page. A named author with a role, relevant experience and a linked profile is stronger than an anonymous “editorial team”. Add the date the page was last reviewed.',
        ],
      },
      {
        heading: '3. Specific evidence, not adjectives',
        paragraphs: [
          'Numbers, examples, screenshots, named tools and stated limitations all make a claim easier to verify. “We improved performance” is not evidence. “LCP fell from 4.1s to 1.9s on a mid-range Android device” is.',
        ],
      },
      {
        heading: '4. Structure that survives extraction',
        paragraphs: [
          'Use descriptive H2s phrased like real questions. Keep one idea per paragraph. Put lists where a list is the honest format. Add FAQ and Article schema only where it accurately describes visible content.',
        ],
      },
      {
        heading: '5. Consistent facts across the web',
        paragraphs: [
          'Your about page, LinkedIn, directory listings, press mentions and review profiles should agree on what you do, who you serve and where you operate. Contradictions reduce confidence — for humans and for models.',
          'AEO is not a trick layered on at the end. It is the discipline of making your expertise legible. That is also a decent definition of good publishing.',
        ],
      },
    ],
  },
  {
    slug: 'stop-reporting-average-position',
    title: 'Why we stopped reporting average position',
    excerpt:
      'It moves when you add keywords, hides the pages that matter and says nothing about revenue. A better search report in four numbers.',
    category: 'Analytics',
    date: '2026-11-20',
    updated: '2026-11-20',
    readTime: '4 min read',
    author: 'Cedar Click Editorial',
    authorRole: 'Editorial team',
    tone: 'violet',
    featured: false,
    content: [
      {
        paragraphs: [
          'Average position is one of the most reported and least useful SEO metrics. It changes when you add or remove tracked keywords, it blends branded and non-branded demand, and it says nothing about whether the people who clicked became customers.',
          'We still look at rankings at the page and query-cluster level. We no longer put a single average position in front of a client as a headline.',
        ],
      },
      {
        heading: 'What we report instead',
        list: [
          'Non-branded qualified sessions: organic visits from commercial and comparison queries, excluding brand terms.',
          'Assisted pipeline: contacts, trials or enquiries where organic search appeared in the path.',
          'Answer visibility: the share of a fixed buyer-prompt panel where the brand is mentioned or cited.',
          'Content efficiency: qualified sessions per published asset, reviewed quarterly.',
        ],
        after: [
          'Four numbers will not explain everything, but they force a better conversation than a rank that can move for administrative reasons.',
        ],
      },
      {
        heading: 'Keep the diagnostic layer',
        paragraphs: [
          'This is not an argument for ignoring rankings. We still inspect position changes to diagnose a drop, spot a cannibalised query or find a page that deserves a refresh. The difference is that rankings are a diagnostic, not the scoreboard.',
        ],
      },
      {
        heading: 'Make the definition visible',
        paragraphs: [
          'Every metric in the report has a written definition and an owner. If a number changes because the definition changed, we say so on the slide. Most trust problems in reporting are definition problems wearing a data costume.',
        ],
      },
    ],
  },
  {
    slug: 'geo-audit-what-ai-says-about-your-brand',
    title: 'GEO audit: how to check what AI actually says about your brand',
    excerpt:
      'A practical 60-minute audit for ChatGPT, Gemini and Perplexity — including the prompts to use and the mistakes to look for.',
    category: 'GEO',
    date: '2026-11-12',
    updated: '2026-11-12',
    readTime: '6 min read',
    author: 'Cedar Click Editorial',
    authorRole: 'Editorial team',
    tone: 'emerald',
    featured: false,
    content: [
      {
        paragraphs: [
          'Most brands have no idea what generative engines say about them. They know their Google rankings. They may have looked at one ChatGPT answer once. That is not a baseline.',
          'A GEO audit starts with a fixed set of prompts and a repeatable way to record the answer. It is closer to a research panel than a rank tracker.',
        ],
      },
      {
        heading: 'Build a 20-prompt panel',
        paragraphs: ['Use real buyer language, not brand language. Cover four groups:'],
        list: [
          'Category: “best digital marketing agency for SaaS in your market”',
          'Problem: “how do I get cited in AI answers”',
          'Comparison: “Cedar Click vs [competitor]”',
          'Brand: “what does Cedar Click do, and who is it for?”',
        ],
        after: [
          'Keep the prompt set stable for at least a quarter. Changing prompts every month makes trend analysis meaningless.',
        ],
      },
      {
        heading: 'Record five things per answer',
        list: [
          'Mentioned: is the brand named at all?',
          'Accurate: are the services, location and audience described correctly?',
          'Linked: is there a citation or URL?',
          'Ranked: where does the brand appear in the list, if there is one?',
          'Sourced: which third-party pages informed the answer?',
        ],
      },
      {
        heading: 'Fix the evidence, not the prompt',
        paragraphs: [
          'The most common finding is not that the model is biased. It is that the public evidence is thin, inconsistent or dominated by competitors. The fixes are unglamorous: a canonical about page, consistent directory facts, named authors, original research and real third-party coverage.',
          'GEO is not about tricking a model. It is about being the most credible, legible version of yourself across the sources a model trusts.',
        ],
      },
    ],
  },
  {
    slug: 'landing-page-test-before-ad-spend',
    title: 'The landing page test we run before touching ad spend',
    excerpt:
      'A five-minute message test that catches the most expensive problem in paid media: sending paid traffic to a page that answers a different question.',
    category: 'Paid Media',
    date: '2026-11-05',
    updated: '2026-11-05',
    readTime: '4 min read',
    author: 'Cedar Click Editorial',
    authorRole: 'Editorial team',
    tone: 'amber',
    featured: false,
    content: [
      {
        paragraphs: [
          'Most paid media audits find the same thing: the ads are not the main problem. The landing page is. Specifically, the page does not continue the promise the ad made.',
          'Before we change bids or budgets, we run a simple continuity test.',
        ],
      },
      {
        heading: 'The five-minute continuity test',
        paragraphs: ['Put the ad and the landing page side by side and answer five questions:'],
        list: [
          'Does the first screen repeat the specific promise in the ad — not a vague category statement?',
          'Is the offer the same, including any qualification or incentive?',
          'Can a visitor understand who this is for and what happens next without scrolling twice?',
          'Is the primary action visible on a phone without pinching or hunting?',
          'Does the page load fast enough that the ad click is not wasted?',
        ],
        after: [
          'If two or more answers are no, fix the page before increasing spend. More traffic to a mismatched page simply buys the same confusion at a larger scale.',
        ],
      },
      {
        heading: 'One page per promise',
        paragraphs: [
          'Sending every campaign to the homepage is usually a false economy. A focused landing page with a single promise and a single action almost always outperforms a generic page — even when the homepage is better designed.',
          'This does not require a redesign of the whole site. It requires a page-building system that lets marketing ship a credible page in days.',
        ],
      },
      {
        heading: 'Then test the offer, not the button colour',
        paragraphs: [
          'Once the message is continuous, the next highest-leverage tests are usually the offer, the proof and the qualification — not the colour of the CTA. Test something that could change a visitor’s decision, or save the experiment budget.',
        ],
      },
    ],
  },
  {
    slug: 'email-deliverability-is-revenue-work',
    title: 'Email deliverability is revenue work, not IT housekeeping',
    excerpt:
      'Authentication, list hygiene and engagement are not technical chores. They decide whether your best-converting channel reaches anyone at all.',
    category: 'Email & Lifecycle',
    date: '2026-10-28',
    updated: '2026-10-28',
    readTime: '5 min read',
    author: 'Cedar Click Editorial',
    authorRole: 'Editorial team',
    tone: 'violet',
    featured: false,
    content: [
      {
        paragraphs: [
          'When email revenue drops, teams usually rewrite the subject line. The real cause is often upstream: mail is not reaching the inbox, or it is reaching people who stopped wanting it months ago.',
          'Deliverability is not a one-time setup task. It is an operating discipline.',
        ],
      },
      {
        heading: 'Start with authentication',
        paragraphs: [
          'SPF, DKIM and DMARC should be configured and monitored. DMARC enforcement protects your domain from spoofing and improves confidence in your sending. If you send through multiple platforms, each one needs to be included correctly.',
        ],
      },
      {
        heading: 'Then look at engagement quality',
        paragraphs: [
          'Mailbox providers weigh engagement signals heavily. Sending to unengaged addresses damages the reputation of every campaign that follows. We segment by recent opens, clicks and purchases, and suppress the deeply inactive instead of pretending they are an audience.',
        ],
      },
      {
        heading: 'Make unsubscribing easy',
        paragraphs: [
          'A clean unsubscribe is better than a spam complaint. Complaints are a much stronger negative signal and can affect the whole domain. Respect preferences, offer frequency options where useful, and never make people hunt for the exit.',
        ],
      },
      {
        heading: 'Measure the things that predict revenue',
        list: [
          'Inbox placement and bounce rate by send',
          'Revenue per recipient, not just open rate',
          'Flow conversion versus campaign conversion',
          'List growth quality and source-level engagement',
        ],
        after: [
          'Open rates are increasingly unreliable because of privacy features. They are a directional signal at best; revenue and replies are the honest ones.',
        ],
      },
    ],
  },
  {
    slug: '100-services-is-a-diagnostic',
    title: '170 services is not a menu. It is a diagnostic.',
    excerpt:
      'A large service catalogue can be a confusing brochure or a useful map. The difference is whether the first conversation starts with a channel or a problem.',
    category: 'Agency',
    date: '2026-10-20',
    updated: '2026-12-19',
    readTime: '4 min read',
    author: 'Cedar Click Editorial',
    authorRole: 'Editorial team',
    tone: 'brand',
    featured: false,
    content: [
      {
        paragraphs: [
          'Cedar Click lists 170 services across 12 categories. That number can look like a menu designed to sell something to everyone. It is not how we use it.',
          'The catalogue exists because business problems rarely arrive in neat channel-shaped boxes. A lead-quality problem might be positioning, landing page friction, tracking, sales follow-up or all four.',
        ],
      },
      {
        heading: 'Start with the constraint, not the tactic',
        paragraphs: [
          'Our first conversation is about the number that needs to change: qualified leads, cost per acquisition, retention, average order value. Then we trace the constraint through the funnel. The service list is how we describe the work once the constraint is clear.',
        ],
      },
      {
        heading: 'A large catalogue creates an obligation',
        paragraphs: [
          'If you can do many things, you have a duty to say what not to do. Most of our proposals include work we are deliberately not recommending yet, with a reason. That is more useful than a twelve-month plan that touches every channel at once.',
        ],
      },
      {
        heading: 'The test of a good agency',
        paragraphs: [
          'Not whether it has a service for your problem, but whether it will tell you the uncomfortable truth about which problem is actually worth solving first. A wide catalogue is only valuable when it is matched by narrow judgement.',
        ],
      },
    ],
  },
  {
    slug: 'tracking-ai-answer-visibility',
    title: 'How to track AI answer visibility without fooling yourself',
    excerpt:
      'A practical method for recording what ChatGPT, Gemini, Perplexity and Google AI surfaces say about a brand — and why a single screenshot is not a measurement.',
    category: 'GEO',
    date: '2026-10-12',
    updated: '2026-10-12',
    readTime: '4 min read',
    author: 'Cedar Click Editorial',
    authorRole: 'Editorial team',
    tone: 'coral',
    featured: false,
    content: [
      {
        paragraphs: [
          'Search behaviour is shifting faster than most reporting stacks can follow. Generative answers vary between runs, accounts and markets, which makes them easy to misread and easy to over-claim.',
          'A useful visibility panel starts with a stable set of buyer prompts, not a single screenshot of a favourable answer.',
        ],
      },
      {
        heading: 'Build a repeatable prompt panel',
        list: [
          'Category prompts: how buyers describe the problem without naming a vendor.',
          'Comparison prompts: shortlists and alternatives in the category.',
          'Brand prompts: what the assistant says the company does and who it serves.',
          'Keep the prompt set stable for a quarter so changes are comparable.',
        ],
      },
      {
        heading: 'Record more than “mentioned”',
        paragraphs: [
          'For each answer, note whether the brand appears, whether the description is accurate, whether a link or citation is included, where the brand sits in any list, and which sources informed the response. That gives a pattern you can act on.',
        ],
      },
      {
        heading: 'Fix the evidence, not the screenshot',
        paragraphs: [
          'Generative answers vary. Report direction and recurring patterns, not false precision. The useful interventions are usually unglamorous: consistent company facts, named expertise, original evidence and independent corroboration.',
          'Treat the panel as one input alongside Search Console, analytics and revenue data. It complements those systems; it does not replace them.',
        ],
      },
    ],
  },
]

export function getBlogPost(slug) {
  return blogPosts.find((post) => post.slug === slug)
}

export const blogSlugs = blogPosts.map((post) => post.slug)
export const blogCategories = [...new Set(blogPosts.map((post) => post.category))]
