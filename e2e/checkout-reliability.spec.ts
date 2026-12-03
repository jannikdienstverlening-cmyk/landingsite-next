import { expect, test } from '@playwright/test'

test('retrying a lost checkout response keeps the same payment attempt', async ({ page }) => {
  const requests: Array<{ requestId: string; pakket: string }> = []
  await page.route('**/api/stripe/checkout', async route => {
    requests.push(route.request().postDataJSON())
    if (requests.length === 1) await route.abort('failed')
    else await route.fulfill({ status: 503, json: { error: 'Tijdelijk niet beschikbaar.' } })
  })
  await page.goto('/start?pakket=pro')
  await page.getByRole('checkbox').check()
  const button = page.locator('.start-checkout button')
  await button.click()
  await expect(page.locator('.start-checkout [role="alert"]')).toBeVisible()
  await button.click()
  await expect(page.locator('.start-checkout [role="alert"]')).toHaveText('Tijdelijk niet beschikbaar.')
  expect(requests).toHaveLength(2)
  expect(requests[0].requestId).toBe(requests[1].requestId)
  expect(requests[1].pakket).toBe('pro')
  await expect(button).toBeEnabled()
})

test('oude en ongeldige pakketlinks tonen geen keuzescherm of automatische toestemming', async ({ page }) => {
  await page.goto('/start?pakket=pro')
  for (const value of ['premium', 'constructor', '__proto__']) {
    await page.goto(`/start?pakket=${value}`)
    await expect(page).toHaveURL(/\/start$/)
    await expect(page.getByRole('checkbox')).not.toBeChecked()
    await expect(page.locator('.start-checkout button')).toBeDisabled()
    await expect(page.locator('.start-package-tabs')).toHaveCount(0)
    await expect(page.getByRole('heading', { name: 'Dit wordt jouw nieuwe website.' })).toBeVisible()
  }
})

test('only a confirmed expired checkout starts a fresh attempt', async ({ page }) => {
  const requestIds: string[] = []
  await page.route('**/api/stripe/checkout', route => {
    requestIds.push(route.request().postDataJSON().requestId)
    return route.fulfill({ status: 409, json: { code: 'checkout_expired', error: 'Betaalpoging verlopen.' } })
  })
  await page.goto('/start?pakket=pro')
  await page.getByRole('checkbox').check()
  const button = page.locator('.start-checkout button')
  await button.click()
  await expect(page.locator('.start-checkout [role="alert"]')).toHaveText('Betaalpoging verlopen.')
  await button.click()
  await expect(button).toBeEnabled()
  expect(requestIds).toHaveLength(2)
  expect(requestIds[0]).not.toBe(requestIds[1])
})

test('intake stays locked after an unavailable payment and can retry', async ({ page }) => {
  let paid = false
  await page.route('**/api/order?*', route => route.fulfill(paid
    ? { status: 200, json: { order: { id: 'test-order', status: 'paid', pakket: 'pro' } } }
    : { status: 503, json: { error: 'Unavailable' } }))
  await page.goto('/intake/cs_test_browsercheck')
  await expect(page.getByRole('heading', { name: 'Je betaalbevestiging' })).toBeVisible()
  await expect(page.locator('#intake-form')).toHaveCount(0)
  await expect(page.getByRole('navigation', { name: 'Contact met Jannik over je website' })).toHaveCount(0)
  paid = true
  await page.getByRole('button', { name: 'Opnieuw controleren' }).click()
  await expect(page.getByLabel('Bedrijfsnaam')).toBeVisible()
})

test('intake waits for payment confirmation before showing any form', async ({ page }) => {
  let checks = 0
  await page.clock.install()
  await page.route('**/api/order?*', route => route.fulfill({ json: { order: {
    id: 'test-order', status: ++checks === 1 ? 'pending' : 'paid', pakket: 'starter',
  } } }))
  await page.goto('/intake/cs_test_browsercheck')
  await expect(page.getByText('Betaling veilig controleren…')).toBeVisible()
  await expect(page.locator('#intake-form')).toHaveCount(0)
  await expect(page.getByText('Betaling ontvangen', { exact: true })).toHaveCount(0)
  await expect(page.getByRole('link', { name: 'App Jannik' })).toHaveCount(0)
  await page.clock.runFor(3500)
  await expect(page.getByLabel('Bedrijfsnaam')).toBeVisible()
  await expect(page.getByRole('link', { name: 'App Jannik' })).toBeVisible()
  expect(checks).toBe(2)
})

test('intake works when browser storage is blocked', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  await page.addInitScript(() => Object.defineProperty(window, 'sessionStorage', { get() { throw new DOMException('Blocked', 'SecurityError') } }))
  await page.route('**/api/order?*', route => route.fulfill({ json: { order: { id: 'test-order', status: 'paid', pakket: 'starter' } } }))
  await page.goto('/intake/cs_test_browsercheck')
  await page.getByLabel('Bedrijfsnaam').fill('Browser test')
  await expect(page.getByLabel('Bedrijfsnaam')).toHaveValue('Browser test')
  expect(errors).toEqual([])
})

test('a paid intake restores saved input after reloading', async ({ page }) => {
  await page.route('**/api/order?*', route => route.fulfill({ json: { order: { id: 'test-order', status: 'paid', pakket: 'pro' } } }))
  await page.goto('/intake/cs_test_browsercheck')
  await page.getByLabel('Bedrijfsnaam').fill('Opgeslagen testbedrijf')
  await page.reload()
  await expect(page.getByLabel('Bedrijfsnaam')).toHaveValue('Opgeslagen testbedrijf')
})

test('generation status without a signed token is rejected without polling', async ({ page }) => {
  let polls = 0
  await page.route('**/api/generated?*', route => { polls++; return route.abort() })
  await page.goto('/genereren/test-order')
  await expect(page.getByRole('heading', { name: 'Dit vraagt onze aandacht.' })).toBeVisible()
  await expect(page.getByText('De beveiligde statuslink ontbreekt. Open de link opnieuw vanuit je intake.')).toBeVisible()
  expect(polls).toBe(0)
})

for (const width of [390, 1440]) {
  test(`paid contact opens separately and keeps the intake on ${width}px`, async ({ page, context }, testInfo) => {
    await page.setViewportSize({ width, height: 900 })
    await page.route('**/api/order?*', route => route.fulfill({ json: { order: { id: 'test-order', status: 'paid', pakket: 'pro' } } }))
    await page.goto('/intake/cs_test_browsercheck')
    await expect(page.getByText('Betaling ontvangen', { exact: true })).toBeVisible()
    const contact = page.getByRole('navigation', { name: 'Contact met Jannik over je website' })
    const formLink = contact.getByRole('link', { name: 'Contactformulier' })
    const appLink = contact.getByRole('link', { name: 'App Jannik' })
    await expect(formLink).toHaveAttribute('href', '/#contact')
    await expect(appLink).toHaveAttribute('href', 'https://wa.me/31653928832')
    for (const link of [formLink, appLink]) {
      await expect(link).toHaveAttribute('target', '_blank')
      await expect(link).toHaveAttribute('rel', /noreferrer/)
    }
    await expect(page.locator('.intake-shell')).toHaveCSS('background-color', 'rgb(246, 247, 242)')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    await page.screenshot({ path: testInfo.outputPath(`paid-contact-${width}.png`) })
    await page.getByLabel('Bedrijfsnaam').fill('Testbedrijf')
    const newTab = context.waitForEvent('page')
    await formLink.click()
    const tab = await newTab
    await expect(tab).toHaveURL(/\/#contact$/)
    await expect(tab.locator('#contact').getByRole('button', { name: 'Vraag versturen' })).toBeVisible()
    expect(await tab.evaluate(() => document.referrer)).toBe('')
    await tab.close()
    await expect(page.getByLabel('Bedrijfsnaam')).toHaveValue('Testbedrijf')
  })

  test(`checkout and blocked intake fit on ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/start?pakket=pro')
    await expect(page.locator('.start-checkout button')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    await page.screenshot({ path: testInfo.outputPath(`checkout-${width}.png`), fullPage: true })
    await page.route('**/api/order?*', route => route.fulfill({ status: 404, json: { error: 'Not found' } }))
    await page.goto('/intake/cs_test_browsercheck')
    await expect(page.getByRole('heading', { name: 'Je betaalbevestiging' })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    await page.screenshot({ path: testInfo.outputPath(`payment-status-${width}.png`) })
  })
}
