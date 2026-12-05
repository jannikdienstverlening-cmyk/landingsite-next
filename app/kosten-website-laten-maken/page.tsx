import type { Metadata } from 'next'
import Link from 'next/link'
import { PageProvenance, SeoPage, ServiceActions, StartCta } from '@/components/seo-page'
import { amountExcludingVat, commercialConfig, euro, packageFirstPayment, websiteOffer, vatFor } from '@/config/commercial'
import { seoPage } from '@/content/seo-pages'
import { breadcrumbSchema, seoMetadata, serviceSchema } from '@/lib/seo'

const content = seoPage('/kosten-website-laten-maken')
export const metadata: Metadata = seoMetadata(content)
const entries = [[websiteOffer.packageId, websiteOffer]] as const

export default function WebsiteCostsPage() {
  const schema = { '@graph': [breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Kosten website laten maken', path: content.slug }]), serviceSchema('Kosten van een website laten maken', content.description, content.slug)] }
  return (
    <SeoPage breadcrumbs={[{ label: 'Kosten website laten maken', href: content.slug }]} schema={schema}>
      <header className="seo-hero">
        <div className="studio-shell seo-hero__grid">
          <div><p className="overline">Eén maandbedrag</p><h1>{content.h1}</h1><p className="seo-hero__intro">Je betaalt {euro(commercialConfig.management.monthlyPrice)} per maand inclusief btw. De bouw, hosting en het beheer zijn inbegrepen. Bij de start betaal je alleen de eerste maand. Er zijn geen eenmalige bouwkosten.</p>
            <ServiceActions href="/#contact">Vraag of jouw wensen erbij passen</ServiceActions></div>
          <dl className="seo-hero__facts"><div><dt>Bouw</dt><dd>Inbegrepen</dd></div><div><dt>Website en beheer</dt><dd>{euro(commercialConfig.management.monthlyPrice)} per maand</dd></div><div><dt>Opzegging</dt><dd>Per einde van de betaalperiode</dd></div></dl>
        </div>
        <div className="studio-shell"><PageProvenance updatedAt={content.updatedAt} /></div>
      </header>

      <section className="seo-section seo-light" data-analytics-view="pricing_view">
        <div className="studio-shell"><div className="section-heading"><p className="overline">Even rekenen</p><h2>Wat kost je website over een jaar?</h2><p>Blijf je twaalf maanden, dan betaal je in totaal <strong>{euro(commercialConfig.management.monthlyPrice * 12)} inclusief btw</strong> voor de website en het beheer. Je betaalt niet vooruit voor een jaar: elke maand betaal je {euro(commercialConfig.management.monthlyPrice)} en je kunt maandelijks opzeggen.</p></div>
          <div className="seo-price-table-wrap"><table className="seo-price-table"><caption className="sr-only">Eerste maandbetaling, inbegrepen btw en maandbedrag voor website en beheer</caption><thead><tr><th scope="col">Aanbod</th><th scope="col">Bouw</th><th scope="col">Eerste betaling incl. btw</th><th scope="col">Waarvan btw</th><th scope="col">Excl. btw</th><th scope="col">Daarna</th></tr></thead><tbody>{entries.map(([id, item]) => { const initial = packageFirstPayment(id); return <tr key={id}><th scope="row">{item.name}</th><td data-label="Bouw">Inbegrepen</td><td data-label="Eerste betaling incl. btw"><strong>{euro(initial)}</strong></td><td data-label="Waarvan btw">{euro(vatFor(initial), 2)}</td><td data-label="Excl. btw">{euro(amountExcludingVat(initial), 2)}</td><td data-label="Daarna">{euro(commercialConfig.management.monthlyPrice)} p/m incl. btw</td></tr> })}</tbody></table></div>
        </div>
      </section>

      <section className="seo-section">
        <div className="studio-shell seo-section__split">
          <div className="seo-section__intro"><p className="overline">Offertes vergelijken</p><h2>Wat zit er in de prijs?</h2><p>Vergelijk niet alleen de bouwprijs. Tel bij een eenmalige offerte ook de hosting, het onderhoud en de kosten van latere wijzigingen op. Bij ons zitten bouw en beheer in één maandbedrag.</p></div>
          <div className="seo-editorial-list"><article><h3>{websiteOffer.name}</h3><p>Maximaal {websiteOffer.pages} kernpagina’s, teksten op basis van de intake, een contactformulier en {websiteOffer.correctionRounds} gebundelde aanpassingsrondes.</p></article>
            <article><h3>Vergelijk ook het tweede jaar</h3><p>Blijf je nog een jaar, dan betaal je opnieuw twaalf maandbedragen. Leg je een eenmalige offerte ernaast? Tel dan bij de bouwprijs ook twee jaar hosting, onderhoud en de wijzigingen die je verwacht op. Kijk wie daarna de code en het ontwerp mag gebruiken.</p></article></div>
        </div>
      </section>

      <section className="seo-section seo-light">
        <div className="studio-shell seo-decision">
          <div><h2>In het maandbedrag</h2><ul>{commercialConfig.management.features.map((feature) => <li key={feature}>{feature}</li>)}</ul><p>Niet-gebruikte wijzigingstijd wordt niet meegenomen naar een volgende maand.</p></div>
          <div><h2>Mogelijke extra kosten</h2><ul><li>Domeinregistratie wanneer je die nog niet zelf hebt</li><li>Betaalde externe software, lettertypen of beeldmateriaal na voorafgaand akkoord</li><li>Nieuwe pagina’s, functies, koppelingen of uitgebreide aanvullende copy</li><li>Webshops, ledenomgevingen, meertaligheid, fotografie en grote migraties</li></ul><p>Voor extra werk krijg je vooraf een aparte prijs. Wil je na opzegging ook de code en het ontwerp meenemen? Lees dan de <Link href="/algemene-voorwaarden#website-overname">afspraken over de optionele overname</Link>.</p></div>
        </div>
      </section>

      <section className="seo-section">
        <div className="studio-shell seo-section__split"><div><p className="overline">Zelf aanleveren</p><h2>Goede input voorkomt extra werk.</h2><p>Je intake bevat je aanbod, doelgroep, feitelijke bedrijfsinformatie, logo en beschikbare beelden. Materiaal moet door jou rechtmatig gebruikt mogen worden.</p></div><div className="seo-editorial-list"><article><h3>Je teksten</h3><p>Ik werk je teksten uit op basis van de intake voor maximaal {websiteOffer.pages} kernpagina’s. Je controleert de inhoud en geeft je aanpassingen gebundeld door.</p></article><article><h3>Je beelden</h3><p>Lever je logo en beschikbare foto’s aan. Fotografie en betaalde externe beelden zijn niet inbegrepen.</p></article></div></div>
        <div className="studio-shell"><p className="section-link">Lees ook <Link href="/landingspagina-laten-maken">wat een landingspagina bevat</Link> en <Link href="/website-laten-maken-zzp">wat een zzp-website nodig heeft</Link>.</p><StartCta compact /></div>
      </section>
    </SeoPage>
  )
}
