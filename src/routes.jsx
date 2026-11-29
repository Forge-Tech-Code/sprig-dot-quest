import { useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Privacy from './pages/Privacy.jsx'
import Terms from './pages/Terms.jsx'

/**
 * The prerendered pages. Nothing navigates through the router at runtime: links between pages are
 * plain <a> with relative hrefs, so each load gets its own prerendered HTML.
 *
 * The catch-all is for the github.io fallback, where every path carries a repo-name prefix the
 * routes above don't know. It picks the page by the path's last segment. It is not prerendered.
 */
const PAGES = { privacy: Privacy, terms: Terms }

function ByPath() {
  const last = useLocation().pathname.split('/').filter(Boolean).pop()
  const Page = PAGES[last] ?? Home
  return <Page />
}

export const routes = [
  { path: '/', element: <Home /> },
  { path: 'privacy', element: <Privacy /> },
  { path: 'terms', element: <Terms /> },
  { path: '*', element: <ByPath /> },
]
