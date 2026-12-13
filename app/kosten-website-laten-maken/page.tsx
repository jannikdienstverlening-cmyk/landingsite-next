import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { PageProvenance, SeoPage } from '@/components/seo-page'
import { QuoteComparison } from '@/components/quote-comparison'
import { amountExcludingVat, commercialConfig, euro, vatFor, websiteBuyoutRates, websiteOffer } from '@/config/commercial'
import { seoPage } from '@/content/seo-pages'
import { portfolioProjects } from '@/data/portfolio'
import { breadcrumbSchema, seoMetadata, serviceSchema } from '@/lib/seo'
import './costs.css'

const content = seoPage('/kosten-website-laten-maken')
export const metadata: Metadata = seoMetadata(content)
const project = portfolioProjects.find(item => item.slug === 'jhszwembaden')
const { monthlyPrice, includedChangeMinutes } = commercialConfig.management

export default function WebsiteCostsPage() {
  const schema = { '@graph': [
    breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Kosten website laten maken', path: content.slug }]),
    serviceSchema('Websitebouw, hosting en beheer', content.description, content.slug),
  ] }
  return (
    <SeoPage breadcrumbs={[{ label: 'Kosten website laten maken', href: content.slug }]} schema={schema}>
      <header className="studio-shell cost-intro" data-analytics-view="pricing_view" id="maandprijs">
        <div>
          <h1>{content.h1}</h1>
          <p className="cost-price"><strong>{euro(monthlyPrice)}</strong> per maand inclusief btw</p>
          <p>Ik bouw je bedrijfswebsite met maximaal {websiteOffer.pages} pagina’s en regel de hosting en het onderhoud. Geen opstartkosten.</p>
          <div className="cost-links">
            <a className="button button--primary" href="#vergelijk">Vergelijk je offerte <ArrowDown size={18} aria-hidden="true" /></a>
            <Link href={websiteOffer.ctaHref} data-analytics-event="hero_start_click" data-analytics-location="cost_intro">Start mijn website</Link>
          </div>
          <p className="cost-small">Vandaag betaal je de eerste maand. Daarna automatisch {euro(monthlyPrice)} per maand. Maandelijks opzegbaar.</p>
        </div>
        {project && <figure className="cost-example">
          <Image src={project.mobileImage} alt={project.mobileImageAlt} width={390} height={844} unoptimized preload />
          <figcaption>
            <span>Op mobiel</span>
            <strong>{project.name}</strong>
            <p>Een nieuw zwembad of onderhoud? De bezoeker kiest meteen waarvoor hij contact zoekt.</p>
            <Link href={'/werk#' + project.slug} data-analytics-event="case_view" data-analytics-project={project.slug}>Bekijk dit project <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </figcaption>
        </figure>}
      </header>
      <QuoteComparison />
      <section id="afspraken" className="studio-shell cost-scope">
        <div>
          <h2>Wat krijg je voor dat bedrag?</h2>
          <p>De maandprijs bestaat uit {euro(amountExcludingVat(monthlyPrice), 2)} voor je website en {euro(vatFor(monthlyPrice), 2)} btw. Je betaalt niet apart voor de bouw.</p>
          <Link href="/#contact">Vraag of jouw wensen erbij passen</Link>
        </div>
        <div>
          <h3>Hoeveel werk zit erbij?</h3>
          <p>Ik maak tot {websiteOffer.pages} pagina’s met teksten op basis van je intake en een contactformulier. Je kunt {websiteOffer.correctionRounds} keer gebundeld aanpassingen doorgeven. Daarna regel ik hosting, beveiliging, back-ups en formuliercontrole.</p>
          <p>Voor kleine wijzigingen aan tekst en beeld heb je na oplevering {includedChangeMinutes} minuten per maand. Die tijd neem je niet mee naar de volgende maand.</p>
          <h3>Wat betaal je apart?</h3>
          <p>Controleer of je offerte ook domeinregistratie, foto’s en licenties dekt. Die zitten hier niet in. Voor extra pagina’s, functies, een webshop of een grote verhuizing spreken we eerst een aparte prijs af.</p>
        </div>
      </section>
      <section className="studio-shell cost-scope cost-rights">
        <div>
          <h2>Kun je de website meenemen?</h2>
          <p>Je domein en je eigen teksten, foto’s en logo blijven van jou. Het ontwerp en de code gebruik je binnen het abonnement. Je kunt per einde van de betaalperiode stoppen zonder de site over te nemen.</p>
          <p>Wil je toch verder met het ontwerp en de code? Dan leggen we de overname schriftelijk vast. De prijs hangt af van het aantal betaalde maanden.</p>
        </div>
        <div>
          <h3>Overname na opzegging</h3>
          <dl>{websiteBuyoutRates.map(rate => <div key={rate.fromPaidMonths}><dt>{rate.period}</dt><dd>{rate.priceLabel}</dd></div>)}</dl>
          <p>Bedragen inclusief btw. <Link href="/algemene-voorwaarden#website-overname">Lees de afspraken over overname</Link>.</p>
        </div>
      </section>
      <section className="cost-next">
        <div className="studio-shell">
          <div>
            <h2>Je eerste maand</h2>
            <p>Na betaling vertel je in de intake wat je doet en stuur je je logo en foto’s mee. Binnen {commercialConfig.firstVersion.hours} uur na betaling en een complete intake bekijk je de eerste werkende versie. Pas na jouw akkoord gaat de site online.</p>
          </div>
          <Link className="button button--primary" href={websiteOffer.ctaHref} data-analytics-event="package_select" data-analytics-location="cost_close" data-analytics-package={websiteOffer.packageId}>Start mijn website</Link>
        </div>
      </section>
      <div className="studio-shell cost-notes">
        <p>Lees ook wat er op <Link href="/landingspagina-laten-maken">een landingspagina</Link> of <Link href="/website-laten-maken-zzp">een website voor zzp’ers</Link> past.</p>
        <PageProvenance updatedAt={content.updatedAt} />
      </div>
    </SeoPage>
  )
}
