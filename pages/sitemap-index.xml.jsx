import { sendSitemap } from '../lib/sitemap'

export default function Sitemap() {
  return null
}

export async function getServerSideProps({ res }) {
  sendSitemap(res)
  return { props: {} }
}
