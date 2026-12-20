import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Relative base: one build serves a custom domain and the github.io project-pages fallback.
  base: './',

  ssgOptions: {
    // privacy/index.html rather than privacy.html, so pages answer on /privacy/.
    dirStyle: 'nested',
    // vite-react-ssg writes the same './assets/…' refs into every page; walk
    // them back up for pages below the root. Only href/src values starting
    // './' are touched.
    onPageRendered(route, html) {
      // The <Head> tags are injected at the top of <head>, pushing <meta charset>
      // past the first 1024 bytes the HTML spec requires it in. Move it back up.
      html = html.replace(/\s*<meta charset="UTF-8"\s*\/?>/i, '')
        .replace(/<head>/i, '<head><meta charset="UTF-8">')
      const depth = route.split('/').filter(Boolean).length
      if (depth === 0) return html
      return html.replace(/(\s(?:href|src)=")\.\//g, `$1${'../'.repeat(depth)}`)
    },
  },
})
