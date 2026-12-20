import { site } from '../siteInfo'
import { prefix } from '../images'

/** Every page: its content and the footer. `depth` = directories below the root. */
export default function Layout({ depth = 0, children }) {
  const home = prefix(depth)
  return (
    <>
      {children}
      <footer>
        <nav>
          <a href={`${home}privacy/`}>Privacy</a>
          <a href={`${home}terms/`}>Terms</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </nav>
        <p>© {new Date().getFullYear()} <a href={site.companyUrl}>{site.company}</a>. Plant pictures are generated images.</p>
      </footer>
    </>
  )
}
