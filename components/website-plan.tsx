'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { portfolioProjects } from '@/data/portfolio'
import { websiteOffer } from '@/config/commercial'
import { BUSINESS } from '@/lib/business'

const businesses = [
  { label: 'Ik doe werk op locatie', slug: 'jhszwembaden', pages: 'Diensten, werkgebied, projecten en contact', title: 'Bekijk mijn werk bij jou in de buurt.', lead: 'Laat met een foto zien welke klus je uitvoert en vermeld waar je werkt.' },
  { label: 'Ik adviseer of begeleid mensen', slug: 'ontwikkelbegeleiding-rh', pages: 'Voor wie, begeleiding, over mij en contact', title: 'Zullen we eerst kennismaken?', lead: 'Begin met een vraag die je klanten vaak stellen. Vertel daarna kort hoe een eerste gesprek verloopt.' },
  { label: 'Ik verkoop producten', slug: 'dippingpools', pages: 'Assortiment, uitvoeringen, veelgestelde vragen en contact', title: 'Welke uitvoering past bij jou?', lead: 'Zet de uitvoeringen met een foto naast elkaar. Een webshop of uitgebreide catalogus valt buiten het standaardabonnement.' },
  { label: 'Ik bied een andere dienst aan', slug: 'hadak', pages: 'Aanbod, werkwijze, voorbeelden en contact', title: 'Waar kan ik je mee helpen?', lead: 'Begin met het probleem van je klant en laat meteen een voorbeeld zien van hoe je dat oplost.' },
]

const goals = [
  { label: 'Een offerte aanvragen', action: 'Vraag een offerte aan', help: 'Vraag in het formulier alleen naar de opdracht en hoe je de klant kunt bereiken.' },
  { label: 'Een afspraak maken', action: 'Plan een kennismaking', help: 'Laat bezoekers een voorkeur voor een dag doorgeven en bevestig de afspraak zelf.' },
  { label: 'Mij een bericht sturen', action: 'Stel je vraag', help: 'Zet een korte contactknop direct bij het aanbod, ook op mobiel.' },
]

const questions = [
  { title: 'Wat doe je?', options: businesses.map(item => item.label) },
  { title: 'Wat wil je dat je klant doet?', options: goals.map(item => item.label) },
  { title: 'Heb je al een website?', options: ['Ja, die wil ik vernieuwen', 'Nee, dit wordt mijn eerste'] },
]

export function WebsitePlan() {
  const [answers, setAnswers] = useState<number[]>([])
  const step = answers.length
  const heading = useRef<HTMLHeadingElement>(null)
  const business = businesses[answers[0]]
  const goal = goals[answers[1]]
  const example = portfolioProjects.find(item => item.slug === business?.slug)

  function change(next: number[]) {
    setAnswers(next)
    heading.current?.focus({ preventScroll: true })
    if (window.matchMedia('(max-width: 760px)').matches) {
      requestAnimationFrame(() => heading.current?.scrollIntoView({ behavior: 'instant', block: 'start' }))
    }
  }

  return (
    <section className="website-plan" id="websiteplan" aria-labelledby="plan-title">
      <div className="studio-shell plan-grid">
        <div>
          <p className="overline">{step === 3 ? 'Jouw websiteplan' : 'In drie vragen'}</p>
          <h2 id="plan-title">{step === 3 ? 'Zo zou ik beginnen.' : 'Wat past bij jouw bedrijf?'}</h2>
          {step === 3 && example ? (
            <Link href={'/werk#' + example.slug} className="plan-example">
              <Image src={example.image} width={480} height={333} sizes="(max-width: 600px) 90vw, 380px" alt={example.imageAlt} />
              <span>Bekijk {example.name} <span aria-hidden="true">→</span></span>
            </Link>
          ) : <p>Je krijgt meteen een voorstel voor je pagina’s en een voorbeeld uit mijn werk. Zonder je e-mailadres in te vullen.</p>}
        </div>
        <div className="plan-sheet">
          <h3 ref={heading} tabIndex={-1} aria-live="polite">
            {step < 3 ? <><small>{step + 1} / 3</small> {questions[step].title}</> : 'Een eerste opzet voor je website'}
          </h3>
          {step < 3 ? (
            <div className="plan-options">
              {questions[step].options.map((option, i) => <button type="button" key={option} onClick={() => change([...answers, i])}>{option}<ArrowRight size={18} aria-hidden="true" /></button>)}
            </div>
          ) : (
            <div className="plan-result">
              <p>{business.lead}</p>
              <p><strong>Pagina’s:</strong> {business.pages}.</p>
              <p><strong>Voorbeeldkop:</strong> {business.title}<br /><strong>Knop:</strong> {goal.action}</p>
              <p>{goal.help}</p>
              <p>{answers[2] === 0 ? 'Stuur bij de intake de link van je huidige site mee en vertel wat je wilt behouden.' : 'Leg voor de intake alvast je bedrijfsgegevens en een paar foto’s van je werk klaar.'}</p>
              <div className="studio-actions">
                <Link href={websiteOffer.ctaHref} className="button button--primary" data-analytics-event="hero_start_click" data-analytics-location="websiteplan">Start mijn website</Link>
                <a className="button button--text" href={BUSINESS.whatsappUrl} target="_blank" rel="noopener noreferrer" data-analytics-event="chat_whatsapp_open" data-analytics-location="websiteplan">App Jannik</a>
              </div>
            </div>
          )}
          {step > 0 && <button className="plan-back" type="button" onClick={() => change(answers.slice(0, -1))}><ArrowLeft size={16} aria-hidden="true" /> Vorige vraag</button>}
          {step === 3 && <button className="plan-back" type="button" onClick={() => change([])}>Opnieuw beginnen</button>}
        </div>
      </div>
      <noscript><style>{'#websiteplan, .plan-jump {display:none}'}</style></noscript>
    </section>
  )
}
