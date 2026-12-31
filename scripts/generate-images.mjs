/**
 * Regenerates public/og-image.png (1200×630) and public/apple-touch-icon.png (180×180)
 * using the locally installed Playwright/Chromium. Run with: npm run og
 * Fonts are loaded from node_modules so the images match the site.
 */
import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

// Playwright is not a project dependency; install it globally or with `npm i -D playwright`.
const { chromium } = createRequire(import.meta.url)('playwright')

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const font = (p) => readFileSync(resolve(root, 'node_modules', p)).toString('base64')
const serif = font('@fontsource-variable/source-serif-4/files/source-serif-4-latin-opsz-normal.woff2')
const sans = font('@fontsource-variable/source-sans-3/files/source-sans-3-latin-wght-normal.woff2')

const fonts = `
@font-face{font-family:S;src:url(data:font/woff2;base64,${serif}) format('woff2');font-weight:200 900}
@font-face{font-family:N;src:url(data:font/woff2;base64,${sans}) format('woff2');font-weight:200 900}
*{margin:0;box-sizing:border-box}`

const og = `<html><head><style>${fonts}
body{width:1200px;height:630px;background:#fff;color:#2e2d29;display:flex;flex-direction:column;font-family:N}
.bar{background:#8c1515;color:#fff;height:64px;display:flex;align-items:center;justify-content:space-between;padding:0 80px;font-size:22px;font-weight:600}
.main{flex:1;padding:64px 80px 0;position:relative}
.rule{width:64px;height:6px;background:#8c1515}
.kick{margin-top:24px;font-size:20px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#8c1515}
h1{margin-top:14px;font-family:S;font-weight:600;font-size:70px;line-height:1.08;letter-spacing:-.015em;max-width:960px}
.foot{height:104px;border-top:1px solid #dad7cb;display:flex;align-items:center;justify-content:space-between;padding:0 80px}
.name{font-family:S;font-weight:600;font-size:36px}
.stats{display:flex;gap:40px;font-size:19px;color:#53565a}
.stats b{font-family:S;color:#8c1515;font-size:30px;font-weight:600;margin-right:8px}
</style></head><body>
<div class="bar"><span>Senior AI Engineer &amp; Data Scientist</span><span style="opacity:.85;font-weight:400">Applied AI · ML · Generative AI</span></div>
<div class="main"><div class="rule"></div><div class="kick">Portfolio</div>
<h1>Building intelligent systems that solve real-world problems.</h1></div>
<div class="foot"><div class="name">Anurag Mishra</div>
<div class="stats"><span><b>9+</b>years</span><span><b>13K+</b>daily users</span><span><b>$2M+</b>annual impact</span></div></div>
</body></html>`

const icon = `<html><head><style>${fonts}
body{width:180px;height:180px;background:#8c1515;display:grid;place-items:center}
span{font-family:S;font-weight:700;font-size:84px;color:#fff;letter-spacing:-.02em}
</style></head><body><span>AM</span></body></html>`

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.setContent(og, { waitUntil: 'load' })
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: resolve(root, 'public/og-image.png') })
await page.setViewportSize({ width: 180, height: 180 })
await page.setContent(icon, { waitUntil: 'load' })
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: resolve(root, 'public/apple-touch-icon.png') })
await browser.close()
console.log('Wrote public/og-image.png and public/apple-touch-icon.png')
