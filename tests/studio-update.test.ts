import assert from 'node:assert/strict'
import test from 'node:test'
import { countSales, needsIntake } from '../lib/order-overview'
import { copyBrief } from '../lib/claude'
import { GET as facts } from '../app/llms.txt/route'
import { commercialConfig } from '../config/commercial'

test('alleen een actieve, betaalde order zonder intake komt na 24 uur op de lijst', () => {
  const now = Date.parse('2026-12-13T14:00:00Z')
  const order = { status: 'paid', management_status: 'active', management_started_at: '2026-12-12T14:00:00Z', intake_forms: [] }
  assert.ok(needsIntake(order, now))
  assert.ok(!needsIntake(order, now - 1))
  assert.ok(!needsIntake({ ...order, status: 'pending' }, now))
  assert.ok(!needsIntake({ ...order, management_status: 'cancelled' }, now))
  assert.ok(!needsIntake({ ...order, intake_forms: [{}] }, now))
})

test('overzicht telt gecombineerde orders en geeft alleen bekende openbare paden terug', () => {
  const order = { stripe_session_id: 'a', management_checkout_session_id: 'a', referral_attribution_id: 'r' }
  const sources = new Map([['r', '/werk?ref=hidden'], ['x', '/intake/private']])
  const result = countSales([order, order, { ...order, management_checkout_session_id: 'b' },
    { ...order, stripe_session_id: 'c', management_checkout_session_id: 'c', referral_attribution_id: null },
    { ...order, stripe_session_id: 'd', management_checkout_session_id: 'd', referral_attribution_id: 'x' }], sources, new Set(['/werk']))
  assert.deepEqual(result, [{ page: 'Onbekend', count: 2 }, { page: '/werk', count: 1 }])
})

test('de tekstbrief bevat de gewenste actie, niet de contact- of uploadvelden', () => {
  const brief = copyBrief({ pakket: 'pro', bedrijfsnaam: 'Test', niche: 'Test', beschrijving: '', usp_1: '', usp_2: '', usp_3: '',
    extra_fields: { primaire_actie: 'Afspraak aanvragen', contactemail: 'hidden@example.org', contacttelefoon: 'hidden', hero_image_url: 'hidden', testimonials: [{ naam: 'hidden', tekst: 'hidden' }] } })
  assert.equal(brief.primaire_actie, 'Afspraak aanvragen')
  assert.doesNotMatch(JSON.stringify(brief), /hidden/)
})

test('het feitenoverzicht gebruikt de centrale prijs en verwijst niet naar afgeschermde routes', async () => {
  const response = facts()
  assert.equal(response.headers.get('X-Robots-Tag'), 'noindex')
  const text = await response.text()
  assert.ok(text.includes('€' + commercialConfig.management.monthlyPrice + ' per maand inclusief btw'))
  assert.match(text, /werk#dippingpools/)
  assert.doesNotMatch(text, /landingsite\.nl\/(?:intake|admin|beheer|start|preview|api)\b/)
})
