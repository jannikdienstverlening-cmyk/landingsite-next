import { NextRequest } from 'next/server'
import { checkRateLimit, clientIp, rateLimitResponse } from '@/lib/rate-limit'
import { isSubscriptionCheckout } from '@/lib/order-overview'
import { getSupabase } from '@/lib/supabase'
import { safePaymentError } from '@/lib/stripe'

export async function GET(req: NextRequest) {
  const limit = checkRateLimit(`order:${clientIp(req)}`, 30, 10 * 60_000)
  if (!limit.allowed) return rateLimitResponse(limit.retryAfter)
  const sessionId = req.nextUrl.searchParams.get('session_id')

  if (!sessionId || sessionId.length > 300 || !/^cs_(live|test)_[A-Za-z0-9]+$/.test(sessionId)) {
    return Response.json({ error: 'Session ID ontbreekt.' }, { status: 400 })
  }

  const { data, error } = await getSupabase()
    .from('orders')
    .select('id, pakket, status, management_checkout_session_id, management_subscription_id, management_started_at')
    .eq('stripe_session_id', sessionId)
    .maybeSingle()

  if (error) {
    console.error('Orderstatus ophalen mislukt', safePaymentError(error))
    return Response.json({ error: 'Ordercontrole is tijdelijk niet beschikbaar.' }, { status: 503 })
  }
  if (!data) {
    return Response.json({ error: 'Order niet gevonden.' }, { status: 404 })
  }

  const { id, pakket, status } = data
  const firstSubscriptionPayment = status === 'paid' && Boolean(data.management_started_at && data.management_subscription_id)
    && isSubscriptionCheckout(sessionId, data.management_checkout_session_id)
  return Response.json({ order: { id, pakket, status, firstSubscriptionPayment } })
}
