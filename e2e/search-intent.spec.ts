import { expect, test } from '@playwright/test'
import { commercialConfig, euro } from '../config/commercial'
import { seoPage } from '../content/seo-pages'

const pages = [
  ['/kosten-website-laten-maken', '/algemene-voorwaarden#website-overname'],
  ['/landingspagina-laten-maken', '/werk#dippingpools'],
  ['/website-laten-maken-zzp', '/werk#ontwikkelbegeleiding-rh'],
] as const

for (const width of [360, 390, 1440]) {
  test(`dienstenpagina’s tonen de juiste prijs en verwijzen naar het juiste voorbeeld bij ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 940 })
    for (const [path, target] of pages) {
      const entry = seoPage(path)
      const response = await page.goto(path)
      expect(response?.status()).toBe(200)
      await expect(page).toHaveTitle(entry.title)
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', entry.canonical)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(entry.h1)
      await expect(page.locator(`main a[href="${target}"]`).first()).toBeVisible()
      if (path === '/kosten-website-laten-maken') {
        await expect(page.getByText(euro(12 * commercialConfig.management.monthlyPrice) + ' inclusief btw', { exact: true })).toBeVisible()
      }
      await page.evaluate(() => document.fonts.ready)
      const headingFits = await page.locator('h1').evaluate((heading) => {
        const range = document.createRange()
        range.selectNodeContents(heading)
        return Array.from(range.getClientRects()).every((line) => line.right <= document.documentElement.clientWidth && line.left >= 0)
      })
      expect(headingFits).toBe(true)
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true)
      await page.screenshot({ path: testInfo.outputPath(path.slice(1) + '.png'), animations: 'disabled', fullPage: true })
    }
  })
}
