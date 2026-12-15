import ArchivePage from '../../../components/ArchivePage'
import { blogPosts } from '../../../data/blog'
import { allTagsFor, tagsFor } from '../../../data/taxonomy'

export default function BlogTagPage({ tag, posts }) {
  return (
    <ArchivePage
      eyebrow="Blog tag"
      title={tag}
      description={`Cedar Click blog notes tagged ${tag}. Practical, current reads written for operators who need to make a decision.`}
      seoTitle={`${tag} articles`}
      seoDescription={`Cedar Click blog posts tagged ${tag}: practical notes on marketing, search and measurement for operators who need to make a decision.`}
      items={posts}
      basePath="/blog"
      backHref="/blog"
      backLabel="Blog"
      countLabel="notes"
    />
  )
}

export async function getStaticPaths() {
  return {
    paths: allTagsFor('blog').map((tag) => ({ params: { slug: tag.slug } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const tag = allTagsFor('blog').find((item) => item.slug === params.slug)
  if (!tag) return { notFound: true }

  const posts = blogPosts.filter((post) => (tagsFor('blog', post.slug) || []).includes(tag.label))

  return { props: { tag: tag.label, posts } }
}
