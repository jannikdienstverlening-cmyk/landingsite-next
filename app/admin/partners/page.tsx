import Link from 'next/link'
import { partnerProgramConfig } from '@/config/partner-program'
import { commissionForLevel } from '@/lib/partner'
import { inTerm, periodForMonth, registerMonth, reviewDateForPayment, todayInAmsterdam } from '@/lib/partner-register'
import { getSupabase } from '@/lib/supabase'
import { requirePartnerAdmin, updatePartnerRegister } from './actions'
import styles from './register.module.css'

export const metadata = { title: 'Partneroverzicht', alternates: { canonical: '/admin/partners' } }
const euros = (cents: number) => new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(cents / 100)
const dateLabel = (iso: string) => iso.slice(0, 10).split('-').reverse().join('-')
const messages: Record<string, string> = {
  saved: 'Opgeslagen.', invalid: 'Controleer de ingevulde velden.',
  duplicate: 'Dit domein, deze beheermaand of dit factuurnummer is al geregistreerd.',
  period: 'Controleer de looptijd, betaaldatum en eventuele bevestigingen na de einddatum.',
  failed: 'Opslaan is mislukt. Vernieuw de pagina en controleer de gegevens.',
}
const statusLabels: Record<string, string> = {
  pending_review: 'Ter controle', approved: 'Goedgekeurd', paid: 'Uitbetaald', reversed: 'Teruggedraaid', rejected: 'Afgewezen',
}

async function readAll<T>(read: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: unknown }>) {
  const rows: T[] = []
  for (;;) {
    const { data, error } = await read(rows.length, rows.length + 199)
    if (error || !data) return null
    rows.push(...data)
    if (data.length < 200) return rows
  }
}

function ActionFields({ action, month, id }: { action: string; month: string; id?: string }) {
  return <><input type="hidden" name="action" value={action} /><input type="hidden" name="month" value={month} />
    {id && <input type="hidden" name="id" value={id} />}</>
}

export default async function PartnerRegister({ searchParams }: {
  searchParams: Promise<{ month?: string; result?: string }>
}) {
  await requirePartnerAdmin()
  const params = await searchParams
  const today = todayInAmsterdam()
  const month = registerMonth.safeParse(params.month).data ?? today.slice(0, 7)
  const first = month + '-01'
  const last = periodForMonth('2000-01-31', month)
  const db = getSupabase()
  const [referrals, stripe] = await Promise.all([
    readAll((from, to) => db.from('partner_register')
      .select('id, partner_name, domain, starts_on, ends_on, partner_register_receipts(period_start, invoice_reference, paid_on, amount_cents)')
      .gte('partner_register_receipts.period_start', first).lte('partner_register_receipts.period_start', last)
      .order('partner_name').order('id').range(from, to)),
    readAll((from, to) => db.from('partner_register_stripe')
      .select('id, partner_name, customer, level, amount_cents, status, period_start')
      .gte('period_start', first).lte('period_start', last).order('partner_name').order('id').range(from, to)),
  ])
  const monthLabel = new Intl.DateTimeFormat('nl-NL', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(first))
  const monthlyCents = commissionForLevel(1) * 100
  const totals = new Map<string, { expected: number; confirmed: number }>()
  for (const row of referrals ?? []) {
    if (!inTerm(periodForMonth(row.starts_on, month), row.starts_on, row.ends_on)) continue
    const total = totals.get(row.partner_name) ?? { expected: 0, confirmed: 0 }
    const receipt = row.partner_register_receipts[0]
    total.expected += receipt?.amount_cents ?? monthlyCents
    total.confirmed += receipt?.amount_cents ?? 0
    totals.set(row.partner_name, total)
  }
  const message = params.result && messages[params.result]
  return <main className={styles.page}><div className={styles.wrap}>
    <Link href="/admin" className={styles.back}>← Terug naar beheer</Link>
    <header className={styles.header}><div><h1>Partneroverzicht</h1><p>Vergoedingen per aanbrenger en betaalde beheermaand.</p></div>
      <form className={styles.inline} method="get"><label>Beheermaand<input type="month" name="month" defaultValue={month} required /></label><button>Bekijken</button></form>
    </header>
    {message && <p className={styles.notice} role={params.result === 'saved' ? 'status' : 'alert'}>{message}</p>}
    <section><div className={styles.sectionHead}><h2>Directe aanbreng</h2>
      {referrals && <details><summary>Abonnement toevoegen</summary>
        <form action={updatePartnerRegister} className={styles.fields}><ActionFields action="add" month={month} />
          <label>Aanbrenger<input name="partner" maxLength={120} required /></label>
          <label>Domein<input name="domain" placeholder="voorbeeld.nl" maxLength={253} required /></label>
          <label>Start abonnement<input type="date" name="start" required /></label><button>Toevoegen</button>
        </form></details>}</div>
      <p>Registreer hier abonnementen buiten de partnerlink. Bevestig de maand pas als de volledige beheerfactuur betaald is.</p>
      {!referrals && <p role="alert">Het aanbrengregister kon niet worden geladen.</p>}
      {referrals?.length === 0 && <p>Er zijn nog geen directe aanbrengsten vastgelegd.</p>}
      {totals.size > 0 && <table className={styles.totals}><caption>Directe aanbreng · {monthLabel}</caption>
        <thead><tr><th scope="col">Aanbrenger</th><th scope="col">Bij volledige betaling</th><th scope="col">Ter controle</th></tr></thead>
        <tbody>{Array.from(totals, ([name, total]) => <tr key={name}><th scope="row">{name}</th>
          <td>{euros(total.expected)}</td><td>{euros(total.confirmed)}</td></tr>)}</tbody></table>}
      {referrals?.map((row) => {
        const period = periodForMonth(row.starts_on, month)
        const eligible = inTerm(period, row.starts_on, row.ends_on)
        const receipt = row.partner_register_receipts[0]
        const canConfirm = eligible && period <= today && !receipt
        const state = receipt ? 'Klantfactuur betaald' : !eligible ? 'Buiten looptijd' : period > today ? 'Gepland' : 'Klantbetaling te bevestigen'
        return <article className={styles.card} key={row.id}><div className={styles.cardHead}>
          <div><h3>{row.partner_name}</h3><span>{row.domain}</span></div><strong className={styles.badge}>{state}</strong></div>
          <dl><div><dt>Looptijd</dt><dd>{dateLabel(row.starts_on)} – {row.ends_on ? dateLabel(row.ends_on) : 'doorlopend'}</dd></div>
            <div><dt>Tarief per betaalde maand</dt><dd>{euros(receipt?.amount_cents ?? monthlyCents)}</dd></div>
            <div><dt>Ter controle · {monthLabel}</dt><dd>{euros(receipt?.amount_cents ?? 0)}</dd></div></dl>
          {receipt && <p>Factuur {receipt.invoice_reference} · betaald op {dateLabel(receipt.paid_on)}</p>}
          {receipt && <p>Wachttijd verstreken op {dateLabel(reviewDateForPayment(receipt.paid_on))}.</p>}
          <div className={styles.controls}>
            {canConfirm && <details><summary>Factuurbetaling bevestigen</summary><form action={updatePartnerRegister} className={styles.fields}>
              <ActionFields action="confirm" month={month} id={row.id} /><input name="period" type="hidden" value={period} />
              <label>Factuurnummer<input name="invoice" maxLength={120} required /></label>
              <label>Betaald op<input type="date" name="paid" max={today} required /></label><button>Betaling bevestigen</button>
            </form></details>}
            {receipt && <details><summary>Bevestiging corrigeren</summary><form action={updatePartnerRegister} className={styles.fields}>
              <ActionFields action="undo" month={month} id={row.id} /><input name="period" type="hidden" value={period} />
              <input name="invoice" type="hidden" value={receipt.invoice_reference} /><button>Factuurbevestiging intrekken</button>
            </form></details>}
            <details><summary>Einddatum wijzigen</summary><form action={updatePartnerRegister} className={styles.fields}>
              <ActionFields action="end" month={month} id={row.id} />
              <label>Laatste abonnementsdag<input type="date" name="end" defaultValue={row.ends_on ?? ''} min={row.starts_on} /></label>
              <small>Laat leeg voor een doorlopend abonnement.</small><button>Einddatum opslaan</button>
            </form></details>
          </div>
        </article>
      })}
    </section>
    <section><h2>Via de partnerlink</h2><p>Commissies uit Stripe voor {monthLabel}.</p>
      {!stripe && <p role="alert">De Stripe-commissies konden niet worden geladen.</p>}
      {stripe?.length === 0 && <p>Geen commissieposten voor deze beheermaand.</p>}
      {stripe?.map((row) => <article key={row.id} className={styles.card}><div className={styles.cardHead}>
        <div><h3>{row.partner_name}</h3><span>{row.customer} · niveau {row.level}</span></div>
        <strong>{euros(row.amount_cents)}</strong></div><p>{statusLabels[row.status] ?? row.status} · beheerperiode vanaf {dateLabel(row.period_start)}</p></article>)}
    </section>
    <section><h2>Partner uitbetalen</h2>
      <ol className={styles.steps}>
        <li>Tel per partner de openstaande vergoedingen op waarvoor de wachttijd van {partnerProgramConfig.waitingPeriodDays} dagen is verstreken. Controleer eerdere overschrijvingen, terugbetalingen en geschillen.</li>
        <li>Vanaf {euros(partnerProgramConfig.minimumPayout * 100)} kun je het gecontroleerde bedrag overmaken. Een lager saldo schuift door naar de volgende maand.</li>
        <li>Betaal vanaf de zakelijke rekening op het afgesproken IBAN. Vermeld ‘Aanbrengvergoeding Landingsite.nl’ en de beheermaanden. Bewaar de afrekening met het bankafschrift bij de boeking.</li>
      </ol>
    </section>
  </div></main>
}
