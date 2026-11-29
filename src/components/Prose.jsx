import Layout from './Layout'
import ThemeButton from './ThemeButton'

/** A legal page: one card of readable prose, one directory below the root. */
export default function Prose({ title, children }) {
  return (
    <Layout depth={1}>
      <main className="prose">
        <header><a href="../">Sprig</a><ThemeButton /></header>
        <article>
          <h1>{title}</h1>
          {children}
        </article>
      </main>
    </Layout>
  )
}
