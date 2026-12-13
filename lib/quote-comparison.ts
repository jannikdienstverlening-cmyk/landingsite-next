import { cents, commercialConfig, effectiveFirstPayment, websiteOffer } from '@/config/commercial'

export type Period = 'month' | 'year'
export type Quote = {
  build: number
  hosting: number
  maintenance: number
  hostingPeriod: Period
  maintenancePeriod: Period
  vat: 'incl' | 'excl'
}

// Accept Dutch thousands notation and either decimal separator. Never round invalid input into a price.
export function parseQuoteCents(raw: string): number | null {
  const value = raw.trim().replace(/^€\s*/, '')
  if (!/^(?:\d{1,8}(?:[.,]\d{1,2})?|[1-9]\d?(?:\.\d{3}){1,2}(?:,\d{1,2})?)$/.test(value)) return null
  const normalized = value.replace(/\.(?=\d{3}(?:[.,]|$))/g, '').replace(',', '.')
  const [whole, fraction = ''] = normalized.split('.')
  return Number(whole) * 100 + Number(fraction.padEnd(2, '0'))
}

export const subscriptionTotals = ([12, 24] as const).map(months => ({
  months,
  subscription: cents(effectiveFirstPayment(websiteOffer.packageId)) +
    (months - 1) * cents(commercialConfig.management.monthlyPrice),
}))

export function compareQuote(quote: Quote) {
  // Round VAT on each quoted charge before multiplying by its billing frequency.
  const gross = (amount: number) => quote.vat === 'incl' ? amount :
    amount + Math.round(amount * Math.round(commercialConfig.vatRate * 10000) / 10000)
  return subscriptionTotals.map(({ months, subscription }) => {
    const total = gross(quote.build)
      + gross(quote.hosting) * (quote.hostingPeriod === 'year' ? months / 12 : months)
      + gross(quote.maintenance) * (quote.maintenancePeriod === 'year' ? months / 12 : months)
    return { months, subscription, total, difference: total - subscription }
  })
}
