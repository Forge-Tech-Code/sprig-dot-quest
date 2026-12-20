// Checks specific to the Sprig site, most of them rules from CLAUDE.md.
import { test, describe, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { site, loadPage, textOf, serveDist } from './lib.mjs'
import { site as siteInfo } from '../src/siteInfo.js'

const pages = site.pages.map((p) => ({ ...p, ...loadPage(p.path) }))

describe('page: Sprig', () => {
  test('P01 no root-relative paths, which break under the github.io sub-path', () => {
    for (const { path, html } of pages) assert.doesNotMatch(html, /\s(?:href|src|srcset)="\/(?!\/)/, path)
  })

  test('P02 the Play button has the listing and the price from siteInfo.js', () => {
    const play = [...loadPage('/').document.querySelectorAll('a[href*="play.google.com"]')]
    assert.ok(play.length > 0, 'no Play button')
    for (const a of play) {
      assert.equal(a.getAttribute('href'), siteInfo.playUrl)
      assert.ok(textOf(a).includes(siteInfo.price), `the button does not show ${siteInfo.price}`)
    }
  })
})

describe('page: Sprig in the browser', () => {
  let server
  let browser
  before(async () => {
    server = await serveDist()
    browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
  })
  after(async () => {
    await browser?.close()
    await server?.close()
  })

  /** A fresh visitor. `outside` collects every request to another origin; all are blocked. */
  async function visit(urlPath, options = {}) {
    const context = await browser.newContext(options)
    const page = await context.newPage()
    const outside = []
    await page.route('**/*', (route) => {
      if (route.request().url().startsWith(server.origin)) return route.continue()
      outside.push(route.request().url())
      return route.abort()
    })
    await page.goto(server.origin + urlPath, { waitUntil: 'networkidle' })
    return { page, context, outside }
  }

  test('P03 nothing is loaded from another origin', async () => {
    for (const { path } of pages) {
      const { context, outside } = await visit(path)
      await context.close()
      assert.deepEqual(outside, [], path)
    }
  })

  test('P04 every page survives hydration under the github.io sub-path', async () => {
    for (const { path } of pages) {
      const context = await browser.newContext()
      const page = await context.newPage()
      const bad = []
      await page.route('**/*', async (route) => {
        const url = new URL(route.request().url())
        if (url.origin !== server.origin) return route.abort()
        if (!url.pathname.startsWith(site.subPath)) { bad.push(url.pathname); return route.abort() }
        const response = await route.fetch({ url: server.origin + url.pathname.slice(site.subPath.length - 1) })
        if (!response.ok()) bad.push(url.pathname)
        return route.fulfill({ response })
      })
      await page.goto(server.origin + site.subPath + path.slice(1), { waitUntil: 'networkidle' })
      const h1 = await page.locator('h1').allTextContents()
      await context.close()
      assert.deepEqual(bad, [], `${path}: requests outside the sub-path, or missing`)
      assert.deepEqual(h1, [textOf(loadPage(path).document.querySelector('h1'))], `${path} was replaced on hydration`)
    }
  })

  test('P05 the theme follows the system and saves nothing until the visitor flips it', async () => {
    for (const colorScheme of ['light', 'dark']) {
      const { page, context } = await visit('/', { colorScheme })
      const theme = () => page.evaluate(() => [document.documentElement.dataset.theme ?? null, localStorage.getItem('theme')])
      const flipped = colorScheme === 'light' ? 'dark' : 'light'
      assert.deepEqual(await theme(), [null, null])
      await page.locator('button.theme').first().click()
      assert.deepEqual(await theme(), [flipped, flipped])
      await page.goto(`${server.origin}/privacy/`)
      assert.deepEqual(await theme(), [flipped, flipped], 'the choice is lost on the next page')
      await context.close()
    }
  })

  test('P06 watering and the days slider change the plant and its caption', async () => {
    const { page, context } = await visit('/', { reducedMotion: 'reduce' })
    const status = page.locator('.status')
    const slider = page.locator('#days')
    const tint = () => page.locator('.droop canvas').last().evaluate((c) => c.style.filter)
    await page.locator('.droop.ready').waitFor()
    assert.equal(await status.textContent(), 'Due 3 days ago')
    assert.doesNotMatch(await tint(), /sepia\(0\)/, 'a thirsty plant does not look thirsty')
    await page.getByRole('button', { name: 'Water' }).click()
    assert.equal(await status.textContent(), 'Just watered')
    assert.match(await tint(), /sepia\(0\)/)
    for (const [day, text] of [['6', 'Water in 1 day'], ['7', 'Water today'], ['8', 'Due 1 day ago']]) {
      await slider.fill(day)
      assert.equal(await status.textContent(), text)
    }
    await context.close()
  })
})
