import { test, expect } from '@playwright/test'

for (const width of [390, 1440]) {
  test(`organische instap naar bevestigde bestelling en contact bij ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    const events: Record<string, string>[] = []
    await page.exposeFunction('recordTestEvent', (e: Record<string, string>) => events.push(e))
    await page.addInitScript(() => window.addEventListener('landingsite:analytics', event => {
      (window as unknown as { recordTestEvent: (e: unknown) => void }).recordTestEvent((event as CustomEvent).detail)
    }))
    const count = (name: string) => events.filter(e => e.event === name).length
    await page.route('**/api/stripe/checkout', route => route.fulfill({ json: { url: '/intake/cs_test_example' } }))
    await page.route('**/api/order?*', route => route.fulfill({ json: { order: { id: 'test-order', status: 'paid', pakket: 'pro' } } }))
    await page.goto('/website-laten-maken-zzp')
    await page.locator('.seo-service-actions').getByRole('link', { name: 'Start mijn website' }).click()
    await expect(page).toHaveURL(/\/start$/)
    expect(count('checkout_complete')).toBe(0)
    await page.getByRole('checkbox').check()
    await page.locator('.start-checkout button').click()
    await expect(page.getByText('Betaling ontvangen', { exact: true })).toBeVisible()
    await page.reload()
    await expect(page.getByLabel('Bedrijfsnaam')).toBeVisible()
    expect(count('checkout_complete')).toBe(1)
    expect(events.find(e => e.event === 'checkout_complete')?.page_path).toBe('/intake')
    expect(events.find(e => e.event === 'hero_start_click')?.location).toBe('seo_service_intro')

    await page.goto('/kosten-website-laten-maken')
    await page.getByRole('link', { name: 'Vraag of jouw wensen erbij passen' }).click()
    const form = page.locator('#contact form')
    await form.getByLabel('Naam', { exact: true }).fill('Lokale test')
    await form.getByLabel('E-mailadres').fill('local@example.com')
    await form.getByLabel('Korte vraag').fill('Past mijn project in het abonnement?')
    let ok = false
    await page.route('**/api/contact', route => route.fulfill(ok ? { json: { ok: true, accepted: true } } : { status: 500, json: { error: 'Verzenden mislukt.' } }))
    await form.getByRole('button').click()
    await expect(form.locator('.form-message--error')).toBeVisible()
    expect(count('question_form_submit')).toBe(0)
    ok = true
    await form.getByRole('button').click()
    await expect(form.locator('.form-message--success')).toBeVisible()
    await expect.poll(() => count('question_form_submit')).toBe(1)
  })
}
