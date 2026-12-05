import type { Metadata } from 'next'
import Link from 'next/link'
import { BrowserFrame } from '@/components/studio-site'
import { FAQList } from '@/components/site-interactions'
import { PackageStrip, PageProvenance, SeoPage, ServiceActions, StartCta } from '@/components/seo-page'
import { commercialConfig, euro, packageFirstPayment, websiteOffer } from '@/config/commercial'
import { seoPage } from '@/content/seo-pages'
import { portfolioProjects } from '@/data/portfolio'
import { breadcrumbSchema, seoMetadata, serviceSchema } from '@/lib/seo'

const content = seoPage('/landingspagina-laten-maken')

export const metadata: Metadata = seoMetadata(content)

const faqs = [
  { question: 'Wat is het verschil tussen een landing page en een website?', answer: 'Een landingspagina stuurt bezoekers naar één hoofdactie op één pagina. Een website verdeelt informatie over meerdere pagina’s en is geschikter wanneer je meerdere diensten, doelgroepen of uitgebreide bedrijfsinformatie hebt.' },
  { question: 'Kan de pagina worden gebruikt voor Google Ads?', answer: 'Ja, mits de inhoud en advertentie op elkaar aansluiten. We bouwen de pagina en het formulier; advertentiebeheer en een garantie op resultaten zijn niet inbegrepen.' },
  { question: 'Wat moet ik zelf aanleveren?', answer: 'Minimaal je aanbod, doelgroep, contactgegevens, logo, beschikbare beelden en feitelijk juiste informatie. Ik werk je teksten uit op basis van de intake, binnen de afgesproken omvang.' },
  { question: 'Wanneer ontvang ik de eerste versie?', answer: 'Binnen 48 uur nadat de betaling is bevestigd en de intake compleet en bruikbaar is. Feedback, correcties en de domeinkoppeling kunnen daarna extra tijd vragen.' },
]

export default function LandingPageServicePage() {
  const example = portfolioProjects.find((project) => project.slug === 'dippingpools')!
  const schema = {
    '@graph': [
      breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Landingspagina laten maken', path: content.slug }]),
      serviceSchema('Landingspagina laten maken', content.description, content.slug),
    ],
  }

  return (
    <SeoPage breadcrumbs={[{ label: 'Landingspagina laten maken', href: content.slug }]} schema={schema}>
      <header className="seo-hero seo-hero--landing">
        <div className="studio-shell seo-hero__grid">
          <div><p className="overline">Voor één dienst of campagne</p><h1>{content.h1}</h1><p className="seo-hero__intro">Wil je dat iemand een offerte aanvraagt of een afspraak maakt? Ik bouw één pagina voor dat aanbod, met je werk en een kort formulier. Je betaalt {euro(commercialConfig.management.monthlyPrice)} per maand inclusief btw, hosting en beheer.</p>
            <ServiceActions href="#aanvraagvoorbeeld">Bekijk een offerteformulier in de praktijk</ServiceActions></div>
          <dl className="seo-hero__facts"><div><dt>Bouw</dt><dd>Inbegrepen</dd></div><div><dt>Eerste betaling</dt><dd>{euro(packageFirstPayment(websiteOffer.packageId))} incl. btw</dd></div><div><dt>Daarna</dt><dd>{euro(commercialConfig.management.monthlyPrice)} p/m incl. btw</dd></div></dl>
        </div>
        <div className="studio-shell"><PageProvenance updatedAt={content.updatedAt} /></div>
      </header>

      <section className="seo-section seo-light">
        <div className="studio-shell seo-decision">
          <div><h2>Wanneer één pagina genoeg is</h2><p>Een landingspagina past bij één dienst, campagne, inschrijving of concreet aanbod.</p><ul><li>Je wilt één primaire aanvraagroute.</li><li>Bezoekers komen met een duidelijke verwachting binnen.</li><li>De noodzakelijke uitleg past op één logisch opgebouwde pagina.</li></ul></div>
          <div><h2>Wanneer je meer nodig hebt</h2><p>Kies een compacte website wanneer bezoekers meerdere diensten moeten vergelijken of wanneer afzonderlijke pagina’s nodig zijn voor uitleg en vindbaarheid.</p><ul><li>Je hebt meerdere duidelijke diensten.</li><li>Portfolio, werkwijze en achtergrond vragen meer ruimte.</li><li>Meerdere zoekintenties verdienen een eigen pagina.</li></ul><p><Link href="/website-laten-maken-zzp">Lees wat een zzp-website minimaal nodig heeft</Link>.</p></div>
        </div>
      </section>

      <section className="seo-section">
        <div className="studio-shell seo-section__split">
          <div className="seo-section__intro"><p className="overline">Bouw inbegrepen</p><h2>Dit bouwen we voor je.</h2><p>Een landingspagina valt binnen hetzelfde aanbod als een compacte website tot {websiteOffer.pages} pagina’s. De volgorde volgt uit je aanbod en de vragen die een bezoeker vóór contact moet beantwoorden.</p></div>
          <div className="seo-editorial-list">
            <article><h3>Aanbod en doelgroep</h3><p>Bovenaan staat wat je doet en voor wie. Beloof je in je advertentie een offerte? Dan staat daar ook de knop om die aan te vragen.</p></article>
            <article><h3>Uitleg en bewijs</h3><p>Voordelen, werkwijze, echte reviews of projecten en veelgestelde vragen krijgen een logische plek. Alleen aangeleverd en controleerbaar bewijs wordt gebruikt.</p></article>
            <article><h3>Formulier</h3><p>Eén contact- of leadformulier vraagt alleen informatie die nodig is om de aanvraag op te volgen.</p></article>
            <article><h3>Technische basis</h3><p>Mobiele weergave, title, meta description, headingstructuur en formulierwerking worden gecontroleerd.</p></article>
            <article><h3>Correctie</h3><p>Je krijgt {websiteOffer.correctionRounds} gebundelde aanpassingsrondes binnen de afgesproken paginaopbouw.</p></article>
          </div>
        </div>
      </section>

      <section className="seo-section seo-light">
        <div className="studio-shell seo-section__split">
          <div><p className="overline">Echt project</p><h2 id="aanvraagvoorbeeld">Van modelkeuze naar offerte.</h2><p>Op {example.name} neemt het offerteformulier de modelkeuze van de bezoeker mee. Die hoeft dus niet opnieuw uit te leggen welk zwembad hij bedoelt. Ook op een landingspagina hoort de volgende stap aan te sluiten op wat je net hebt bekeken.</p><p><Link href={`/werk#${example.slug}`} data-analytics-event="case_view" data-analytics-project={example.slug}>Bekijk de uitgewerkte case</Link></p></div>
          <BrowserFrame project={example} />
        </div>
      </section>

      <section className="seo-section">
        <div className="studio-shell"><div className="section-heading"><h2>Wat kost een landingspagina?</h2><p>{euro(commercialConfig.management.monthlyPrice)} per maand inclusief btw, zonder aparte bouwkosten. <Link href="/kosten-website-laten-maken">Bekijk wat je betaalt over een jaar</Link>.</p></div><PackageStrip /></div>
      </section>

      <section className="seo-section">
        <div className="studio-shell"><div className="section-heading"><p className="overline">Veel gevraagd</p><h2>Praktische antwoorden over een landingspagina.</h2></div><FAQList items={faqs} /><StartCta compact /></div>
      </section>
    </SeoPage>
  )
}
