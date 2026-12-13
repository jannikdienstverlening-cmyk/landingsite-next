'use client'

import Link from 'next/link'
import { useRef, useState, type FormEvent } from 'react'
import { commercialConfig, euro, websiteOffer } from '@/config/commercial'
import { trackMarketingEvent } from '@/lib/analytics'
import { compareQuote, parseQuoteCents, subscriptionTotals } from '@/lib/quote-comparison'

const fields = { build: 'Bouw', hosting: 'Hosting', maintenance: 'Onderhoud' } as const
const money = (value: number) => euro(value / 100, value % 100 ? 2 : 0)

export function QuoteComparison() {
  const [invalid, setInvalid] = useState<string[]>([])
  const [result, setResult] = useState<ReturnType<typeof compareQuote>>()
  const output = useRef<HTMLDivElement>(null)
  const submitted = useRef(false)

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const amount = (name: keyof typeof fields) => parseQuoteCents(String(data.get(name) ?? ''))
    const build = amount('build')
    const hosting = amount('hosting')
    const maintenance = amount('maintenance')
    if (build === null || hosting === null || maintenance === null) {
      const errors = Object.entries({build, hosting, maintenance}).filter(([, value]) => value === null).map(([key]) => key)
      setInvalid(errors)
      form.querySelector<HTMLInputElement>('#quote-' + errors[0])?.focus()
      return
    }
    setInvalid([])
    setResult(compareQuote({
      build, hosting, maintenance,
      hostingPeriod: data.get('hostingPeriod') === 'year' ? 'year' : 'month',
      maintenancePeriod: data.get('maintenancePeriod') === 'year' ? 'year' : 'month',
      vat: data.get('vat') === 'excl' ? 'excl' : 'incl',
    }))
    if (!submitted.current) trackMarketingEvent('package_compare', { location: 'cost_calculator' })
    submitted.current = true
    requestAnimationFrame(() => {
      const panel = output.current
      if (!panel) return
      panel.focus({ preventScroll: true })
      const { top, bottom } = panel.getBoundingClientRect()
      if (top < 76 || bottom > window.innerHeight) {
        panel.scrollIntoView({ block: 'start', behavior: 'instant' })
      }
    })
  }

  return (
    <section className="quote" id="vergelijk" aria-labelledby="quote-title">
      <div className="studio-shell quote-grid">
        <div>
          <h2 id="quote-title">Wat staat er op je offerte?</h2>
          <p>Neem de bedragen over. Zit een onderdeel al in een andere prijs? Vul dan 0 in. Je bedragen blijven op dit apparaat.</p>
          <form method="dialog" onSubmit={calculate} noValidate autoComplete="off" onChange={event => {
            submitted.current = false
            setResult(undefined)
            const field = event.target
            if (field instanceof HTMLInputElement) setInvalid(invalid.filter(key => key !== field.name))
          }}>
            <fieldset>
              <legend>Bedragen op je offerte</legend>
              <label><input type="radio" name="vat" value="incl" defaultChecked /> Incl. btw</label>
              <label><input type="radio" name="vat" value="excl" /> Excl. btw</label>
            </fieldset>
            {Object.entries(fields).map(([key, label]) => (
              <div className="quote-field" key={key}>
                <label htmlFor={'quote-' + key}>{label}</label>
                <div><span aria-hidden="true">€</span>
                  <input id={'quote-' + key} name={key} type="text" inputMode="decimal" required
                    aria-invalid={invalid.includes(key)} aria-describedby={invalid.includes(key) ? key + '-error' : undefined} />
                </div>
                {key === 'build' ? <span>Eenmalig</span> :
                  <select name={key + 'Period'} aria-label={'Periode ' + label.toLowerCase()}>
                    <option value="month">Per maand</option>
                    <option value="year">Per jaar</option>
                  </select>}
                {invalid.includes(key) && <small id={key + '-error'} role="alert">Vul 0 of een positief bedrag in met maximaal twee decimalen.</small>}
              </div>
            ))}
            <button type="submit" className="button button--primary">Bereken het verschil</button>
          </form>
          <p className="quote-note">Bij bedragen zonder btw tellen we {commercialConfig.vatRate * 100}% op, afgerond per bedrag. We rekenen met vaste prijzen, zonder extra werk of overname.</p>
        </div>
        <div className="quote-result" ref={output} tabIndex={-1} role="region" aria-labelledby="totals-title">
          <h2 id="totals-title">{result ? 'Jouw vergelijking' : 'Bij Landingsite'}</h2>
          <p>Je betaalt bij ons per maand. Je zit dus niet vast aan een heel jaar.</p>
          {subscriptionTotals.map(({months, subscription}, index) => {
            const row = result?.[index]
            return <div key={months} className="quote-total">
              <h3>Na {months} maanden</h3>
              <dl>
                <div><dt>Landingsite</dt><dd>{money(subscription) + ' inclusief btw'}</dd></div>
                {row && <div><dt>Jouw offerte</dt><dd>{money(row.total)} inclusief btw</dd></div>}
              </dl>
              {row && <p>{row.difference === 0 ? 'Beide kosten evenveel.' :
                (row.difference > 0 ? 'Landingsite is ' : 'Jouw offerte is ') + money(Math.abs(row.difference)) + ' goedkoper.'}</p>}
            </div>
          })}
          <p className="quote-note">Krijg je bij beide ook dezelfde pagina’s, aanpassingen en rechten? <a href="#afspraken">Bekijk de verschillen</a>.</p>
          <Link className={'button ' + (result ? 'button--primary' : 'button--outline')} href={websiteOffer.ctaHref} data-analytics-event="package_select" data-analytics-location="cost_result" data-analytics-package={websiteOffer.packageId}>Start mijn website</Link>
        </div>
      </div>
    </section>
  )
}
