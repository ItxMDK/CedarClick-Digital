import { serviceCategories, services } from '../data/services'
import { blogCategories, blogPosts } from '../data/blog'
import { articleCategories, articles } from '../data/articles'
import { resources } from '../data/resources'
import { projects } from '../data/projects'
import { roles } from '../data/roles'
import { industries } from '../data/industries'
import { allTagsFor, categoryToSlug } from '../data/taxonomy'
import { site } from '../data/site'
import { categoryImage, industryImage, postImage, projectImage } from '../data/images'

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function url(loc, lastmod, changefreq = 'monthly', priority = '0.7', image) {
  const imageXml = image
    ? `<image:image><image:loc>${escapeXml(image.src)}</image:loc><image:title>${escapeXml(image.alt)}</image:title></image:image>`
    : ''
  return `<url><loc>${escapeXml(`${site.url}${loc}`)}</loc><lastmod>${lastmod}</lastmod><changefreq>${changefreq}</changefreq><priority>${priority}</priority>${imageXml}</url>`
}

export default function Sitemap() {
  return null
}

export async function getServerSideProps({ res }) {
  const today = new Date().toISOString().split('T')[0]

  const staticPages = [
    ['/', '1.0', 'weekly'],
    ['/services', '0.9', 'weekly'],
    ['/industries', '0.8', 'monthly'],
    ['/work', '0.8', 'monthly'],
    ['/case-studies', '0.6', 'monthly'],
    ['/blog', '0.9', 'weekly'],
    ['/articles', '0.9', 'weekly'],
    ['/resources', '0.8', 'monthly'],
    ['/glossary', '0.8', 'weekly'],
    ['/about', '0.7', 'monthly'],
    ['/global', '0.7', 'monthly'],
    ['/why-cedar-click', '0.7', 'monthly'],
    ['/team', '0.6', 'monthly'],
    ['/testimonials', '0.6', 'monthly'],
    ['/process', '0.6', 'monthly'],
    ['/engagement', '0.7', 'monthly'],
    ['/consultation', '0.8', 'monthly'],
    ['/website-audit', '0.8', 'monthly'],
    ['/faq', '0.6', 'monthly'],
    ['/contact', '0.8', 'monthly'],
    ['/careers', '0.5', 'monthly'],
    ['/sitemap', '0.3', 'monthly'],
    ['/authors/cedar-click', '0.4', 'monthly'],
    ['/privacy', '0.2', 'yearly'],
    ['/terms', '0.2', 'yearly'],
    ['/cookie-policy', '0.2', 'yearly'],
    ['/disclaimer', '0.2', 'yearly'],
    ['/accessibility', '0.2', 'yearly'],
    ['/editorial-policy', '0.2', 'yearly'],
    ['/content-corrections', '0.2', 'yearly'],
  ]

  const entries = [
    ...staticPages.map(([loc, priority, changefreq]) => url(loc, today, changefreq, priority)),
    ...services.map((service) => url(`/services/${service.slug}`, today, 'monthly', '0.7', categoryImage(service.categorySlug))),
    ...serviceCategories.map((category) => url(`/services/category/${category.slug}`, today, 'monthly', '0.6', categoryImage(category.slug))),
    ...industries.map((industry) => url(`/industries/${industry.slug}`, today, 'monthly', '0.6', industryImage(industry.slug))),
    ...projects.map((project) => url(`/work/${project.slug}`, today, 'monthly', '0.6', projectImage(project.slug))),
    ...roles.map((role) => url(`/careers/${role.slug}`, today, 'monthly', '0.5')),
    ...blogPosts.map((post) => url(`/blog/${post.slug}`, post.updated || post.date, 'monthly', '0.7', postImage(post.slug))),
    ...articles.map((article) => url(`/articles/${article.slug}`, article.updated || article.date, 'monthly', '0.8', postImage(article.slug))),
    ...resources.map((resource) => url(`/resources/${resource.slug}`, resource.updated, 'monthly', '0.7')),
    ...blogCategories.map((category) => url(`/blog/category/${categoryToSlug(category)}`, today, 'monthly', '0.5')),
    ...articleCategories.map((category) => url(`/articles/category/${categoryToSlug(category)}`, today, 'monthly', '0.5')),
    ...allTagsFor('blog').map((tag) => url(`/blog/tag/${tag.slug}`, today, 'monthly', '0.4')),
    ...allTagsFor('articles').map((tag) => url(`/articles/tag/${tag.slug}`, today, 'monthly', '0.4')),
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.join('\n')}
</urlset>`

  res.setHeader('Content-Type', 'application/xml')
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400')
  res.write(xml)
  res.end()

  return { props: {} }
}
