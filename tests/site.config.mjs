// What the shared tests (general / browser) need to know about this site.
// The origin comes from siteInfo.js: once a domain is set there, the canonical, Open Graph,
// sitemap and CNAME checks switch on by themselves. Set notFoundPage to true with 404.html.
import { site as siteInfo } from '../src/siteInfo.js'

export const site = {
  origin: siteInfo.url.replace(/\/$/, ''),
  // The github.io project-pages path, which the same build must also work under.
  subPath: '/sprig-web/',
  pages: [
    { path: '/', lang: 'en', indexable: true, minText: 300, jsonLd: false },
    { path: '/privacy/', lang: 'en', indexable: true, minText: 500, minDescription: 20, jsonLd: false },
    { path: '/terms/', lang: 'en', indexable: true, minText: 500, minDescription: 20, jsonLd: false },
  ],
  notFoundPage: false,
}
