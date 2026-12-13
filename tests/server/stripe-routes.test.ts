import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import test, { beforeEach } from 'node:test'
import { NextRequest } from 'next/server'
import { GET as readOrder } from '../../app/api/order/route'
import { POST as checkout } from '../../app/api/stripe/checkout/route'
import { POST as webhook } from '../../app/api/stripe/webhook/route'
import { GET as health } from '../../app/api/admin/stripe-health/route'
import { getStripe } from '../../lib/stripe'
import { getSupabase } from '../../lib/supabase'
import { getResend } from '../../lib/resend'
import { commercialConfig, websiteOffer } from '../../config/commercial'

// Provider calls are always mocked; this suite never creates payments or database rows.
process.env.STRIPE_SECRET_KEY = 'sk_test_localmock'
process.env.STRIPE_WEBHOOK_SECRET = 'whsec_localmock'
process.env.STRIPE_PRICE_WEBSITE_MANAGEMENT = 'price_localmanagement'
process.env.STRIPE_BUILD_PRICE_STARTER = 'price_localstarter'
process.env.STRIPE_BUILD_PRICE_PRO = 'price_localpro'
process.env.STRIPE_BUILD_PRICE_PREMIUM = 'price_localpremium'
process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://database.example.com'
process.env.SUPABASE_SERVICE_ROLE_KEY = 'local-mock-key'
process.env.NEXT_PUBLIC_BASE_URL = 'https://www.landingsite.nl'
process.env.ADMIN_SESSION_SECRET = 'local-mock-secret'
process.env.CUSTOMER_PORTAL_SECRET = 'local-mock-customer-secret'
process.env.RESEND_API_KEY = 're_localmock'
process.env.ADMIN_EMAIL = 'admin@example.com'

beforeEach(context => {
  assert.ok('mock' in context)
  context.mock.method(getStripe().tax.registrations, 'list', async () => ({ data: [{ country: 'NL' }] }) as never)
})

test('alleen een betaalde combinatie met bevestigd abonnement is een eerste betaling', async context => {
  const session = 'cs_test_checkout'
  const order = {
    id: 'local', pakket: 'pro', status: 'paid', management_started_at: '2026-01-01',
    management_checkout_session_id: session, management_subscription_id: 'sub_mock',
  }
  let data = order
  context.mock.method(getSupabase(), 'from', () => ({
    select() { return this },
    eq(column: string, value: string) {
      assert.equal(column, 'stripe_session_id')
      assert.equal(value, session)
      return this
    },
    maybeSingle: async () => ({ data, error: null }),
  }) as never)
  for (const candidate of [
    order, { ...order, status: 'pending' }, { ...order, management_started_at: '' },
    { ...order, management_checkout_session_id: 'cs_test_separate' }, { ...order, management_subscription_id: '' },
  ]) {
    data = candidate
    const response = await readOrder(new NextRequest('https://www.landingsite.nl/api/order?session_id=' + session))
    assert.deepEqual(await response.json(), {
      order: { id: order.id, pakket: order.pakket, status: candidate.status, firstSubscriptionPayment: candidate === order },
    })
  }
})

function request(body: unknown, origin = 'https://www.landingsite.nl') {
  return new NextRequest('https://www.landingsite.nl/api/stripe/checkout', {
    method: 'POST', headers: { origin, 'content-type': 'application/json', 'x-forwarded-for': randomUUID() }, body: JSON.stringify({ termsVersion: commercialConfig.version, ...(body as Record<string, unknown>) }),
  })
}

test('each new checkout adds only the recurring website and management item', async context => {
  const create = context.mock.method(getStripe().checkout.sessions, 'create', async () => ({ id: 'cs_test_mock', url: 'https://checkout.stripe.com/c/pay/cs_test_mock' }) as never)
  context.mock.method(getStripe().checkout.sessions, 'retrieve', async () => ({ status: 'open', metadata: { commercial_version: commercialConfig.version }, url: 'https://checkout.stripe.com/c/pay/cs_test_mock' }) as never)
  context.mock.method(getSupabase(), 'from', (() => ({ upsert: async () => ({ error: null }) })) as never)
  for (const pakket of ['starter', 'pro', 'premium'] as const) {
    const requestId = randomUUID()
    assert.equal((await checkout(request({ pakket, requestId, termsAccepted: true }))).status, 200)
    const args = create.mock.calls.at(-1)!.arguments
    const params = args[0]!
    assert.equal(params.mode, 'subscription')
    assert.equal(params.automatic_tax?.enabled, true)
    assert.equal(params.success_url, 'https://www.landingsite.nl/intake/{CHECKOUT_SESSION_ID}')
    assert.equal(params.cancel_url, 'https://www.landingsite.nl/start?status=geannuleerd')
    assert.equal(params.metadata?.pakket, websiteOffer.packageId)
    assert.equal(params.metadata?.offer_name, websiteOffer.name)
    assert.equal(params.line_items!.length, 1)
    assert.deepEqual(params.line_items!.at(-1), { price: 'price_localmanagement', quantity: 1 })
    assert.equal(params.metadata?.build_price_including_vat, '0')
    assert.equal(params.metadata?.initial_payment_including_vat, '79')
    assert.equal(params.metadata?.billing_model, 'subscription-only')
    assert.equal(params.metadata?.terms_version, commercialConfig.version)
    assert.equal(params.metadata?.included_change_minutes, '60')
    assert.equal(params.metadata?.website_rights_model, 'subscription-license')
    const submit = params.custom_text?.submit
    assert.ok(submit && typeof submit === 'object')
    assert.match(submit.message, /websitebouw is inbegrepen/i)
    assert.match(submit.message, /60 minuten kleine wijzigingen/)
    assert.equal(args[1]?.idempotencyKey, `checkout-${requestId}`)
  }
})

test('stale or absent terms acceptance cannot create a checkout or contact providers', async context => {
  const create = context.mock.method(getStripe().checkout.sessions, 'create', () => { throw new Error('Unexpected payment creation') })
  const from = context.mock.method(getSupabase(), 'from', () => { throw new Error('Unexpected database access') })
  const tax = context.mock.method(getStripe().tax.registrations, 'list', () => { throw new Error('Unexpected tax lookup') })
  for (const termsVersion of ['2026-10-11-single-website-offer', '2026-10-30-website-license-60m', undefined]) {
    const response = await checkout(request({ pakket: 'pro', requestId: randomUUID(), termsAccepted: true, termsVersion }))
    assert.equal(response.status, 409)
    assert.equal((await response.json()).code, 'terms_changed')
  }
  assert.equal(create.mock.callCount(), 0)
  assert.equal(from.mock.callCount(), 0)
  assert.equal(tax.mock.callCount(), 0)
})

test('checkout rejects price injection and cross-origin requests before contacting Stripe', async context => {
  const create = context.mock.method(getStripe().checkout.sessions, 'create', async () => { throw new Error('Unexpected network request') })
  const body = { pakket: 'pro', requestId: randomUUID(), termsAccepted: true }
  assert.equal((await checkout(request({ ...body, price: 1 }))).status, 400)
  assert.equal((await checkout(request(body, 'https://evil.example'))).status, 403)
  assert.equal((await checkout(request({ ...body, termsAccepted: false }))).status, 400)
  assert.equal(create.mock.callCount(), 0)
})

test('checkout cannot create a payment with missing Dutch VAT registration', async context => {
  context.mock.method(getStripe().tax.registrations, 'list', async () => ({ data: [] }) as never)
  const create = context.mock.method(getStripe().checkout.sessions, 'create', () => { throw new Error('Unexpected payment creation') })
  const response = await checkout(request({ pakket: 'pro', requestId: randomUUID(), termsAccepted: true }))
  assert.equal(response.status, 503)
  assert.equal((await response.json()).url, undefined)
  assert.equal(create.mock.callCount(), 0)
})

test('a checkout whose pending order cannot be stored is expired and not returned', async context => {
  context.mock.method(getStripe().checkout.sessions, 'create', async () => ({ id: 'cs_test_mock', url: 'https://checkout.stripe.com/c/pay/cs_test_mock' }) as never)
  context.mock.method(getStripe().checkout.sessions, 'retrieve', async () => ({ status: 'open', metadata: { commercial_version: commercialConfig.version }, url: 'https://checkout.stripe.com/c/pay/cs_test_mock' }) as never)
  const expire = context.mock.method(getStripe().checkout.sessions, 'expire', async () => ({}) as never)
  context.mock.method(getSupabase(), 'from', (() => ({ upsert: async () => ({ error: { code: 'db_error', message: 'private customer detail' } }) })) as never)
  const log = context.mock.method(console, 'error', () => {})
  const response = await checkout(request({ pakket: 'pro', requestId: randomUUID(), termsAccepted: true }))
  assert.equal(response.status, 503)
  assert.equal((await response.json()).url, undefined)
  assert.equal(expire.mock.callCount(), 1)
  assert.doesNotMatch(JSON.stringify(log.mock.calls), /private customer/)
})

function signedEvent(type = 'checkout.session.completed', signature = true, object?: Record<string, unknown>) {
  const body = JSON.stringify({ id: 'evt_localtest', type, data: { object: object ?? { id: 'cs_test_local', payment_status: 'unpaid', metadata: { checkout_type: 'combined' } } } })
  return new NextRequest('https://www.landingsite.nl/api/stripe/webhook', {
    method: 'POST', body, headers: signature ? { 'stripe-signature': getStripe().webhooks.generateTestHeaderString({ payload: body, secret: 'whsec_localmock' }) } : {},
  })
}

test('webhook requires a valid signature before any database access', async context => {
  const from = context.mock.method(getSupabase(), 'from', () => { throw new Error('Unexpected database call') })
  assert.equal((await webhook(signedEvent('checkout.session.completed', false))).status, 400)
  const invalid = signedEvent()
  invalid.headers.set('stripe-signature', 't=1,v1=invalid')
  assert.equal((await webhook(invalid)).status, 400)
  assert.equal(from.mock.callCount(), 0)
})

test('unpaid completion cannot unlock intake and duplicate events are not reprocessed', async context => {
  let state: Record<string, unknown> | null = null
  const tables: string[] = []
  context.mock.method(getSupabase(), 'from', ((table: string) => {
    tables.push(table)
    const query = {
      select() { return this }, eq() { return this },
      maybeSingle: async () => ({ data: state, error: null }),
      insert: async (value: Record<string, unknown>) => { state = value; return { error: null } },
      update(value: Record<string, unknown>) { state = { ...state, ...value }; return this },
      then(resolve: (result: { error: null }) => unknown) { return Promise.resolve(resolve({ error: null })) },
    }
    return query
  }) as never)
  assert.equal((await webhook(signedEvent())).status, 200)
  const second = await webhook(signedEvent())
  assert.deepEqual(await second.json(), { received: true, duplicate: true })
  for (const payment_status of ['no_payment_required', 'paid']) {
    state = null
    const empty = { id: 'cs_test_empty', payment_status, amount_total: 0, metadata: { checkout_type: 'combined' } }
    assert.equal((await webhook(signedEvent('checkout.session.completed', true, empty))).status, 200)
  }
  assert.ok(tables.every(table => table === 'stripe_webhook_events'))
})

test('a concurrent webhook retry that loses its claim cannot fulfill the order', async context => {
  const filters: string[] = []
  let lookups = 0
  context.mock.method(getSupabase(), 'from', ((table: string) => {
    assert.equal(table, 'stripe_webhook_events')
    const query = {
      select() { return this }, update() { return this },
      eq(column: string) { filters.push(column); return this },
      maybeSingle: async () => ({ data: lookups++ === 0 ? { status: 'failed', attempts: 1, updated_at: '2026-01-01T00:00:00Z' } : null, error: null }),
    }
    return query
  }) as never)
  assert.equal((await webhook(signedEvent())).status, 409)
  assert.ok(filters.includes('status'))
  assert.ok(filters.includes('updated_at'))
})

test('Stripe readiness is private', async () => {
  assert.equal((await health(new NextRequest('https://www.landingsite.nl/api/admin/stripe-health'))).status, 401)
})

test('cached checkout retries never redirect to expired or already completed payment sessions', async context => {
  let status = 'expired'
  context.mock.method(getStripe().checkout.sessions, 'create', async () => ({ id: 'cs_test_mock', url: 'https://checkout.stripe.com/c/pay/cs_test_mock', status: 'open' }) as never)
  context.mock.method(getStripe().checkout.sessions, 'retrieve', async () => ({ status }) as never)
  const expired = await checkout(request({ pakket: 'pro', requestId: randomUUID(), termsAccepted: true }))
  assert.equal(expired.status, 409)
  assert.equal((await expired.json()).code, 'checkout_expired')
  status = 'complete'
  const complete = await checkout(request({ pakket: 'pro', requestId: randomUUID(), termsAccepted: true }))
  assert.equal(complete.status, 200)
  assert.deepEqual(await complete.json(), { url: 'https://www.landingsite.nl/intake/cs_test_mock' })
})

for (const purchase of [
  { label: 'historical', build: '199', first: '278', version: '2026-08-13-zomeractie-v2', model: 'build-and-management' },
  { label: 'previous monthly agreement', build: '0', first: '79', version: '2026-10-11-single-website-offer', model: 'subscription-only' },
  { label: 'pre-buyout agreement', build: '0', first: '79', version: '2026-10-30-website-license-60m', model: 'subscription-only' },
  { label: 'subscription-only', build: '0', first: '79', version: commercialConfig.version, model: commercialConfig.model },
]) {
test(`${purchase.label} paid checkout creates one order and sends the intake confirmation only once`, async context => {
  let event: Record<string, unknown> | null = null
  let order: Record<string, unknown> | null = null
  let upserts = 0
  const notifications = new Set<string>()
  const send = context.mock.method(getResend().emails, 'send', async () => ({ data: { id: 'email_mock' }, error: null }))
  context.mock.method(getStripe().subscriptions, 'retrieve', async () => ({ metadata: {} }) as never)
  const subscriptionUpdate = context.mock.method(getStripe().subscriptions, 'update', async () => ({}) as never)
  context.mock.method(getSupabase(), 'from', ((table: string) => {
    assert.ok(['orders', 'stripe_webhook_events', 'subscription_audit_log'].includes(table))
    let action = ''
    const query = {
      select() { return this }, limit() { return this },
      eq(column: string, value: string) { if (column === 'action') action = value; return this },
      maybeSingle: async () => ({ data: table === 'orders' ? order : table === 'stripe_webhook_events' ? event : notifications.has(action) ? { id: 'audit_mock' } : null, error: null }),
      single: async () => ({ data: order, error: null }),
      insert(value: Record<string, unknown>) {
        if (table === 'stripe_webhook_events') event = value
        if (table === 'subscription_audit_log' && typeof value.action === 'string') notifications.add(value.action)
        return this
      },
      upsert(value: Record<string, unknown>, options: { onConflict: string }) {
        assert.equal(options.onConflict, 'stripe_session_id')
        upserts++
        order = { id: 'order_mock', ...value }
        return this
      },
      update(value: Record<string, unknown>) { if (table === 'stripe_webhook_events') event = { ...event, ...value }; return this },
      then(resolve: (result: { error: null }) => unknown) { return Promise.resolve(resolve({ error: null })) },
    }
    return query
  }) as never)
  const session = {
    id: 'cs_test_local', payment_status: 'paid', customer: 'cus_mock', subscription: 'sub_mock',
    customer_details: { email: 'buyer@example.com', name: 'Test buyer' },
    metadata: { checkout_type: 'combined', pakket: 'pro', terms_accepted: 'true', terms_version: purchase.version, billing_model: purchase.model, build_price_including_vat: purchase.build, initial_payment_including_vat: purchase.first },
  }
  assert.equal((await webhook(signedEvent('checkout.session.completed', true, session))).status, 200)
  assert.deepEqual(await (await webhook(signedEvent('checkout.session.completed', true, session))).json(), { received: true, duplicate: true })
  assert.equal(upserts, 1)
  assert.equal(subscriptionUpdate.mock.callCount(), 1)
  const subscriptionMetadata = subscriptionUpdate.mock.calls[0].arguments[1]!.metadata
  assert.ok(subscriptionMetadata && typeof subscriptionMetadata === 'object')
  assert.equal(subscriptionMetadata.terms_version, purchase.version)
  assert.match(send.mock.calls[0].arguments[0]!.html as string, new RegExp(`€${purchase.build}`))
  assert.match(send.mock.calls[0].arguments[0]!.html as string, new RegExp(`€${purchase.first}`))
  assert.equal(send.mock.callCount(), 2)
  assert.match(send.mock.calls[1].arguments[0]!.html as string, /\/intake\/cs_test_local/)
  if (purchase.model === 'subscription-only') {
    assert.match(send.mock.calls[1].arguments[0]!.html as string, /websitebouw is inbegrepen/)
    assert.match(send.mock.calls[1].arguments[0]!.html as string, /€79 per maand inclusief btw/)
    assert.doesNotMatch(send.mock.calls[1].arguments[0]!.html as string, /€0/)
  }
  assert.equal(send.mock.calls[1].arguments[1]?.idempotencyKey, 'combined-customer-cs_test_local')
})
}

test('an old cached checkout is expired instead of returning its previous building fee', async context => {
  context.mock.method(getStripe().checkout.sessions, 'create', async () => ({ id: 'cs_test_old' }) as never)
  context.mock.method(getStripe().checkout.sessions, 'retrieve', async () => ({ status: 'open', metadata: { build_price_including_vat: '499' }, url: 'https://checkout.stripe.com/old' }) as never)
  const expire = context.mock.method(getStripe().checkout.sessions, 'expire', async () => ({}) as never)
  const from = context.mock.method(getSupabase(), 'from', () => { throw new Error('No order should be saved') })
  const response = await checkout(request({ pakket: 'pro', requestId: randomUUID(), termsAccepted: true }))
  assert.equal(response.status, 409)
  assert.deepEqual((await response.json()).code, 'checkout_expired')
  assert.equal(expire.mock.callCount(), 1)
  assert.equal(from.mock.callCount(), 0)
})

test('failed asynchronous checkout only marks a pending order as failed', async context => {
  const filters: Array<[string, unknown]> = []
  let updated: Record<string, unknown> | undefined
  context.mock.method(getSupabase(), 'from', ((table: string) => {
    assert.ok(['orders', 'stripe_webhook_events'].includes(table))
    const query = {
      select() { return this },
      eq(column: string, value: unknown) { if (table === 'orders') filters.push([column, value]); return this },
      maybeSingle: async () => ({ data: null, error: null }),
      insert() { return this },
      update(value: Record<string, unknown>) { if (table === 'orders') updated = value; return this },
      then(resolve: (result: { error: null }) => unknown) { return Promise.resolve(resolve({ error: null })) },
    }
    return query
  }) as never)
  assert.equal((await webhook(signedEvent('checkout.session.async_payment_failed'))).status, 200)
  assert.equal(updated?.status, 'failed')
  assert.ok(filters.some(([column, value]) => column === 'status' && value === 'pending'))
})
