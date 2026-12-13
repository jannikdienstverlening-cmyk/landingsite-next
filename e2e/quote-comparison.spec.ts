import { test, expect } from '@playwright/test'
import { commercialConfig, euro } from '../config/commercial'

for (const width of [360, 390, 768, 1440]) {
  test('menu Kosten en snelkoppeling naar offerte op ' + width, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 844 })
    await page.goto('/')
    const shortcut = page.locator('.studio-hero').getByRole('link', { name: 'Vergelijk je offerte' })
    await expect(shortcut).toBeInViewport()
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: info.outputPath('links-' + width + '.png') })
    await shortcut.click()
    await expect(page).toHaveURL(/\/kosten-website-laten-maken#vergelijk$/)
    await expect(page.getByRole('heading', { name: 'Wat staat er op je offerte?' })).toBeInViewport()
    await page.goto('/')
    const menu = page.locator('.studio-menu')
    if (await menu.isVisible()) await menu.click()
    await page.locator('header').getByRole('link', { name: 'Kosten', exact: true }).click()
    await expect(page).toHaveURL(/\/kosten-website-laten-maken$/)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Wat kost een website laten maken?')
  })
}

for (const width of [360, 390, 768, 1440]) {
  test('offerte naar nieuwe abonnee ' + width, async ({ browser, baseURL }, info) => {
    const page = await browser.newPage({ baseURL, viewport: { width, height: 844 }, hasTouch: width < 1000 })
    const events: Record<string, string>[] = []
    const errors: string[] = []
    page.on('pageerror', err => errors.push(err.message))
    await page.exposeFunction('recordOffer', (e: Record<string, string>) => events.push(e))
    await page.addInitScript(() => window.addEventListener('landingsite:analytics', event => {
      (window as unknown as { recordOffer: (e: unknown) => void }).recordOffer((event as CustomEvent).detail)
    }))
    await page.route('**/api/order?*', route => route.fulfill({ json: { order: {
      id: 'hidden-order', pakket: 'pro', status: 'paid', firstSubscriptionPayment: true,
    } } }))
    let attempts = 0
    await page.route('**/api/stripe/checkout', route => {
      attempts++
      return route.fulfill({ json: { url: '/intake/cs_test_example' } })
    })
    await page.goto('/kosten-website-laten-maken?utm_content=hidden-utm', { referer: 'https://www.google.nl/' })
    const press = async (target: ReturnType<typeof page.locator>) => {
      if (width < 1000) await target.tap()
      else await target.press('Enter')
    }
    await press(page.getByRole('link', {name:'Vergelijk je offerte'}))
    const button = page.getByRole('button', { name: 'Bereken het verschil' })
    await press(button)
    const build = page.getByLabel('Bouw', { exact: true })
    await expect(build).toBeFocused()
    await build.fill('-10')
    await page.getByLabel('Hosting', { exact: true }).fill('100')
    await page.getByLabel('Onderhoud', { exact: true }).fill('0')
    await press(button)
    await expect(page.locator('#vergelijk').getByRole('alert')).toHaveCount(1)
    await build.fill('1.001,23')
    await page.getByLabel('Periode hosting').selectOption('year')
    await page.getByLabel('Excl. btw', { exact: true }).check()
    await press(button)
    const region = page.getByRole('region', {name: 'Jouw vergelijking'})
    await expect(region).toBeFocused()
    await expect(region).toContainText(euro(1332.49, 2))
    await expect(region).toContainText('Landingsite is')
    await expect(region).toContainText('Jouw offerte is')
    await expect(region.getByRole('heading', { name: 'Na 24 maanden' })).toBeInViewport()
    await expect.poll(() => events.filter(e => e.event === 'package_compare').length).toBe(1)
    await page.screenshot({path: info.outputPath('result'+width+'.png')})
    await build.fill('0')
    await expect(region).toHaveCount(0)
    await page.getByLabel('Incl. btw', {exact:true}).check()
    await page.getByLabel('Hosting', { exact: true }).fill(String(commercialConfig.management.monthlyPrice * 12))
    await press(button)
    await expect(region.getByText('Beide kosten evenveel.')).toHaveCount(2)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    await press(region.getByRole('link', {name:'Start mijn website'}))
    await expect(page).toHaveURL(/\/start$/)
    await page.getByRole('checkbox').check()
    await page.locator('.start-checkout button').evaluate(el => { if (el instanceof HTMLButtonElement) { el.click(); el.click() } })
    await expect(page.getByText(/Je eerste maand is betaald/)).toBeVisible()
    await page.reload()
    await expect(page.getByLabel('Bedrijfsnaam')).toBeVisible()
    await page.goBack()
    await page.goForward()
    await expect(page.getByLabel('Bedrijfsnaam')).toBeVisible()
    expect(attempts).toBe(1)
    expect(events.filter(e => e.checkout_kind === 'first_subscription')).toHaveLength(1)
    expect(events.some(e => e.event === 'organic_landing')).toBe(true)
    expect(JSON.stringify(events)).not.toMatch(/hidden-|cs_test|1001|1332/)
    expect(errors).toEqual([])
    await page.close()
  })
}
