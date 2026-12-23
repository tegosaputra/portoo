import { chromium } from 'playwright'
import { statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// Run with: node scripts/render-linkedin-banner.mjs
// 3x Retina scale of 1584 x 396 -> 4752 x 1188 px (Ultra HD, exact 4:1 LinkedIn ratio)
const SCALE = 3
const BASE_WIDTH = 1584
const BASE_HEIGHT = 396

const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }))
try {
  const page = await browser.newPage({
    viewport: { width: BASE_WIDTH, height: BASE_HEIGHT },
    deviceScaleFactor: SCALE,
  })
  await page.goto(new URL('./linkedin-banner.html', import.meta.url).href, { waitUntil: 'networkidle' })
  await page.evaluate(async () => {
    await document.fonts.ready
    if (document.documentElement.scrollWidth > 1584 || document.documentElement.scrollHeight > 396) {
      throw new Error('LinkedIn banner overflows the 1584 x 396 canvas')
    }
  })
  const outPath = fileURLToPath(new URL('../output/linkedin-banner-tego-hd.png', import.meta.url))
  const defaultOutPath = fileURLToPath(new URL('../output/linkedin-banner-tego.png', import.meta.url))
  await page.screenshot({ path: outPath, type: 'png' })
  await page.screenshot({ path: defaultOutPath, type: 'png' })
  const sizeKb = Math.round(statSync(outPath).size / 1024)
  console.log(
    `Rendered Ultra HD banner (${BASE_WIDTH * SCALE} x ${BASE_HEIGHT * SCALE} px, ${sizeKb} KB) -> output/linkedin-banner-tego-hd.png`,
  )
} finally {
  await browser.close()
}
