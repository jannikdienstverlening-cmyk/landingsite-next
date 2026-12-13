'use client'

import type { FormEvent } from 'react'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { commercialConfig, type CommercialPackageId } from '@/config/commercial'
import { trackMarketingEvent, type MarketingEvent } from '@/lib/analytics'

const navigation = [
  ['Werk', '/#werk'],
  ['Kosten', '/kosten-website-laten-maken'],
  ['Aanpak', '/#aanpak'],
  ['Beheer', '/#beheer'],
  ['Vragen', '/#faq'],
]

export function MobileNavigation() {
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusable = () => Array.from(menu.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [])
    focusable()[0]?.focus()

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
        return
      }
      if (event.key !== 'Tab') return
      const items = focusable()
      const first = items[0]
      const last = items.at(-1)
      if (!first || !last) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <>
      <button ref={menuButton} className="studio-menu" type="button" aria-expanded={open} aria-controls="studio-mobile-nav" onClick={() => setOpen(!open)}>
        <span className="sr-only">Menu {open ? 'sluiten' : 'openen'}</span>
        <span /><span />
      </button>
      <nav ref={menu} className={`studio-mobile-nav${open ? ' is-open' : ''}`} id="studio-mobile-nav" aria-label="Mobiele navigatie" aria-hidden={!open}>
        {navigation.map(([label, href]) => <Link href={href} key={href} onClick={() => setOpen(false)}>{label}</Link>)}
        <Link href="/partner" onClick={() => setOpen(false)}>Partner</Link>
        <Link href="/blog" onClick={() => setOpen(false)}>Blog</Link>
        <Link className="button button--primary" href="/start" onClick={() => setOpen(false)} data-analytics-event="hero_start_click">Start mijn website</Link>
      </nav>
    </>
  )
}

export function AnalyticsLayer() {
  useEffect(() => {
    const source = document.referrer && new URL(document.referrer).hostname
    const params = new URLSearchParams(window.location.search)
    if (source && source !== window.location.hostname && !params.has('gclid') && !params.has('msclkid') && !/^(cpc|ppc|paid)/i.test(params.get('utm_medium') ?? '')) {
      if (/^(www\.)?(google\.(nl|com|be|de|co\.uk)|bing\.com|duckduckgo\.com|ecosia\.org)$/.test(source)) {
        trackMarketingEvent('organic_landing')
      } else if (['chatgpt.com', 'chat.openai.com'].includes(source)) {
        trackMarketingEvent('ai_referral', { platform: 'chatgpt' })
      }
    }
    const seen = new Set<string>()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const element = entry.target as HTMLElement
        const event = element.dataset.analyticsView as MarketingEvent | undefined
        if (!event || seen.has(event)) continue
        seen.add(event)
        trackMarketingEvent(event, { section: element.id || 'unknown' })
      }
    }, { threshold: 0.35 })

    document.querySelectorAll<HTMLElement>('[data-analytics-view]').forEach((element) => observer.observe(element))

    function trackClick(click: MouseEvent) {
      const element = (click.target as Element | null)?.closest<HTMLElement>('[data-analytics-event]')
      if (!element) return
      const { analyticsEvent, analyticsLocation, analyticsProject, analyticsPackage, analyticsPlatform, analyticsSlug } = element.dataset
      if (analyticsEvent) trackMarketingEvent(analyticsEvent as MarketingEvent, {
        ...(analyticsLocation && { location: analyticsLocation }),
        ...(analyticsProject && { project: analyticsProject }),
        ...(analyticsPackage && { package: analyticsPackage }),
        ...(analyticsPlatform && { platform: analyticsPlatform }),
        ...(analyticsSlug && { slug: analyticsSlug }),
      })
    }

    document.addEventListener('click', trackClick)
    return () => {
      observer.disconnect()
      document.removeEventListener('click', trackClick)
    }
  }, [])

  return null
}

export function FAQList({ items }: { items: Array<{ question: string; answer: string }> }) {
  return (
    <div className="studio-faq-list">
      {items.map((item, index) => (
        <details key={item.question} open={index === 0} onToggle={(event) => {
          if (event.currentTarget.open) trackMarketingEvent('faq_open', { question_index: String(index + 1) })
        }}>
          <summary><span>{item.question}</span><span aria-hidden="true">+</span></summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  )
}

export function CheckoutButton({ packageId, label }: { packageId: CommercialPackageId; label: string }) {
  const [accepted, setAccepted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [termsChanged, setTermsChanged] = useState(false)
  const requestId = useRef<string | null>(null)
  const inFlight = useRef(false)

  async function checkout() {
    if (inFlight.current) return
    if (termsChanged) return
    if (!accepted) return setError('Accepteer eerst de zakelijke voorwaarden.')
    inFlight.current = true
    requestId.current ??= crypto.randomUUID()
    setLoading(true)
    setError('')
    trackMarketingEvent('checkout_start', { package: packageId })
    try {
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pakket: packageId, requestId: requestId.current, termsAccepted: true, termsVersion: commercialConfig.version }),
        signal: AbortSignal.timeout(25_000),
      })
      const data = await response.json()
      if (data.code === 'terms_changed') {
        setAccepted(false)
        setTermsChanged(true)
        requestId.current = null
      }
      if (data.code === 'checkout_expired') requestId.current = null
      if (!response.ok || !data.url) throw new Error(data.error || 'De checkout kan nu niet worden geopend.')
      window.location.assign(data.url)
    } catch (caught) {
      setError(caught instanceof Error && caught.name === 'TimeoutError'
        ? 'Het openen duurt langer dan verwacht. Probeer opnieuw; we gebruiken dezelfde betaalpoging.'
        : caught instanceof Error ? caught.message : 'De checkout kan nu niet worden geopend.')
      setLoading(false)
      inFlight.current = false
    }
  }

  return (
    <div className="start-checkout">
      <label className="start-consent">
        <input type="checkbox" checked={accepted} disabled={termsChanged} onChange={(event) => setAccepted(event.target.checked)} />
        <span>Ik bestel zakelijk, ga akkoord met de <a href="/algemene-voorwaarden" target="_blank">voorwaarden</a> en heb het <a href="/privacybeleid" target="_blank">privacybeleid</a> gelezen.</span>
      </label>
      <button className="button button--primary button--full" type="button" disabled={!accepted || loading || termsChanged} onClick={checkout}>
        {loading ? 'Veilige checkout openen…' : label}
      </button>
      {error && <p className="form-message form-message--error" role="alert">{error}</p>}
      {termsChanged && <a className="button button--outline button--full" href="/start">Bekijk de bijgewerkte bestelling</a>}
    </div>
  )
}

const emptyContact = {
  naam: '', email: '', bericht: '', website: '',
}

export function ContactForm() {
  const [form, setForm] = useState(emptyContact)
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')
  const requestId = useRef(crypto.randomUUID())
  const started = useRef(false)

  function update(key: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('sending')
    setError('')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, requestId: requestId.current }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Verzenden is niet gelukt.')
      setForm(emptyContact)
      requestId.current = crypto.randomUUID()
      setStatus('success')
      if (data.accepted === true) trackMarketingEvent('question_form_submit', { form: 'short_question' })
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Verzenden is niet gelukt.')
      setStatus('error')
    }
  }

  return (
    <form className="studio-contact-form" onSubmit={submit} onFocus={() => {
      if (started.current) return
      started.current = true
      trackMarketingEvent('contact_form_start', { form: 'short_question' })
    }}>
      <div className="form-row">
        <label><span>Naam</span><input required minLength={2} autoComplete="name" value={form.naam} onChange={(event) => update('naam', event.target.value)} /></label>
        <label><span>E-mailadres</span><input required type="email" autoComplete="email" value={form.email} onChange={(event) => update('email', event.target.value)} /></label>
      </div>
      <label><span>Korte vraag</span><textarea required minLength={10} maxLength={3000} value={form.bericht} onChange={(event) => update('bericht', event.target.value)} /></label>
      <label className="honeypot" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={form.website} onChange={(event) => update('website', event.target.value)} /></label>
      <button className="button button--primary button--full" disabled={status === 'sending'} type="submit">{status === 'sending' ? 'Vraag versturen…' : 'Vraag versturen'}</button>
      <div aria-live="polite">
        {status === 'success' && <p className="form-message form-message--success">Je aanvraag is ontvangen. Je krijgt persoonlijk antwoord.</p>}
        {status === 'error' && <p className="form-message form-message--error" role="alert">{error}</p>}
      </div>
    </form>
  )
}
