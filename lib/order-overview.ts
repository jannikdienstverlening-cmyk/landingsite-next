type OrderState = {
  status: string
  management_status: string
  management_started_at: string | null
  intake_forms: unknown
}

export function needsIntake(order: OrderState, now: number) {
  const submitted = Array.isArray(order.intake_forms) ? order.intake_forms.length > 0 : Boolean(order.intake_forms)
  return order.status === 'paid' && order.management_status === 'active' && !submitted &&
    order.management_started_at !== null && Date.parse(order.management_started_at) <= now - 24 * 60 * 60 * 1000
}

export type SaleSource = {
  stripe_session_id: string
  management_checkout_session_id: string | null
  referral_attribution_id: string | null
}

export function isSubscriptionCheckout(session: string, managementSession: string | null) {
  return Boolean(session) && session === managementSession
}

export function countSales(sales: SaleSource[], referrals: Map<string, string>, allowedPaths: Set<string>) {
  const counts = new Map<string, number>()
  const counted = new Set<string>()
  // Historical orders have separate build and management checkouts.
  for (const sale of sales) {
    if (!isSubscriptionCheckout(sale.stripe_session_id, sale.management_checkout_session_id) || counted.has(sale.stripe_session_id)) continue
    counted.add(sale.stripe_session_id)
    const path = referrals.get(sale.referral_attribution_id ?? '')?.split(/[?#]/, 1)[0]
    const key = path && allowedPaths.has(path) ? path : 'Onbekend'
    counts.set(key, (counts.get(key) ?? 0) + 1)
  }
  return Array.from(counts, ([page, count]) => ({ page, count })).sort((a, b) => b.count - a.count)
}
