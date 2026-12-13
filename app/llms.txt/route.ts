import { commercialConfig, websiteOffer } from '@/config/commercial'
import { publishedSeoPages } from '@/content/seo-pages'
import { portfolioProjects } from '@/data/portfolio'

export function GET() {
  const { management, firstVersion } = commercialConfig
  const lines = [
    '# Landingsite.nl',
    '',
    '> Jannik bouwt en beheert websites en landingspagina’s voor zzp’ers en kleine bedrijven in Nederland.',
    '',
    '## Aanbod',
    '',
    `- €${management.monthlyPrice} per maand inclusief btw. Geen eenmalige bouwkosten. Bouw, hosting en beheer inbegrepen.`,
    `- Tot ${websiteOffer.pages} pagina’s. Na oplevering maximaal ${management.includedChangeMinutes} minuten kleine wijzigingen per betaalmaand.`,
    `- Eerste werkende versie binnen ${firstVersion.hours} uur na bevestigde betaling en een complete, bruikbare intake. Pas online na akkoord.`,
    '- Maandelijks opzegbaar tegen het einde van de betaalperiode. Overname van de website is optioneel.',
    '',
    '## Bronnen',
    '',
    ...publishedSeoPages.filter(page => !page.slug.startsWith('/blog/')).map(page => `- [${page.h1}](${page.canonical}): ${page.description}`),
  ]
  const work = publishedSeoPages.find(page => page.slug === '/werk')
  if (work) lines.push('', '## Voorbeelden van eerder werk', '', ...portfolioProjects.map(item => `- [${item.name}](${work.canonical}#${item.slug}): ${item.type}`))
  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex', 'Cache-Control': 'public, max-age=3600' },
  })
}
