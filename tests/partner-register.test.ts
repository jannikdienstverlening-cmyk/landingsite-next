import assert from 'node:assert/strict'
import test from 'node:test'
import { domainName, inTerm, periodForMonth, registerMonth, reviewDateForPayment, todayInAmsterdam } from '../lib/partner-register'

test('beheermaanden volgen de startdag met de laatste dag als grens', () => {
  assert.equal(periodForMonth('2026-01-31', '2026-02'), '2026-02-28')
  assert.equal(periodForMonth('2024-01-31', '2024-02'), '2024-02-29')
  assert.equal(periodForMonth('2026-01-31', '2026-03'), '2026-03-31')
  assert.equal(inTerm('2026-11-01', '2026-12-01', null), false)
  assert.equal(inTerm('2026-12-01', '2026-12-01', null), true)
  assert.equal(inTerm('2027-01-01', '2026-12-01', '2027-01-01'), true)
  assert.equal(inTerm('2027-02-01', '2026-12-01', '2027-01-31'), false)
})

test('wachttijd loopt vanaf de klantbetaling over maand- en jaargrenzen', () => {
  assert.equal(reviewDateForPayment('2026-12-01'), '2026-12-31')
  assert.equal(reviewDateForPayment('2026-12-30'), '2027-01-29')
})

test('administratie gebruikt Nederlandse kalenderdagen en canonieke domeinen', () => {
  assert.equal(todayInAmsterdam(new Date('2026-11-30T23:05:00Z')), '2026-12-01')
  assert.equal(domainName.parse(' Voorbeeld.NL '), 'voorbeeld.nl')
  assert.equal(domainName.safeParse('voorbeeld.nl/pad').success, false)
  assert.equal(registerMonth.safeParse('2026-13').success, false)
})
