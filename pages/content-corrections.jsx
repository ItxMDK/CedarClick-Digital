import LegalPage from '../components/LegalPage'

const sections = [
  {
    id: 'scope',
    title: 'What this policy covers',
    blocks: [
      { type: 'p', text: 'This policy explains how to report a factual error, outdated claim, broken source or clarity problem in Cedar Click content, and how we handle corrections.' },
    ],
  },
  {
    id: 'how-to-report',
    title: 'How to report a correction',
    blocks: [
      { type: 'p', text: 'Email ItxMDK@proton.me with the subject “Content correction”. Include the page address, the passage you believe is wrong, and a source or short explanation if you have one.' },
      { type: 'p', text: 'You do not need to be a client to report an error. We welcome specific, good-faith corrections.' },
    ],
  },
  {
    id: 'review',
    title: 'How we review reports',
    blocks: [
      {
        type: 'list',
        items: [
          'We acknowledge the report and check the passage against the current source.',
          'If the claim is wrong, we correct it and add a correction note with the date.',
          'If the claim is opinion or interpretation, we may clarify the wording rather than remove the view.',
          'If a source has changed, we update the reference and the relevant explanation.',
          'If we cannot verify a disputed claim, we may remove or qualify it pending review.',
        ],
      },
    ],
  },
  {
    id: 'timing',
    title: 'Timing',
    blocks: [
      { type: 'p', text: 'We aim to acknowledge correction reports within five business days. Simple factual corrections are usually handled quickly; complex disputes may take longer and we will explain why.' },
    ],
  },
  {
    id: 'transparency',
    title: 'Transparency',
    blocks: [
      { type: 'p', text: 'Material corrections are noted on the page. We do not silently rewrite an article to hide a significant error.' },
      { type: 'p', text: 'Corrections are dated and describe what changed. Where a correction affects a service page’s scope, timeline or limitations, the page’s last-reviewed date is updated as well.' },
      { type: 'p', text: 'We will not remove accurate criticism, negative but factual information or a legitimate source simply because it is inconvenient.' },
    ],
  },
  {
    id: 'contact',
    title: 'Contact',
    blocks: [
      { type: 'p', text: 'Corrections: ItxMDK@proton.me. Editorial questions: ItxMDK@proton.me.' },
    ],
  },
]

export default function ContentCorrectionsPage() {
  return (
    <LegalPage
      title="Content Correction Policy"
      seoTitle="Content Correction Policy"
      updated="18 December 2026"
      summary="How to report a factual error or outdated claim, how we review it and how corrections are recorded."
      sections={sections}
    />
  )
}
