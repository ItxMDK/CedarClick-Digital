import LegalPage from '../components/LegalPage'

const sections = [
  {
    id: 'introduction',
    title: 'Introduction',
    blocks: [
      {
        type: 'p',
        text: 'Cedar Click (“Cedar Click”, “we”, “us”) respects your privacy. This policy explains what personal information we collect when you use this website or contact us, why we collect it, how we protect it, and the choices you have.',
      },
      {
        type: 'p',
        text: 'This policy applies to this website and to enquiries and proposals made through it. It does not replace any separate data-processing agreement we sign with a client for project work.',
      },
    ],
  },
  {
    id: 'information-we-collect',
    title: 'Information we collect',
    blocks: [
      {
        type: 'p',
        text: 'We try to collect as little as possible. The information we may hold includes:',
      },
      {
        type: 'list',
        items: [
          'Contact details you submit voluntarily: name, email address, company, phone number and the content of your message.',
          'Project information you choose to share when discussing a potential engagement.',
          'Technical usage data such as browser type, approximate location, referring page and pages visited. This is aggregated wherever possible.',
          'Analytics data collected by our privacy-friendly analytics provider, which does not use cookies and does not build personal profiles.',
        ],
      },
      {
        type: 'p',
        text: 'When you submit a consultation, contact or website-audit form, the details are sent over HTTPS to our own server-side endpoint, validated, and delivered to our team by email through a transactional email provider. The form includes a hidden anti-spam field and we do not use the submitted message for marketing.',
      },
      {
        type: 'p',
        text: 'We do not knowingly collect information from children under 16, and we do not buy or scrape personal contact lists.',
      },
    ],
  },
  {
    id: 'how-we-use-information',
    title: 'How we use your information',
    blocks: [
      { type: 'p', text: 'We use personal information only for purposes you would reasonably expect:' },
      {
        type: 'list',
        items: [
          'To respond to your enquiry and discuss a potential project.',
          'To prepare proposals, contracts and invoices.',
          'To deliver and support services you have engaged us for.',
          'To improve the content, structure and performance of this website.',
          'To meet legal, accounting and regulatory obligations.',
        ],
      },
      {
        type: 'p',
        text: 'We do not sell your personal information, and we do not use it to train third-party AI models.',
      },
    ],
  },
  {
    id: 'legal-bases',
    title: 'Legal bases for processing',
    blocks: [
      {
        type: 'p',
        text: 'Where applicable law requires a legal basis, we rely on one or more of the following: your consent (for example, when you submit a form); the performance of a contract with you; our legitimate interest in operating and improving our business; and compliance with legal obligations.',
      },
      {
        type: 'p',
        text: 'You may withdraw consent at any time by contacting us. Withdrawal does not affect processing that already took place.',
      },
    ],
  },
  {
    id: 'sharing',
    title: 'Sharing and processors',
    blocks: [
      { type: 'p', text: 'We share personal information only where necessary, and only with parties who provide appropriate safeguards:' },
      {
        type: 'list',
        items: [
          'Transactional email providers that deliver website enquiry notifications to our team on our behalf.',
          'Service providers that help us operate the website, email and accounting systems, under appropriate processing terms.',
          'Professional advisers such as accountants or lawyers, where required.',
          'Authorities or other parties where we are legally required to disclose information.',
          'A successor organisation in the event of a merger or sale, subject to equivalent protection.',
        ],
      },
      { type: 'p', text: 'We do not sell, rent or trade personal information for marketing purposes.' },
    ],
  },
  {
    id: 'retention',
    title: 'How long we keep information',
    blocks: [
      {
        type: 'p',
        text: 'Enquiry information is kept for as long as needed to respond and for a reasonable period afterwards in case of follow-up. Project records are kept for the duration of the engagement and for the period required by accounting and legal obligations. Website analytics data is aggregated and retained for a limited period.',
      },
      {
        type: 'p',
        text: 'When information is no longer needed, we delete it or anonymise it. If you ask us to delete your enquiry data, we will do so unless we have a legal obligation to retain it.',
      },
    ],
  },
  {
    id: 'security',
    title: 'How we protect information',
    blocks: [
      {
        type: 'p',
        text: 'We use encrypted connections, access controls, least-privilege permissions and reputable service providers. Access to personal information is limited to team members who need it for the purposes described above.',
      },
      {
        type: 'p',
        text: 'No method of transmission or storage is completely secure. If a breach occurs that is likely to affect your rights, we will notify you and the relevant authority without undue delay where the law requires it.',
      },
    ],
  },
  {
    id: 'your-rights',
    title: 'Your rights',
    blocks: [
      { type: 'p', text: 'Depending on where you live, you may have the right to:' },
      {
        type: 'list',
        items: [
          'Access a copy of the personal information we hold about you.',
          'Ask us to correct inaccurate or incomplete information.',
          'Ask us to delete information that we no longer have a lawful reason to keep.',
          'Object to or restrict certain processing.',
          'Receive your information in a portable format.',
          'Complain to your local data-protection authority.',
        ],
      },
      {
        type: 'p',
        text: 'To exercise any of these rights, email us. We will respond within the timeframe required by applicable law and may ask you to verify your identity first.',
      },
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies and analytics',
    blocks: [
      {
        type: 'p',
        text: 'Analytics is opt-in through configuration. The site owner may enable a privacy-focused analytics provider and, where configured, Google Analytics 4 or Google Tag Manager. No advertising trackers are enabled by default in this codebase, and we do not sell audience data.',
      },
      {
        type: 'p',
        text: 'Where required by law, non-essential analytics or marketing tags should load only after consent. See the Cookie Policy for the current configuration and your controls.',
      },
      {
        type: 'p',
        text: 'Your browser may store preferences locally. You can clear these through your browser settings at any time. Disabling local storage may affect some convenience features but not access to content.',
      },
    ],
  },
  {
    id: 'international-transfers',
    title: 'International transfers',
    blocks: [
      {
        type: 'p',
        text: 'Cedar Click operates remotely and works with clients and service providers in multiple countries. Where personal information is transferred across borders, we take reasonable steps to ensure it receives an appropriate level of protection, including contractual safeguards where required.',
      },
    ],
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    blocks: [
      {
        type: 'p',
        text: 'We may update this policy to reflect changes in our services, technology or legal obligations. The updated version will be published on this page with a new revision date. We encourage you to review it periodically.',
      },
    ],
  },
  {
    id: 'contact',
    title: 'Contact us',
    blocks: [
      {
        type: 'p',
        text: 'For any privacy question, request or complaint, contact us at ItxMDK@proton.me. We will acknowledge your message and explain how we will handle it.',
      },
    ],
  },
]

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      seoTitle="Privacy Policy"
      updated="18 December 2026"
      summary="What we collect, why we collect it, how long we keep it and the controls you have. Written to be read, not skipped."
      sections={sections}
    />
  )
}
