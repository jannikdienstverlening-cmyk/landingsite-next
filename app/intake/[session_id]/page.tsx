'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { CircleCheck, Mail, MessageCircle } from 'lucide-react'
import { trackConfirmedCheckout, trackMarketingEvent } from '@/lib/analytics'
import { commercialConfig } from '@/config/commercial'
import { BUSINESS } from '@/lib/business'
import type { Pakket } from '@/lib/supabase'

const initialForm = {
  bedrijfsnaam: '', niche: '', beschrijving: '', primaire_actie: '', usp_1: '', usp_2: '', usp_3: '', contacttelefoon: '', contactemail: '',
  doelgroep: '', concurrenten: '', gewenste_paginas: '', bestaand_domein: '', teksten_status: '', technische_koppelingen: '', werkgebied: '', social_facebook: '', social_instagram: '', social_linkedin: '',
  testimonial_1_naam: '', testimonial_1_tekst: '', testimonial_2_naam: '', testimonial_2_tekst: '',
  faq_1_vraag: '', faq_1_antwoord: '', faq_2_vraag: '', faq_2_antwoord: '', faq_3_vraag: '', faq_3_antwoord: '',
  extra_wensen: '', sfeer: '', logo_url: '', hero_image_url: '',
}
type FormState = typeof initialForm
type AssetKey = 'logo_url' | 'hero_image_url'

function Field({ id, label, required, hint, value, onChange, textarea, type = 'text', placeholder }: {
  id: keyof FormState; label: string; required?: boolean; hint?: string; value: string; onChange: (value: string) => void; textarea?: boolean; type?: string; placeholder?: string
}) {
  return <div className="field"><label htmlFor={id}>{label} {required && <span aria-hidden="true">*</span>}</label>{textarea
    ? <textarea id={id} value={value} onChange={event => onChange(event.target.value)} required={required} placeholder={placeholder} />
    : <input id={id} type={type} value={value} onChange={event => onChange(event.target.value)} required={required} placeholder={placeholder} />}{hint && <p className="hint">{hint}</p>}</div>
}

const stepTitles = ['Bedrijf en aanbod', 'Doelgroep en bewijs', 'Pagina-inhoud', 'Beeld en merk', 'Controle en versturen']

export default function IntakePage() {
  const { session_id } = useParams<{ session_id: string }>()
  return <OrderIntake key={session_id} session_id={session_id} />
}

function OrderIntake({ session_id }: { session_id: string }) {
  const router = useRouter()
  const [pakket, setPakket] = useState<Pakket>('starter')
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(true)
  const [subscription, setSubscription] = useState(false)
  const [authorized, setAuthorized] = useState(false)
  const [checkAttempt, setCheckAttempt] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [uploading, setUploading] = useState<AssetKey | null>(null)
  const [error, setError] = useState('')
  const [form, setForm] = useState<FormState>(() => {
    if (typeof window === 'undefined') return initialForm
    try {
      const saved = window.sessionStorage.getItem(`intake:${session_id}`)
      return saved ? { ...initialForm, ...JSON.parse(saved) } : initialForm
    } catch { return initialForm }
  })
  const [previews, setPreviews] = useState<Record<AssetKey, string>>({ logo_url: '', hero_image_url: '' })

  useEffect(() => {
    let cancelled = false
    let attempts = 0
    let timer: number | undefined
    async function loadOrder() {
      try {
        const response = await fetch(`/api/order?session_id=${encodeURIComponent(session_id)}`, { cache: 'no-store' })
        const data = await response.json()
        if (cancelled) return
        if (!response.ok || !data.order) throw new Error(response.status === 404 || response.status === 400
          ? 'Order niet gevonden. Controleer de link in je betaalbevestiging.'
          : 'We kunnen je betaling nu niet controleren. Probeer het later opnieuw; betaal niet opnieuw.')
        if (data.order.status === 'pending' && attempts++ < 18) {
          timer = window.setTimeout(loadOrder, Math.min(2_000 + attempts * 1_000, 12_000))
          return
        }
        if (data.order.status === 'pending') throw new Error('Je betaling wordt nog bevestigd. Bij een bankincasso kan dit langer duren. Je hoeft niet opnieuw te betalen. Via de link in je bevestigingsmail kun je later verder.')
        if (data.order.status === 'generating' || data.order.status === 'completed') {
          const statusResponse = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ session_id }) })
          const statusData = await statusResponse.json()
          if (!statusResponse.ok || !statusData.status_token) throw new Error('Je projectstatus kan nu niet worden geopend. Probeer het later opnieuw.')
          if (!cancelled) router.replace(`/genereren/${data.order.id}?token=${encodeURIComponent(statusData.status_token)}`)
          return
        }
        if (data.order.status !== 'paid') throw new Error('Deze order vraagt aandacht. Gebruik het contactformulier en vermeld je betaalreferentie.')
        setPakket(data.order.pakket as Pakket)
        setAuthorized(true)
        setSubscription(data.order.firstSubscriptionPayment === true)
        trackConfirmedCheckout(data.order.id, data.order.pakket, data.order.firstSubscriptionPayment === true)
        trackMarketingEvent('intake_start', { package: data.order.pakket as string })
        setLoading(false)
      } catch (caught) {
        if (cancelled) return
        setError(caught instanceof Error ? caught.message : 'Order controleren mislukt.')
        setLoading(false)
      }
    }
    loadOrder()
    return () => {
      cancelled = true
      if (timer !== undefined) window.clearTimeout(timer)
    }
  }, [router, session_id, checkAttempt])

  function set(key: keyof FormState, value: string) {
    setForm(current => {
      const next = { ...current, [key]: value }
      try { window.sessionStorage.setItem(`intake:${session_id}`, JSON.stringify(next)) } catch { /* Saving is optional. */ }
      return next
    })
  }

  function nextStep() {
    const currentPanel = document.querySelector<HTMLFormElement>('#intake-form')
    if (!currentPanel?.reportValidity()) return
    trackMarketingEvent('intake_step_complete', { package: pakket, step: String(step + 1) })
    setStep(current => Math.min(4, current + 1))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function upload(key: AssetKey, file: File | undefined) {
    if (!file) return
    setUploading(key)
    setError('')
    const body = new FormData()
    body.set('session_id', session_id)
    body.set('file', file)
    try {
      const response = await fetch('/api/intake/upload', { method: 'POST', body })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Uploaden mislukt.')
      set(key, data.assetRef)
      setPreviews(current => ({ ...current, [key]: data.previewUrl }))
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Uploaden mislukt.')
    } finally {
      setUploading(null)
    }
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const intakeResponse = await fetch('/api/intake', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ session_id, form }) })
      const intakeData = await intakeResponse.json()
      if (!intakeResponse.ok) throw new Error(intakeData.error || 'Intake opslaan mislukt.')
      const response = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ session_id }) })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Generatie starten mislukt.')
      try { window.sessionStorage.removeItem(`intake:${session_id}`) } catch { /* Storage may be unavailable. */ }
      trackMarketingEvent('intake_step_complete', { package: pakket, step: '5' })
      trackMarketingEvent('intake_complete', { package: pakket })
      router.push(`/genereren/${intakeData.order_id}?token=${encodeURIComponent(data.status_token)}`)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Er ging iets mis.')
      setSubmitting(false)
    }
  }

  if (loading) return <main className="loading" role="status"><div><div className="loading-dot" /><p>Betaling veilig controleren…</p></div></main>

  if (!authorized) return <main className="intake-wrap">
    <h1>Je betaalbevestiging</h1>
    <p role="status">{error}</p>
    <div className="step-actions"><button className="next" type="button" onClick={() => {
      setLoading(true)
      setError('')
      setCheckAttempt(current => current + 1)
    }}>Opnieuw controleren</button></div>
    <p><Link href="/#contact">Hulp bij je betaling</Link></p>
  </main>

  const field = (id: keyof FormState, label: string, options: Partial<React.ComponentProps<typeof Field>> = {}) => <Field id={id} label={label} value={form[id]} onChange={value => set(id, value)} {...options} />
  const richPackage = pakket === 'pro' || pakket === 'premium'

  return <>
    <nav className="intake-nav"><div><Link href="/" className="intake-logo">landing<span>site</span>.nl</Link><span className="secure">Beveiligde intake · concept wordt bewaard</span></div></nav>
    <main className="intake-wrap">
      <header className="intake-head">
        <p className="payment-received"><CircleCheck size={18} aria-hidden="true" /> Betaling ontvangen</p>
        <h1>Vertel me over je website.</h1>
        {subscription ? <p>Je eerste maand is betaald. Vul hieronder de intake in. Binnen {commercialConfig.firstVersion.hours} uur na betaling en een complete intake bekijk je de eerste versie. Je website gaat pas online na jouw akkoord.</p>
          : <p>Vul hieronder de intake in, dan weet ik wat ik voor je ga bouwen. Wil je iets met me bespreken? Stuur me gerust een bericht.</p>}
        <nav className="intake-contact" aria-label="Contact met Jannik over je website">
          <a onClick={() => trackMarketingEvent('contact_form_open', { location: 'paid_intake' })} href={BUSINESS.contactPath} target="_blank" rel="noopener noreferrer"><Mail size={18} aria-hidden="true" /> Contactformulier</a>
          <a onClick={() => trackMarketingEvent('chat_whatsapp_open', { location: 'paid_intake' })} href={BUSINESS.whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" /> App Jannik</a>
        </nav>
        <p className="step">Stap {step + 1} van 5 · {stepTitles[step]}</p>
        <div className="progress" aria-label={`Voortgang: stap ${step + 1} van 5`}>{stepTitles.map((title, index) => <span className={index <= step ? 'is-active' : ''} key={title} />)}</div>
      </header>
      {error && <div className="error" role="alert">{error}</div>}
      <form className="panel" id="intake-form" onSubmit={submit}>
        {step === 0 && <><h2 className="section-title">Bedrijf en aanbod</h2>{field('bedrijfsnaam', 'Bedrijfsnaam', { required: true })}{field('niche', 'Branche of specialisme', { required: true })}{field('beschrijving', 'Wat bied je aan?', { required: true, textarea: true, hint: 'Beschrijf je aanbod, voor wie het is en wat het oplevert. We verzinnen geen resultaten of keurmerken.' })}{field('primaire_actie', 'Wat moet een bezoeker vooral doen?', { required: true, placeholder: 'Bijv. een kennismaking plannen' })}</>}
        {step === 1 && <><h2 className="section-title">Doelgroep en bewijs</h2>{field('doelgroep', 'Wie wil je bereiken?', { required: true, textarea: true })}{field('usp_1', 'Belangrijkste onderscheid', { required: true })}<div className="pair">{field('usp_2', 'Sterk punt 2')}{field('usp_3', 'Sterk punt 3')}</div>{field('concurrenten', 'Voorbeelden of concurrenten', { textarea: true, hint: 'Deel URLs en benoem wat je wel of niet aanspreekt.' })}{field('werkgebied', 'Werkgebied', { placeholder: 'Bijv. Veenendaal of heel Nederland' })}</>}
        {step === 2 && <><h2 className="section-title">Pagina-inhoud</h2><div className="pair">{field('bestaand_domein', 'Bestaand domein')}{field('contactemail', 'E-mailadres voor aanvragen', { required: true, type: 'email' })}</div>{field('contacttelefoon', 'Telefoonnummer', { type: 'tel' })}{field('teksten_status', 'Welke teksten zijn al beschikbaar?', { textarea: true })}{richPackage && field('gewenste_paginas', 'Gewenste kernpagina’s', { textarea: true, placeholder: 'Bijv. Home, Diensten, Over ons en Contact' })}{richPackage && <><h3>Echte klantreacties</h3>{[1, 2].map(number => <div className="subpanel" key={number}>{field(`testimonial_${number}_naam` as keyof FormState, `Naam klant ${number}`)}{field(`testimonial_${number}_tekst` as keyof FormState, `Letterlijke reactie ${number}`, { textarea: true, hint: 'Vul alleen een review in waarvoor je toestemming hebt.' })}</div>)}</>}</>}
        {step === 3 && <><h2 className="section-title">Beeld en merk</h2><div className="upload-grid">{(['logo_url', 'hero_image_url'] as AssetKey[]).map(key => <div className="upload" key={key}>{previews[key] && <Image src={previews[key]} alt={key === 'logo_url' ? 'Logo preview' : 'Hoofdbeeld preview'} width={520} height={240} unoptimized />}{form[key] && !previews[key] && <p className="hint">Bestand is veilig opgeslagen.</p>}<strong>{key === 'logo_url' ? 'Logo' : 'Hoofdbeeld'}</strong><small>JPG, PNG of WebP, maximaal 5 MB.</small><input aria-label={`${key === 'logo_url' ? 'Logo' : 'Hoofdbeeld'} uploaden`} type="file" accept="image/jpeg,image/png,image/webp" disabled={Boolean(uploading)} onChange={event => upload(key, event.target.files?.[0])} />{uploading === key && <p className="hint">Uploaden…</p>}</div>)}</div>{pakket === 'premium' && field('sfeer', 'Gewenste visuele richting')}{field('social_instagram', 'Instagram URL', { type: 'url' })}{field('social_linkedin', 'LinkedIn URL', { type: 'url' })}{field('social_facebook', 'Facebook URL', { type: 'url' })}</>}
        {step === 4 && <><h2 className="section-title">Controle en versturen</h2><p className="review"><strong>{form.bedrijfsnaam}</strong><br />{form.niche}<br /><br />Aanbod: {form.beschrijving}<br />Voor wie: {form.doelgroep}
          {form.werkgebied && <><br />Werkgebied: {form.werkgebied}</>}
          <br />Belangrijkste verschil: {form.usp_1}
          {form.gewenste_paginas && <><br />Gewenste pagina’s: {form.gewenste_paginas}</>}
          <br />Primaire actie: {form.primaire_actie}<br />Aanvragen naar: {form.contactemail}</p>{richPackage && <><h3>Veelgestelde vragen voor de website</h3>{[1, 2, 3].map(number => <div className="subpanel" key={number}>{field(`faq_${number}_vraag` as keyof FormState, `Vraag ${number}`)}{field(`faq_${number}_antwoord` as keyof FormState, `Antwoord ${number}`, { textarea: true })}</div>)}</>}{pakket === 'premium' && <>{field('technische_koppelingen', 'Technische koppelingen', { textarea: true })}{field('extra_wensen', 'Extra wensen', { textarea: true })}</>}</>}
        <div className="step-actions">{step > 0 && <button className="back" type="button" onClick={() => setStep(current => current - 1)}>Vorige stap</button>}{step < 4 ? <button className="next" type="button" onClick={nextStep}>Volgende stap</button> : <button className="submit" type="submit" disabled={submitting || Boolean(uploading)}>{submitting ? 'Eerste versie starten…' : 'Intake versturen'}</button>}</div>
      </form>
    </main>
  </>
}
