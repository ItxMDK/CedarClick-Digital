import PostDetail from '../../components/PostDetail'
import { articles, getArticle } from '../../data/articles'
import { articleSources, tagsFor } from '../../data/taxonomy'
import { servicesForPost } from '../../data/related'
import { resourceLinks, resourcesForPost } from '../../data/resources'

export default function ArticlePage({ post, related, postResources }) {
  return (
    <PostDetail
      post={post}
      related={related}
      basePath="/articles"
      sectionLabel="Articles"
      sectionHref="/articles"
      bodyLabel="In this guide"
      tags={tagsFor('articles', post.slug)}
      sources={articleSources[post.slug] || []}
      services={servicesForPost(post.slug)}
      postResources={postResources}
    />
  )
}

export async function getStaticPaths() {
  return {
    paths: articles.map((article) => ({ params: { slug: article.slug } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const post = getArticle(params.slug)
  if (!post) return { notFound: true }

  const sameCategory = articles.filter(
    (item) => item.slug !== post.slug && item.category === post.category
  )
  const rest = articles.filter((item) => item.slug !== post.slug)
  const related = [...sameCategory, ...rest].slice(0, 3)
  const postResources = resourceLinks(resourcesForPost(post.slug))

  return { props: { post, related, postResources } }
}
