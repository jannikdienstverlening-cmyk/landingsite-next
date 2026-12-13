import type { NextRequest } from 'next/server'
import { publishedSeoPages } from '@/content/seo-pages'
import { countSales, needsIntake } from '@/lib/order-overview'
import { adminCookie, verifyAdminSession } from '@/lib/security'
import { getSupabase } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  if (!verifyAdminSession(request.cookies.get(adminCookie.name)?.value)) {
    return Response.json({ error: 'Niet ingelogd.' }, { status: 401 })
  }
  const db = getSupabase()
  const now = Date.now()
  const since = new Date(now - 28 * 86400000).toISOString()
  const [sales, awaiting, overdue] = await Promise.all([
    db.from('orders').select('stripe_session_id,management_checkout_session_id,referral_attribution_id', { count: 'exact' })
      .gte('management_started_at', since).not('management_subscription_id', 'is', null),
    db.from('orders').select('status,management_status,management_started_at,intake_forms(id)', { count: 'exact' })
      .eq('status', 'paid').eq('management_status', 'active').lte('management_started_at', new Date(now - 86400000).toISOString()),
    db.from('orders').select('id', { head: true, count: 'exact' }).in('management_status', ['past_due', 'payment_failed']),
  ])
  const unavailable = () => Response.json({ error: 'Overzicht niet volledig beschikbaar.' }, { status: 503 })
  if (!sales.data || !awaiting.data || overdue.count === null || sales.data.length !== sales.count || awaiting.data.length !== awaiting.count) return unavailable()
  const ids = [...new Set(sales.data.flatMap(order => order.referral_attribution_id ? [order.referral_attribution_id] : []))]
  const paths = new Map<string, string>()
  for (let i = 0; i < ids.length; i += 75) {
    const { data } = await db.from('referral_attributions').select('id,landing_page').in('id', ids.slice(i, i + 75)).eq('status', 'converted')
    if (!data) return unavailable()
    for (const row of data) paths.set(row.id, row.landing_page)
  }
  const pages = countSales(sales.data, paths, new Set(publishedSeoPages.map(page => page.slug)))
  return Response.json({
    pages, overdue: overdue.count, waiting: awaiting.data.filter(order => needsIntake(order, now)).length,
  }, { headers: { 'Cache-Control': 'private, no-store' } })
}
