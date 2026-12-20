import { Head } from 'vite-react-ssg'
import { site } from '../siteInfo'

/** Per-page <head>. index.html keeps only what every page shares. */
export default function Seo({ title, description, path = '' }) {
  const url = `${site.url}${path}`
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${site.url}og.png`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Sprig: a potted plant that droops until you water it" />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  )
}
