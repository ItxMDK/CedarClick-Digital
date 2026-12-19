import { site } from '../data/site'
import { serviceCategories } from '../data/services/categories'

// Shared JSON-LD identifiers. Keeping stable @ids across pages is what lets
// search and answer engines resolve "Cedar Click" to one entity everywhere.
export const ORG_ID = `${site.url}/#organization`
export const WEBSITE_ID = `${site.url}/#website`

const absolute = (path) => (path.startsWith('http') ? path : `${site.url}${path}`)

export function organizationNode() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: site.name,
    alternateName: 'CedarClick',
    legalName: site.legalName,
    slogan: site.tagline,
    url: site.url,
    email: site.email,
    description: site.description,
    logo: {
      '@type': 'ImageObject',
      url: `${site.url}/favicon.svg`,
    },
    areaServed: 'Worldwide',
    knowsLanguage: ['English'],
    publishingPrinciples: `${site.url}/editorial-policy`,
    correctionsPolicy: `${site.url}/content-corrections`,
    contactPoint: {
      '@type': 'ContactPoint',
      email: site.email,
      contactType: 'sales',
      areaServed: 'Worldwide',
      availableLanguage: 'English',
    },
    knowsAbout: [
      'Search engine optimization',
      'Answer engine optimization',
      'Generative engine optimization',
      'Paid media',
      'Content strategy',
      'Social media marketing',
      'Email and lifecycle marketing',
      'Web design and conversion rate optimization',
      'Marketing analytics',
      'AI marketing automation',
      'Digital PR and reputation management',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Digital marketing services',
      itemListElement: serviceCategories.map((category) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: category.title,
          url: `${site.url}/services/category/${category.slug}`,
        },
      })),
    },
    ...(site.socials.length ? { sameAs: site.socials.map((social) => social.href) } : {}),
  }
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: site.url,
    name: site.name,
    description: site.description,
    inLanguage: 'en',
    publisher: { '@id': ORG_ID },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${site.url}/services?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

export function webPageNode({ url, title, description, type = 'WebPage', speakable = true }) {
  const pageUrl = absolute(url)
  return {
    '@type': type,
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: title,
    description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    inLanguage: 'en',
    ...(speakable
      ? {
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['h1', '.answer-box'],
          },
        }
      : {}),
  }
}

export function breadcrumbNode(items = []) {
  const list = items.filter(Boolean)
  return {
    '@type': 'BreadcrumbList',
    itemListElement: list.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      ...(item.url ? { item: absolute(item.url) } : {}),
    })),
  }
}

export function faqNode(faqs = []) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  }
}

export function itemListNode({ name, items = [] }) {
  return {
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: absolute(item.url),
    })),
  }
}

export function serviceNode({ service, description, url }) {
  return {
    '@type': 'Service',
    '@id': `${absolute(url)}#service`,
    name: service.title,
    serviceType: service.title,
    description: description || service.summary,
    url: absolute(url),
    provider: { '@id': ORG_ID },
    areaServed: 'Worldwide',
    availableLanguage: 'English',
    category: service.category,
    ...(service.related && service.related.length
      ? {
          isRelatedTo: service.related.map((slug) => ({
            '@type': 'Service',
            url: `${site.url}/services/${slug}`,
          })),
        }
      : {}),
  }
}
