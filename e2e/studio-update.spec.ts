import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { commercialConfig } from '../config/commercial'

for (const width of [360, 390, 768, 1440]) {
  test(`websiteplan, mobiel project en korte bestelling op ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: width < 390 ? 800 : 844 })
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    await page.locator('.plan-jump').click()
    const plan = page.locator('#websiteplan')
    await plan.getByText('Ik adviseer of begeleid mensen').click()
    await plan.getByText('Een afspraak maken').click()
    await plan.getByText('Ja, die wil ik vernieuwen').click()
    await expect(plan.locator('.plan-example')).toHaveAttribute('href', '/werk#ontwikkelbegeleiding-rh')
    await expect(plan).toContainText('Plan een kennismaking')
    await expect(plan).toContainText('huidige site')
    await expect(plan.getByText('App Jannik')).toHaveAttribute('href', /^https:\/\/wa\.me\/\d+$/)
    await plan.screenshot({ path: testInfo.outputPath('plan-' + width + '.png') })
    await plan.getByText('Vorige vraag').click()
    await plan.getByText('Nee, dit wordt mijn eerste').click()
    await expect(plan).toContainText('bedrijfsgegevens')
    await plan.getByText('Opnieuw beginnen').click()
    await plan.getByText('Ik doe werk op locatie').click()
    await plan.getByText('Een offerte aanvragen').click()
    await plan.getByText('Nee, dit wordt mijn eerste').click()
    await plan.getByText('Start mijn website').click()
    await expect(page).toHaveURL(/\/start$/)
    await page.evaluate(() => document.fonts.ready)
    const button = page.locator('.start-checkout button')
    await expect(button).toBeDisabled()
    const box = await button.boundingBox()
    console.log('Stripe', width, 'y=', box?.y)
    expect(box!.y).toBeLessThan(840)
    await expect(page.locator('.order-summary__total')).toContainText(String(commercialConfig.management.monthlyPrice))
    await page.screenshot({ path: testInfo.outputPath('checkout-' + width + '.png') })
    await page.getByRole('checkbox').check()
    await expect(button).toBeEnabled()
    await page.goto('/werk')
    const project = page.locator('.work-detail').first()
    await project.locator('.work-tour button').click()
    await expect(project.locator('.mobile-project-frame')).toBeVisible()
    await expect(project.locator('.browser-frame')).toBeHidden()
    expect((await project.locator('.mobile-project-frame').boundingBox())!.height).toBeGreaterThan(360)
    await project.screenshot({ path: testInfo.outputPath('project-' + width + '.png') })
    await project.locator('.work-tour button').click()
    await expect(project.locator('.browser-frame')).toBeVisible()
    await expect(project.locator('.work-start')).toHaveAttribute('href', '/start')
    expect(errors).toEqual([])
  })
}

for (const width of [390, 1440]) {
  test(`leesbaarheid van verkoop- en blogpagina’s op ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 })
    test.setTimeout(90_000)
    const violations: string[] = []
    for (const path of ['/landingspagina-laten-maken','/website-laten-maken-zzp','/kosten-website-laten-maken','/over-landingsite','/werk','/blog','/blog/hoe-controleer-je-een-website-op-gebroken-links']) {
      const response = await page.goto(path)
      expect(response?.ok(), path).toBe(true)
      await page.evaluate(() => document.fonts.ready)
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path).toBe(true)
      await page.screenshot({ path: testInfo.outputPath(path.split('/').pop() + '-' + width + '.png') })
      const audit = await new AxeBuilder({ page }).include('main').withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()
      for (const problem of audit.violations) violations.push(path + ' ' + problem.id + ': ' + problem.nodes.map(node => node.target.join(' ')).join(', '))
    }
    expect(violations).toEqual([])
  })
}

test('feitenoverzicht is openbaar, verkoopoverzicht is beveiligd', async ({ request }) => {
  const overview = await request.get('/api/admin/overview')
  expect(overview.status()).toBe(401)
  const facts = await request.get('/llms.txt')
  expect(facts.ok()).toBe(true)
  expect(await facts.text()).toContain('€' + commercialConfig.management.monthlyPrice + ' per maand inclusief btw')
})

test('beheer toont open intakes en controleert alleen-lezen de betaalinstellingen', async ({ page }) => {
  await page.route('**/api/admin/orders', route => route.fulfill({ json: {
    asOf: Date.parse('2026-12-13T14:00:00Z'), partners: [], commissions: [],
    orders: [{ id: 'local', status: 'paid', management_started_at: '2026-12-11T13:00:00Z', management_status: 'active', pakket: 'pro', created_at: '2026-12-11T13:00:00Z', intake_forms: [], generated_pages: [] }],
  } }))
  await page.route('**/api/admin/overview', route => route.fulfill({ json: { waiting: 1, overdue: 0, pages: [{ page: '/werk', count: 1 }] } }))
  await page.route('**/api/admin/stripe-health', route => {
    expect(route.request().method()).toBe('GET')
    return route.fulfill({ json: { ready: false, checks: { webhooks: { ok: false } } } })
  })
  await page.goto('/admin')
  await expect(page.getByText('/werk: 1')).toBeVisible()
  await page.getByText('Intake herinneren').click()
  await expect(page.getByText(/Heb je hulp nodig bij het invullen/)).toBeVisible()
  await page.getByRole('button', { name: 'Controleer Stripe-instellingen' }).click()
  await expect(page.getByText('Controleer: Betaalmeldingen')).toBeVisible()
})

for (const width of [390, 1440]) {
  test(`klantportaal: contact bij actief abonnement op ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 })
    await page.route('**/api/management/status?*', route => route.fulfill({ json: {
      management: { management_started_at: '2026-12-04T10:00:00Z', management_status: 'active', can_activate: false },
    } }))
    await page.goto('/beheer/local-test?token=local-only')
    await expect(page.getByRole('link', { name: 'Stuur een bericht' })).toHaveAttribute('href', '/#contact')
    await expect(page.getByRole('link', { name: 'app Jannik' })).toHaveAttribute('rel', /noreferrer/)
    await expect(page.getByText('Open beveiligd klantportaal')).toBeVisible()
    await expect(page.getByText('Websitebeheer activeren')).toHaveCount(0)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await page.screenshot({ path: testInfo.outputPath('portal-' + width + '.png'), fullPage: true })
  })
}
