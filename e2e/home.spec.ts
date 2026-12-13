import { expect, test } from '@playwright/test'

const forbidden = [
  '+38% conversie',
  'Performance 98',
  'Lisa van Studio Noord',
  'Premium AI-webbureau',
  'Live in 48 uur',
]

test('homepage toont echte projecten en een consistente hoofdactie', async ({ page }) => {
  const consoleErrors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text())
  })
  await page.goto('/')

  await expect(page.locator('h1')).toHaveCount(1)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Jij onderneemt. Ik regel je website.')
  await expect(page.getByRole('link', { name: 'Start mijn website' }).first()).toBeVisible()
  await expect(page.getByRole('link', { name: /Bekijk live werk/ }).first()).toBeVisible()
  await expect(page.locator('#hero-case-title')).toHaveText('Dippingpools.com')
  const project = page.getByRole('button', { name: 'Ontwikkelbegeleiding.nl', exact: true })
  await expect(project).toBeVisible()
  await project.click()
  await expect(page.locator('#hero-case-title')).toHaveText('Ontwikkelbegeleiding.nl')
  await expect(page.locator('footer')).toContainText('Jannik Dienstverlening')

  const body = await page.locator('body').innerText()
  for (const claim of forbidden) expect(body).not.toContain(claim)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true)
  expect(consoleErrors).toEqual([])
})

for (const viewport of [
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 1000 },
  { width: 1920, height: 1080 },
]) {
  test(`homepage heeft geen horizontale overflow op ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/')
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true)
  })
}
