import LegalPage from '../components/LegalPage'

const sections = [
  {
    id: 'purpose',
    title: 'Purpose',
    blocks: [
      { type: 'p', text: 'This Editorial Policy explains how Cedar Click produces the blog, articles, service pages and other educational content on this website.' },
    ],
  },
  {
    id: 'authorship',
    title: 'Authorship and review',
    blocks: [
      { type: 'p', text: 'Content is published under “Cedar Click Editorial” when it is produced and reviewed by the agency’s editorial team. We do not invent individual author biographies, qualifications or expert personas.' },
      { type: 'p', text: 'Pages display an author attribution, a publication date and a last-updated or last-reviewed date where applicable. The reviewing editor is responsible for checking factual claims, links, dates and structure before publication and after material updates.' },
      { type: 'p', text: 'Where a piece relies on specialist input, the client or practitioner reviews the relevant facts before publication. That review is described on the page where appropriate.' },
    ],
  },
  {
    id: 'sources',
    title: 'Sources and accuracy',
    blocks: [
      { type: 'p', text: 'We aim to use primary sources such as official platform documentation and standards bodies for time-sensitive claims. Articles include a “Further reading” section where useful.' },
      { type: 'p', text: 'We distinguish established guidance from opinion, label illustrative examples, and avoid inventing statistics, sources or client outcomes.' },
    ],
  },
  {
    id: 'ai',
    title: 'AI use',
    blocks: [
      { type: 'p', text: 'AI tools may assist with research, outlining, drafting and editing. They are not treated as an authority. A human editor reviews every published piece for accuracy, clarity and tone before release.' },
    ],
  },
  {
    id: 'dates',
    title: 'Publication and update dates',
    blocks: [
      { type: 'p', text: 'Each post and article shows a publication date and, where applicable, an update date. We do not relabel old content as new to imply freshness. Material updates are reflected in the page content and correction notes.' },
    ],
  },
  {
    id: 'independence',
    title: 'Independence and commercial disclosure',
    blocks: [
      { type: 'p', text: 'Our content is not paid-for editorial. If a future page includes a commercial relationship, affiliate link or sponsored placement, it will be disclosed clearly on the page.' },
      { type: 'p', text: 'Service pages describe Cedar Click’s own capabilities. They are not independent reviews.' },
    ],
  },
  {
    id: 'corrections',
    title: 'Corrections',
    blocks: [
      { type: 'p', text: 'We correct factual errors openly. See our Content Correction Policy for how to report an issue and what to expect.' },
    ],
  },
]

export default function EditorialPolicyPage() {
  return (
    <LegalPage
      title="Editorial Policy"
      seoTitle="Editorial Policy"
      updated="18 December 2026"
      summary="How Cedar Click writes, sources, reviews, dates and corrects its blog, articles and educational content."
      sections={sections}
    />
  )
}
