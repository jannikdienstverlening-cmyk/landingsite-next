import { blogPostCanonical, blogPosts } from './blog-posts'
import { portfolioProjects } from '../data/portfolio'
import { commercialConfig } from '../config/commercial'

export type SeoPageStatus = 'draft' | 'awaiting-review' | 'approved' | 'published' | 'archived'

export type SeoPageEntry = {
  slug: string
  status: SeoPageStatus
  primaryKeyword: string
  secondaryKeywords: string[]
  searchIntent: string
  title: string
  description: string
  canonical: string
  h1: string
  author: string
  reviewer: string
  verifiedAt: string
  updatedAt: string
  indexable: boolean
  includedInSitemap: boolean
  sources: string[]
  relatedPages: string[]
}

const baseUrl = 'https://www.landingsite.nl'
const verifiedAt = '2026-08-09'
const today = new Date().toISOString().slice(0, 10)
const publicBlogPaths = blogPosts
  .filter((post) => (post.status === 'approved' || post.status === 'published') && post.publishedAt <= today)
  .map((post) => `/blog/${post.slug}`)

const coreSeoPages: SeoPageEntry[] = [
  {
    slug: '/',
    status: 'published',
    primaryKeyword: 'website laten maken',
    secondaryKeywords: ['professionele website laten maken', 'website laten bouwen', 'website voor kleine bedrijven'],
    searchIntent: 'Een website laten maken en laten beheren voor één maandbedrag',
    title: `Website voor zzp en kleine bedrijven | €${commercialConfig.management.monthlyPrice} p/m | Landingsite.nl`,
    description: `Wij bouwen en beheren je website voor €${commercialConfig.management.monthlyPrice} per maand inclusief btw. Voor zzp’ers en kleine bedrijven. Zonder eenmalige bouwkosten.`,
    canonical: `${baseUrl}/`,
    h1: 'Jij onderneemt. Ik regel je website.',
    author: 'Jannik', reviewer: 'Jannik', verifiedAt: '2026-10-11', updatedAt: '2026-12-13',
    indexable: true, includedInSitemap: true,
    sources: ['config/commercial.ts', 'data/portfolio.ts', 'config/verified-claims.ts'],
    relatedPages: ['/landingspagina-laten-maken', '/website-laten-maken-zzp', '/kosten-website-laten-maken', '/werk', '/blog', '/over-landingsite', '/start'],
  },
  {
    slug: '/landingspagina-laten-maken',
    status: 'published',
    primaryKeyword: 'landingspagina laten maken',
    secondaryKeywords: ['landing page laten maken', 'landingspage laten maken', 'kosten landingspagina laten maken'],
    searchIntent: 'Een landingspagina vergelijken en bestellen',
    title: `Landingspagina laten maken voor €${commercialConfig.management.monthlyPrice} p/m | Landingsite.nl`,
    description: `Een landingspagina met één doel: een afspraak of offerteaanvraag. Bekijk het voorbeeld van Dippingpools. Bouw, hosting en beheer voor €${commercialConfig.management.monthlyPrice} per maand incl. btw.`,
    canonical: `${baseUrl}/landingspagina-laten-maken`,
    h1: 'Een landingspagina laten maken voor één dienst.',
    author: 'Jannik', reviewer: 'Jannik', verifiedAt: '2026-10-11', updatedAt: '2026-12-05',
    indexable: true, includedInSitemap: true,
    sources: ['config/commercial.ts', 'data/portfolio.ts', 'algemene voorwaarden'],
    relatedPages: ['/', '/kosten-website-laten-maken', '/werk', '/start'],
  },
  {
    slug: '/website-laten-maken-zzp',
    status: 'published',
    primaryKeyword: 'website laten maken zzp',
    secondaryKeywords: ['website voor zzp laten maken', 'zzp website laten maken', 'betaalbare website zzp'],
    searchIntent: 'Als zelfstandige bepalen welke website bij je diensten past',
    title: `Website laten maken als zzp’er | €${commercialConfig.management.monthlyPrice} p/m | Landingsite.nl`,
    description: `Een website voor je zzp-bedrijf met je diensten, werk en contactformulier. Bekijk een echte zzp-site. €${commercialConfig.management.monthlyPrice} per maand incl. btw, zonder eenmalige bouwkosten.`,
    canonical: `${baseUrl}/website-laten-maken-zzp`,
    h1: 'Een website laten maken als zzp’er.',
    author: 'Jannik', reviewer: 'Jannik', verifiedAt: '2026-10-11', updatedAt: '2026-12-05',
    indexable: true, includedInSitemap: true,
    sources: ['config/commercial.ts', 'data/portfolio.ts', 'algemene voorwaarden'],
    relatedPages: ['/', '/kosten-website-laten-maken', '/werk', '/over-landingsite', '/start'],
  },
  {
    slug: '/kosten-website-laten-maken',
    status: 'published',
    primaryKeyword: 'wat kost een website laten maken',
    secondaryKeywords: ['website laten maken kosten', 'prijs website laten maken', 'maandelijkse kosten website', 'betaalbare website laten maken'],
    searchIntent: 'De totale kosten van een website vergelijken, inclusief bouw en beheer',
    title: `Wat kost een website laten maken? €${commercialConfig.management.monthlyPrice} p/m | Landingsite.nl`,
    description: `Een website kost bij Landingsite €${commercialConfig.management.monthlyPrice} per maand inclusief btw. Dat is €${commercialConfig.management.monthlyPrice * 12} voor twaalf maanden. Vergelijk bouw, hosting, wijzigingen en eventuele extra kosten.`,
    canonical: `${baseUrl}/kosten-website-laten-maken`,
    h1: 'Wat kost een website laten maken?',
    author: 'Jannik', reviewer: 'Jannik', verifiedAt: '2026-10-11', updatedAt: '2026-12-05',
    indexable: true, includedInSitemap: true,
    sources: ['config/commercial.ts', 'algemene voorwaarden'],
    relatedPages: ['/', '/landingspagina-laten-maken', '/website-laten-maken-zzp', '/start'],
  },
  {
    slug: '/werk',
    status: 'published',
    primaryKeyword: 'voorbeelden websites laten maken',
    secondaryKeywords: ['website portfolio', 'webdesign voorbeelden'],
    searchIntent: 'Echte opgeleverde websites bekijken',
    title: 'Live voorbeelden van websites | Landingsite.nl',
    description: `Bekijk ${portfolioProjects.map(project => project.name).join(', ')}: gemaakte websites met screenshots en live links.`,
    canonical: `${baseUrl}/werk`,
    h1: 'Zo kan jouw website eruitzien.',
    author: 'Jannik', reviewer: 'Jannik', verifiedAt: '2026-12-01', updatedAt: '2026-12-01',
    indexable: true, includedInSitemap: true,
    sources: ['data/portfolio.ts', 'lokale projectscreenshots', 'docs/portfolio/2026-12-01.md'],
    relatedPages: ['/', '/landingspagina-laten-maken', '/website-laten-maken-zzp', '/over-landingsite', '/start'],
  },
  {
    slug: '/blog',
    status: 'published',
    primaryKeyword: 'webdesign blog voor ondernemers',
    secondaryKeywords: ['website tips voor ondernemers', 'blog over websites', 'landingspagina tips'],
    searchIntent: 'Praktische informatie over website-inhoud, ontwerp en beheer lezen',
    title: 'Websiteblog voor ondernemers | Landingsite.nl',
    description: 'Korte artikelen voor zzp’ers en kleine bedrijven. Over wat je op je website zet, contactformulieren, afbeeldingen en beheer. De vrijdagblog van Landingsite.nl.',
    canonical: `${baseUrl}/blog`,
    h1: 'Handige tips voor je website.',
    author: 'Jannik', reviewer: 'Jannik', verifiedAt: '2026-10-11', updatedAt: '2026-10-11',
    indexable: true, includedInSitemap: true,
    sources: ['content/blog-posts.ts'],
    relatedPages: ['/', '/werk', '/start', ...publicBlogPaths],
  },
  {
    slug: '/over-landingsite',
    status: 'published',
    primaryKeyword: 'over Landingsite.nl',
    secondaryKeywords: ['Jannik Dienstverlening', 'werkwijze Landingsite.nl'],
    searchIntent: 'Verantwoordelijkheid, bedrijfsgegevens en werkwijze controleren',
    title: 'Over Landingsite.nl | Werkwijze en verantwoordelijkheid',
    description: 'Lees wie verantwoordelijk is voor Landingsite.nl, hoe het bouwproces werkt en welke onderdelen voor oplevering worden gecontroleerd.',
    canonical: `${baseUrl}/over-landingsite`,
    h1: 'Rechtstreeks contact met degene die je website bouwt.',
    author: 'Jannik', reviewer: 'Jannik', verifiedAt, updatedAt: verifiedAt,
    indexable: true, includedInSitemap: true,
    sources: ['lib/business.ts', 'config/verified-claims.ts', 'algemene voorwaarden', 'privacybeleid'],
    relatedPages: ['/', '/werk', '/start', '/privacybeleid', '/algemene-voorwaarden'],
  },
  {
    slug: '/algemene-voorwaarden',
    status: 'published',
    primaryKeyword: 'algemene voorwaarden Landingsite.nl',
    secondaryKeywords: ['voorwaarden Websitebeheer'],
    searchIntent: 'Contractvoorwaarden vooraf controleren',
    title: 'Algemene voorwaarden bouw en Websitebeheer | Landingsite.nl',
    description: 'Zakelijke voorwaarden voor websitebouw en Hosting & Websitebeheer van Landingsite.nl.',
    canonical: `${baseUrl}/algemene-voorwaarden`,
    h1: 'Algemene voorwaarden',
    author: 'Jannik Dienstverlening', reviewer: 'Jannik', verifiedAt: commercialConfig.terms.updatedAt, updatedAt: commercialConfig.terms.updatedAt,
    indexable: true, includedInSitemap: true,
    sources: ['app/algemene-voorwaarden/page.tsx'],
    relatedPages: ['/', '/kosten-website-laten-maken', '/privacybeleid', '/start'],
  },
  {
    slug: '/privacybeleid',
    status: 'published',
    primaryKeyword: 'privacybeleid Landingsite.nl',
    secondaryKeywords: ['privacy website intake'],
    searchIntent: 'Gegevensverwerking vooraf controleren',
    title: 'Privacybeleid voor klanten en bezoekers | Landingsite.nl',
    description: 'Hoe Landingsite.nl persoonsgegevens van klanten, websitebezoekers en leads verwerkt en beschermt.',
    canonical: `${baseUrl}/privacybeleid`,
    h1: 'Privacybeleid',
    author: 'Jannik Dienstverlening', reviewer: 'Jannik', verifiedAt: '2026-10-11', updatedAt: '2026-10-11',
    indexable: true, includedInSitemap: true,
    sources: ['app/privacybeleid/page.tsx', 'config/vendors.ts'],
    relatedPages: ['/', '/algemene-voorwaarden', '/start'],
  },
]

const blogSeoPages: SeoPageEntry[] = blogPosts.map((post) => {
  const publicOnDate = (post.status === 'approved' || post.status === 'published') && post.publishedAt <= today
  return {
    slug: `/blog/${post.slug}`,
    status: post.status,
    primaryKeyword: post.primaryKeyword,
    secondaryKeywords: post.secondaryKeywords,
    searchIntent: post.searchIntent,
    title: `${post.title} | Landingsite.nl`,
    description: post.description,
    canonical: blogPostCanonical(post),
    h1: post.title,
    author: post.author,
    reviewer: post.reviewer,
    verifiedAt: post.updatedAt,
    updatedAt: post.updatedAt,
    indexable: publicOnDate,
    includedInSitemap: publicOnDate,
    sources: post.sources,
    relatedPages: ['/blog', '/werk', '/', '/start'],
  }
})

export const seoPages: SeoPageEntry[] = [...coreSeoPages, ...blogSeoPages]

export const publishedSeoPages = seoPages.filter((page) =>
  (page.status === 'approved' || page.status === 'published') && page.indexable,
)

export function seoPage(slug: SeoPageEntry['slug']) {
  const page = seoPages.find((entry) => entry.slug === slug)
  if (!page) throw new Error(`SEO-register mist route ${slug}`)
  return page
}
