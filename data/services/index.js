import { serviceCategories, categoryBySlug, getCategory } from './categories'
import { searchServices } from './search'
import { searchVisibilityServices } from './search-visibility'
import { extraServices } from './extras'
import { paidServices } from './paid'
import { contentServices } from './content'
import { socialServices } from './social'
import { lifecycleServices } from './lifecycle'
import { webServices } from './web'
import { aiServices } from './ai'
import { creativeServices } from './creative'
import { strategyServices } from './strategy'
import { analyticsServices } from './analytics'
import { reputationServices } from './reputation'
import { industryServices } from './industries'
import { priorityServices, serviceEnhancements } from './priority'

const groups = [
  ['search', searchServices],
  ['search', searchVisibilityServices],
  ['paid', paidServices],
  ['content', contentServices],
  ['social', socialServices],
  ['lifecycle', lifecycleServices],
  ['web', webServices],
  ['ai', aiServices],
  ['creative', creativeServices],
  ['strategy', strategyServices],
  ['analytics', analyticsServices],
  ['reputation', reputationServices],
  ['industries', industryServices],
  ['search', priorityServices],
  ['content', extraServices],
]

const annotated = groups.flatMap(([categorySlug, list]) =>
  list.map((service) => ({ ...service, categorySlug: service.categorySlug || categorySlug }))
)

const serviceIndex = Object.fromEntries(annotated.map((service) => [service.slug, service]))

function uniqueFaqs(primary = [], secondary = []) {
  const seen = new Set()
  const merged = []
  const all = [
    ...primary,
    ...secondary.map((item) => (Array.isArray(item) ? { q: item[0], a: item[1] } : item)),
  ]
  for (const item of all) {
    const key = item.q.toLowerCase().trim()
    if (seen.has(key)) continue
    seen.add(key)
    merged.push(item)
  }
  return merged
}

export const services = annotated.map((service) => {
  const enhancement = serviceEnhancements[service.slug] || {}
  const category = getCategory(service.categorySlug)
  const explicitRelated = [...(enhancement.related || []), ...(service.relatedSlugs || [])]
    .map((slug) => serviceIndex[slug])
    .filter(Boolean)
  const sameCategory = annotated.filter(
    (item) =>
      item.slug !== service.slug &&
      item.categorySlug === service.categorySlug &&
      !explicitRelated.some((related) => related.slug === item.slug)
  )
  const related = [...explicitRelated, ...sameCategory].slice(0, 3)
  const extraFaqs = (enhancement.faqs || []).map((item) =>
    Array.isArray(item) ? { q: item[0], a: item[1] } : item
  )

  return {
    ...service,
    ...enhancement,
    category: category.title,
    categoryShort: category.shortTitle,
    tone: service.tone || category.tone,
    icon: service.icon || category.icon,
    heroStats: (service.stats || category.stats).map(([value, label]) => ({ value, label })),
    process: category.process,
    deliverables: (enhancement.deliverables || service.deliverables || []).map((item) =>
      Array.isArray(item) ? { title: item[0], description: item[1] } : item
    ),
    sections: enhancement.sections || [],
    seoTitle: enhancement.seoTitle || null,
    seoDescription: enhancement.seoDescription || null,
    sources: enhancement.sources || [],
    lastReviewed: enhancement.lastReviewed || null,
    cta: enhancement.cta || null,
    faqs: uniqueFaqs(extraFaqs, [...service.faqs, ...category.faqs]).slice(0, 8),
    related: related.map((item) => item.slug),
  }
})

export const featuredServices = services.filter((service) => service.featured)

export const servicesByCategory = serviceCategories.map((category) => ({
  ...category,
  services: services.filter((service) => service.categorySlug === category.slug),
}))

export const serviceCount = services.length

export const serviceSlugs = services.map((service) => service.slug)

export const servicesAlphabetical = [...services].sort((a, b) => a.title.localeCompare(b.title))

export const serviceLetters = servicesAlphabetical.reduce((letters, service) => {
  const letter = service.title[0].toUpperCase()
  const existing = letters.find((group) => group.letter === letter)
  if (existing) {
    existing.services.push(service)
  } else {
    letters.push({ letter, services: [service] })
  }
  return letters
}, [])

export function getService(slug) {
  return services.find((service) => service.slug === slug)
}

export function getCategoryServices(slug) {
  return services.filter((service) => service.categorySlug === slug)
}

export function getRelatedServices(service, limit = 3) {
  return (service.related || [])
    .map((slug) => getService(slug))
    .filter(Boolean)
    .slice(0, limit)
}

export { serviceCategories, categoryBySlug, getCategory }
