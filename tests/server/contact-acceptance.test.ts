import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import test from 'node:test'
import { NextRequest } from 'next/server'
import { POST } from '../../app/api/contact/route'
import { getResend } from '../../lib/resend'

process.env.RESEND_API_KEY = 're_mock'
process.env.CONTACT_EMAIL = 'team@example.com'

function request(website = '') {
  const origin = 'https://www.landingsite.nl'
  return new NextRequest(origin + '/api/contact', { method: 'POST', headers: { origin, 'content-type': 'application/json', 'x-forwarded-for': randomUUID() }, body: JSON.stringify({ naam: 'Test', email: 'test@example.com', bericht: 'Past mijn website binnen het abonnement?', website, requestId: randomUUID() }) })
}

test('alleen een door de maildienst geaccepteerd contactbericht telt', async t => {
  const send = t.mock.method(getResend().emails, 'send', async () => ({ error: { message: 'private-test' }, data: null }))
  const log = t.mock.method(console, 'error', () => {})
  const rejected = await POST(request())
  assert.equal(rejected.status, 500)
  assert.equal((await rejected.json()).accepted, undefined)
  assert.doesNotMatch(JSON.stringify(log.mock.calls), /private-test|test@example/)
  const spam = await POST(request('honeypot'))
  assert.equal((await spam.json()).accepted, undefined)
  assert.equal(send.mock.callCount(), 1)
  send.mock.mockImplementation(async () => ({ data: { id: 'local-mail' }, error: null, headers: null }))
  assert.deepEqual(await (await POST(request())).json(), { ok: true, accepted: true })
})
