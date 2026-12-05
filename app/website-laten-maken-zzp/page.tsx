import type { Metadata } from 'next'
import Link from 'next/link'
import { BrowserFrame, MobileProjectFrame } from '@/components/studio-site'
import { PackageStrip, PageProvenance, SeoPage, ServiceActions, StartCta } from '@/components/seo-page'
import { commercialConfig, euro } from '@/config/commercial'
import { seoPage } from '@/content/seo-pages'
import { portfolioProjects } from '@/data/portfolio'
import { breadcrumbSchema, seoMetadata, serviceSchema } from '@/lib/seo'

const content = seoPage('/website-laten-maken-zzp')
export const metadata: Metadata = seoMetadata(content)

export default function WebsiteForSoleTraderPage() {
  const example = portfolioProjects.find((project) => project.slug === 'ontwikkelbegeleiding-rh')!
  const schema = { '@graph': [breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Website laten maken voor zzp', path: content.slug }]), serviceSchema('Website laten maken voor zzp', content.description, content.slug)] }
  return (
    <SeoPage breadcrumbs={[{ label: 'Website laten maken voor zzp', href: content.slug }]} schema={schema}>
      <header className="seo-hero">
        <div className="studio-shell seo-hero__grid">
          <div><p className="overline">Voor zelfstandigen en kleine dienstverleners</p><h1>{content.h1}</h1><p className="seo-hero__intro">Jij vertelt welk werk je wilt aannemen en waar je werkt. Ik maak een website met je diensten, voorbeelden en een plek om een afspraak te vragen. Voor {euro(commercialConfig.management.monthlyPrice)} per maand inclusief btw regel ik ook de hosting en het onderhoud.</p>
            <ServiceActions href="#zzp-voorbeeld">Bekijk de website van een zelfstandige</ServiceActions></div>
          <dl className="seo-hero__facts"><div><dt>Starten</dt><dd>Eerste maand veilig betalen</dd></div><div><dt>Aanleveren</dt><dd>Online intake na betaling</dd></div><div><dt>Eerste versie</dt><dd>Binnen 48 uur na betaling en complete intake</dd></div></dl>
        </div>
        <div className="studio-shell"><PageProvenance updatedAt={content.updatedAt} /></div>
      </header>

      <section className="seo-section seo-light">
        <div className="studio-shell seo-section__split">
          <div className="seo-section__intro"><p className="overline">De noodzakelijke basis</p><h2>Een kleine website moet vooral vragen beantwoorden.</h2><p>Een bezoeker wil weten wat je doet, of het bij zijn situatie past, waarom hij je kan vertrouwen en hoe contact opnemen werkt. Extra pagina’s zijn pas nuttig wanneer ze een eigen onderwerp of zoekvraag bedienen.</p></div>
          <div className="seo-editorial-list">
            <article><h3>Begin met je dienst</h3><p>Ben je schilder? Vertel of je binnen of buiten werkt, in welke regio en voor wat voor klussen mensen bij je terechtkunnen.</p></article>
            <article><h3>Laat je werk zien</h3><p>Kies een klus die je vaker wilt doen. Zet bij de foto wat de opdracht was en wat je hebt gemaakt. Zo kan een nieuwe klant zich er iets bij voorstellen.</p></article>
            <article><h3>Praktische informatie</h3><p>Prijsrichting, planning en wat de klant aanlevert worden niet verstopt.</p></article>
            <article><h3>Contact</h3><p>Het formulier sluit aan op de informatie die je nodig hebt om een aanvraag te beoordelen.</p></article>
          </div>
        </div>
      </section>

      <section className="seo-section">
        <div className="studio-shell"><div className="section-heading"><h2>Eén aanbod, inclusief bouw en beheer.</h2><p>Een duidelijke website voor je bedrijf, diensten en contact. Je hoeft niet tussen pakketten te kiezen.</p></div><PackageStrip /></div>
      </section>

      <section className="seo-section seo-light">
        <div className="studio-shell seo-section__split">
          <div><p className="overline">Vergelijkbaar project</p><h2 id="zzp-voorbeeld">{example.name}</h2><p>{example.description}</p><p>Opgeleverd: {example.result}</p><p><Link href={`/werk#${example.slug}`} data-analytics-event="case_view" data-analytics-project={example.slug}>Bekijk alle projectdetails</Link></p></div>
          <div className="work-detail__media"><BrowserFrame project={example} /><MobileProjectFrame project={example} /></div>
        </div>
      </section>

      <section className="seo-section">
        <div className="studio-shell seo-section__split">
          <div><p className="overline">Hosting & Websitebeheer</p><h2>Techniek blijft na oplevering geregeld.</h2><p>Voor {euro(commercialConfig.management.monthlyPrice)} per maand beheren we hosting, SSL, back-ups, updates, monitoring en formuliercontrole. Daarbij zit maximaal {commercialConfig.management.includedChangeMinutes} minuten voor een kleine tekst- of beeldwijziging per maand.</p></div>
          <div className="seo-editorial-list"><article><h3>Niet opgespaard</h3><p>Ongebruikte wijzigingstijd vervalt aan het einde van de betaalmaand.</p></article><article><h3>Grotere uitbreiding</h3><p>Nieuwe pagina’s, functies, koppelingen of een redesign worden vooraf apart geprijsd.</p></article><article><h3>Domein</h3><p>Je domeinnaam blijft van jou en je houdt waar mogelijk toegang tot de registrar.</p></article><article><h3>Opzegging</h3><p>Het beheer is maandelijks opzegbaar tegen het einde van de lopende betaalperiode.</p></article></div>
        </div>
        <div className="studio-shell"><p className="section-link"><Link href="/kosten-website-laten-maken">Bekijk de volledige kostenopbouw</Link></p><StartCta compact /></div>
      </section>
    </SeoPage>
  )
}
