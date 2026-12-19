import PostDetail from '../../components/PostDetail'
import { blogPosts, getBlogPost } from '../../data/blog'
import { blogSources, tagsFor } from '../../data/taxonomy'
import { servicesForPost } from '../../data/related'
import { resourceLinks, resourcesForPost } from '../../data/resources'

export default function BlogPostPage({ post, related, postResources }) {
  return (
    <PostDetail
      post={post}
      related={related}
      basePath="/blog"
      sectionLabel="Blog"
      sectionHref="/blog"
      bodyLabel="In this note"
      tags={tagsFor('blog', post.slug)}
      sources={blogSources[post.slug] || []}
      services={servicesForPost(post.slug)}
      postResources={postResources}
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
  const postResources = resourceLinks(resourcesForPost(post.slug))

  return { props: { post, related, postResources } }
}
