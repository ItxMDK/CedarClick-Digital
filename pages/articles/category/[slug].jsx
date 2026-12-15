import ArchivePage from '../../../components/ArchivePage'
import { articles } from '../../../data/articles'
import { categoryToSlug } from '../../../data/taxonomy'

export default function ArticleCategoryPage({ category, items }) {
  return (
    <ArchivePage
      eyebrow="Article category"
      title={category}
      description={`In-depth Cedar Click guides filed under ${category}. Evergreen resources written to be used, with sources for further reading.`}
      seoTitle={`${category} — In-depth guides`}
      seoDescription={`Cedar Click in-depth guides filed under ${category}: evergreen marketing resources with sources, designed to be used rather than skimmed.`}
      items={items}
      basePath="/articles"
      backHref="/articles"
      backLabel="Articles"
      countLabel="guides"
    />
  )
}

export async function getStaticPaths() {
  const categories = [...new Set(articles.map((article) => article.category))]
  return {
    paths: categories.map((category) => ({ params: { slug: categoryToSlug(category) } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const categories = [...new Set(articles.map((article) => article.category))]
  const category = categories.find((item) => categoryToSlug(item) === params.slug)
  if (!category) return { notFound: true }

  const items = articles.filter((article) => article.category === category)

  return { props: { category, items } }
}
