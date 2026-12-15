import PostDetail from '../../components/PostDetail'
import { blogPosts, getBlogPost } from '../../data/blog'
import { tagsFor } from '../../data/taxonomy'
import { servicesForPost } from '../../data/related'

export default function BlogPostPage({ post, related }) {
  return (
    <PostDetail
      post={post}
      related={related}
      basePath="/blog"
      sectionLabel="Blog"
      sectionHref="/blog"
      bodyLabel="In this note"
      tags={tagsFor('blog', post.slug)}
      services={servicesForPost(post.slug)}
    />
  )
}

export async function getStaticPaths() {
  return {
    paths: blogPosts.map((post) => ({ params: { slug: post.slug } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const post = getBlogPost(params.slug)
  if (!post) return { notFound: true }

  const sameCategory = blogPosts.filter(
    (item) => item.slug !== post.slug && item.category === post.category
  )
  const rest = blogPosts.filter((item) => item.slug !== post.slug)
  const related = [...sameCategory, ...rest].slice(0, 3)

  return { props: { post, related } }
}
