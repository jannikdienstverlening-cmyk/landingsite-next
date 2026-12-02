'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { adminCookie, verifyAdminSession } from '@/lib/security'
import { getSupabase } from '@/lib/supabase'
import { commissionForLevel } from '@/lib/partner'
import { domainName, registerDate, registerMonth } from '@/lib/partner-register'

export async function requirePartnerAdmin() {
  if (!verifyAdminSession((await cookies()).get(adminCookie.name)?.value)) redirect('/admin')
}

const textField = z.string().trim().min(1).max(120)
const operations = z.discriminatedUnion('action', [
  z.object({ action: z.literal('add'), partner: textField, domain: domainName, start: registerDate }),
  z.object({ action: z.literal('end'), id: z.uuid(), end: z.union([registerDate, z.literal('')]) }),
  z.object({ action: z.literal('confirm'), id: z.uuid(), period: registerDate, invoice: textField, paid: registerDate }),
  z.object({ action: z.literal('undo'), id: z.uuid(), period: registerDate, invoice: textField }),
])

export async function updatePartnerRegister(form: FormData) {
  await requirePartnerAdmin()
  const month = registerMonth.safeParse(form.get('month'))
  const back = '/admin/partners?' + (month.success ? 'month=' + month.data + '&' : '')
  const parsed = operations.safeParse(Object.fromEntries(form))
  if (!parsed.success) redirect(back + 'result=invalid')
  const data = parsed.data
  const db = getSupabase()
  let result
  switch (data.action) {
    case 'add':
      result = await db.from('partner_register').insert({ partner_name: data.partner, domain: data.domain, starts_on: data.start }).select('id').single()
      break
    case 'end':
      result = await db.from('partner_register').update({ ends_on: data.end || null }).eq('id', data.id).select('id').single()
      break
    case 'confirm':
      result = await db.from('partner_register_receipts').insert({
        referral_id: data.id, period_start: data.period, invoice_reference: data.invoice,
        paid_on: data.paid, amount_cents: Math.round(commissionForLevel(1) * 100),
      }).select('referral_id').single()
      break
    case 'undo':
      result = await db.from('partner_register_receipts').delete().eq('referral_id', data.id)
        .eq('period_start', data.period).eq('invoice_reference', data.invoice).select('referral_id').single()
      break
  }
  const messages: Record<string, string> = { '23505': 'duplicate', '23514': 'period' }
  if (!result.error) revalidatePath('/admin/partners')
  redirect(back + 'result=' + (result.error ? messages[result.error.code] ?? 'failed' : 'saved'))
}
