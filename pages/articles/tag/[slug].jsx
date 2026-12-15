import ArchivePage from '../../../components/ArchivePage'
import { articles } from '../../../data/articles'
import { allTagsFor, tagsFor } from '../../../data/taxonomy'

export default function ArticleTagPage({ tag, items }) {
  return (
    <ArchivePage
      eyebrow="Article tag"
      title={tag}
      description={`In-depth Cedar Click guides tagged ${tag}. Evergreen resources with sources for further reading.`}
      seoTitle={`${tag} guides`}
      seoDescription={`Cedar Click in-depth guides tagged ${tag}: sourced, practical marketing resources written to be used rather than skimmed.`}
      items={items}
      basePath="/articles"
      backHref="/articles"
      backLabel="Articles"
      countLabel="guides"
    />
  )
}

export async function getStaticPaths() {
  return {
    paths: allTagsFor('articles').map((tag) => ({ params: { slug: tag.slug } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const tag = allTagsFor('articles').find((item) => item.slug === params.slug)
  if (!tag) return { notFound: true }

  const items = articles.filter((article) => (tagsFor('articles', article.slug) || []).includes(tag.label))

  return { props: { tag: tag.label, items } }
}
