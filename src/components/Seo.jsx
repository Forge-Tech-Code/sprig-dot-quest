import { Head } from 'vite-react-ssg'
import { site } from '../siteInfo'

/** Per-page <head>. index.html keeps only what every page shares. */
export default function Seo({ title, description, path = '' }) {
  const url = site.url && `${site.url}${path}`
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {url && <link rel="canonical" href={url} />}
      {url && <meta property="og:url" content={url} />}
    </Head>
  )
}
