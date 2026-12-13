import assert from 'node:assert/strict'
import test from 'node:test'
import { commercialConfig, cents } from '../config/commercial'
import { compareQuote, parseQuoteCents, subscriptionTotals, type Quote } from '../lib/quote-comparison'

test('offerte accepteert geldbedragen en geen ongeldige of ontbrekende waarden', () => {
  for (const raw of ['€ 1.234,56', '1234.56', '1234,56']) assert.equal(parseQuoteCents(raw), 123456)
  assert.equal(parseQuoteCents('1.000'), 100000)
  assert.equal(parseQuoteCents('0'), 0)
  assert.equal(parseQuoteCents('0,5'), 50)
  for (const raw of ['', ' ', '-1', '+4', '0.005', '1,234', '3.2.1', '1234.567', '2e3', '999999999', '1 23', 'NaN']) {
    assert.equal(parseQuoteCents(raw), null, raw)
  }
})

test('bouw één keer, hosting per jaar en onderhoud per maand op gelijke btw-basis', () => {
  const net: Quote = { build: 10000, hosting: 2000, maintenance: 500, hostingPeriod: 'year', maintenancePeriod: 'month', vat: 'excl' }
  const gross: Quote = { ...net, build: 12100, hosting: 2420, maintenance: 605, vat: 'incl' }
  assert.deepEqual(compareQuote(net), compareQuote(gross))
  assert.deepEqual(compareQuote(net).map(r => r.total), [21780, 31460])
  assert.deepEqual(compareQuote({...net, build: 0, hosting: 0, maintenance: 3}).map(r => r.total), [48, 96])
})

test('toont gelijke kosten of het omslagpunt, ongeacht wie goedkoper is', () => {
  const price = cents(commercialConfig.management.monthlyPrice)
  const quote: Quote = { build: 0, hosting: price, maintenance: 0, hostingPeriod: 'month', maintenancePeriod: 'year', vat: 'incl' }
  assert.deepEqual(subscriptionTotals.map(row => row.subscription), [12 * price, 24 * price])
  assert.deepEqual(compareQuote(quote).map(row => row.difference), [0, 0])
  assert.deepEqual(compareQuote({...quote, build: 18 * price, hosting: 0}).map(row => row.difference), [6 * price, -6 * price])
})
