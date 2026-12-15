import ArchivePage from '../../../components/ArchivePage'
import { blogPosts } from '../../../data/blog'
import { categoryToSlug } from '../../../data/taxonomy'

export default function BlogCategoryPage({ category, posts }) {
  return (
    <ArchivePage
      eyebrow="Blog category"
      title={category}
      description={`Cedar Click blog notes filed under ${category}. Short, current reads on search, AI visibility, paid media, content and measurement.`}
      seoTitle={`${category} — Marketing blog`}
      seoDescription={`Cedar Click blog posts about ${category}: current notes on search, AI visibility, paid media and measurement, written by the team doing the work.`}
      items={posts}
      basePath="/blog"
      backHref="/blog"
      backLabel="Blog"
      countLabel="notes"
    />
  )
}

export async function getStaticPaths() {
  const categories = [...new Set(blogPosts.map((post) => post.category))]
  return {
    paths: categories.map((category) => ({ params: { slug: categoryToSlug(category) } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const categories = [...new Set(blogPosts.map((post) => post.category))]
  const category = categories.find((item) => categoryToSlug(item) === params.slug)
  if (!category) return { notFound: true }

  const posts = blogPosts.filter((post) => post.category === category)

  return { props: { category, posts } }
}
