'use client'

import { useEffect, useState } from 'react'

type Report = { pages: { page: string; count: number }[]; overdue: number; waiting: number }

const checks: Record<string, string> = {
  liveCredentials: 'Liveverbinding', accountCanCharge: 'Betalingen ontvangen',
  webhooks: 'Betaalmeldingen', automaticTax: 'Automatische btw',
  dutchTaxRegistration: 'Nederlandse btw-registratie', customerPortal: 'Klantportaal',
}

export function OrderOverview() {
  const [report, setReport] = useState<Report>()
  const [failed, setFailed] = useState(false)
  const [checking, setChecking] = useState(false)
  const [result, setResult] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/admin/overview', { cache: 'no-store', signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw new Error()
        setReport(await response.json())
      })
      .catch(() => { if (!controller.signal.aborted) setFailed(true) })
    return () => controller.abort()
  }, [])

  async function checkStripe() {
    setChecking(true)
    setResult('')
    try {
      const response = await fetch('/api/admin/stripe-health', { cache: 'no-store' })
      if (!response.ok) throw new Error()
      const data: { ready: boolean; checks: Record<string, { ok: boolean }> } = await response.json()
      const errors = Object.keys(data.checks).filter(key => !data.checks[key].ok).map(key => checks[key] ?? 'Prijscatalogus')
      setResult(data.ready ? 'Stripe-instellingen gecontroleerd. Geen afwijkingen gevonden.' : 'Controleer: ' + [...new Set(errors)].join(', '))
    } catch {
      setResult('Stripe-controle niet beschikbaar. Probeer het later opnieuw.')
    } finally { setChecking(false) }
  }

  return <section className="admin-section" aria-label="Bestellingen en aandachtspunten">
    <h2>Nieuwe abonnementen in 28 dagen</h2>
    {!report && <p role="status">{failed ? 'Geen volledig overzicht beschikbaar.' : 'Overzicht ophalen…'}</p>}
    {report && <>
      <p><strong>{report.pages.reduce((sum, item) => sum + item.count, 0)}</strong> gestarte websiteabonnementen. Geen verlengingen of losse beheeractivaties.</p>
      {report.pages.length > 0 && <ul>{report.pages.map(item => <li key={item.page}>{item.page}: <strong>{item.count}</strong></li>)}</ul>}
      <p className="admin-note">Alleen bij een bekende partnerverwijzing is de eerste pagina beschikbaar. Andere bestellingen staan onder Onbekend.</p>
      <h3>Nu opvolgen</h3>
      <p>{report.waiting} betaalde bestellingen zonder intake na 24 uur · {report.overdue} abonnementen met een betaalprobleem.</p>
    </>}
    <button type="button" className="admin-button" disabled={checking} onClick={checkStripe}>{checking ? 'Controleren…' : 'Controleer Stripe-instellingen'}</button>
    <p role="status">{result}</p>
  </section>
}
