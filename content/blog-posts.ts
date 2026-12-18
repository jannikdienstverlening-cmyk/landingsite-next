export type BlogPostStatus = 'draft' | 'awaiting-review' | 'approved' | 'published' | 'archived'

export type BlogPostSection = {
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export type BlogPost = {
  slug: string
  status: BlogPostStatus
  title: string
  description: string
  excerpt: string
  category: string
  primaryKeyword: string
  secondaryKeywords: string[]
  searchIntent: string
  publishedAt: string
  updatedAt: string
  author: string
  reviewer: string
  readingTime: string
  sources: string[]
  sections: BlogPostSection[]
  relatedLinks: Array<{ label: string; href: string }>
}

const baseUrl = 'https://www.landingsite.nl'

export const blogPosts: BlogPost[] = [
  {
    slug: 'wanneer-open-je-een-link-in-een-nieuw-tabblad',
    status: 'published',
    title: 'Wanneer open je een link in een nieuw tabblad?',
    description: 'Bepaal per link of hetzelfde tabblad volstaat, wanneer een nieuw tabblad nuttig is en hoe je bezoekers vooraf duidelijk waarschuwt.',
    excerpt: 'Een nieuw tabblad is zelden de beste standaard. Met deze beslisroute kies je bewust per link en voorkom je dat bezoekers onverwacht de draad kwijtraken.',
    category: 'Toegankelijkheid',
    primaryKeyword: 'link openen in nieuw tabblad',
    secondaryKeywords: ['wanneer target blank gebruiken', 'link nieuw venster toegankelijkheid', 'externe link nieuw tabblad'],
    searchIntent: 'Bepalen wanneer een link op een zakelijke website in hetzelfde of een nieuw tabblad moet openen',
    publishedAt: '2026-12-18',
    updatedAt: '2026-12-18',
    author: 'Jannik',
    reviewer: 'Jannik',
    readingTime: '6 minuten',
    sources: [
      'https://www.w3.org/WAI/WCAG22/Techniques/general/G200',
      'https://www.w3.org/WAI/WCAG22/Techniques/general/G201',
      'https://www.w3.org/WAI/WCAG22/Techniques/html/H83',
      'https://www.w3.org/WAI/WCAG22/Understanding/change-on-request',
    ],
    sections: [
      {
        heading: 'Gebruik hetzelfde tabblad als uitgangspunt',
        paragraphs: [
          'Laat een gewone link in het huidige tabblad openen, tenzij er een concrete reden is om daarvan af te wijken. De bezoeker kan dan met de terugknop naar de vorige pagina en houdt zelf de keuze om via het browsermenu, een middelste muisklik of een sneltoets een nieuw tabblad te openen.',
          'W3C adviseert nieuwe vensters en tabbladen te beperken, omdat een onverwachte wisseling desoriënterend kan zijn. Dat geldt ook voor externe links. Alleen het feit dat een bestemming op een ander domein staat, is geen inhoudelijke reden om het gedrag van de browser over te nemen.',
        ],
      },
      {
        heading: 'Kijk eerst of de bezoeker voortgang kan verliezen',
        paragraphs: [
          'Een nieuw tabblad kan nuttig zijn wanneer de bezoeker anders lastig terugkomt bij onopgeslagen werk. W3C noemt als voorbeeld uitgebreide hulp bij een formulier: de uitleg opent apart zodat reeds ingevulde gegevens niet uit beeld raken of verloren gaan.',
          'Stel daarom niet de vraag of jij de bezoeker op je website wilt houden. Vraag of hetzelfde tabblad een taak aantoonbaar kwetsbaar maakt. Bij een gewone bronverwijzing, projectlink, routebeschrijving of sociaal profiel is dat meestal niet zo. Bij contextuele hulp tijdens een lang formulier kan het wel een bewuste keuze zijn.',
        ],
        bullets: [
          'Staat er onopgeslagen invoer of een lopende stap op de huidige pagina?',
          'Kan de bezoeker via de terugknop betrouwbaar terugkeren?',
          'Is de tweede pagina alleen ter ondersteuning van de huidige taak?',
          'Is een korte uitleg op dezelfde pagina eenvoudiger dan een extra tabblad?',
        ],
      },
      {
        heading: 'Waarschuw vóórdat het nieuwe tabblad opent',
        paragraphs: [
          'Opent een link bij normale activering toch een nieuw tabblad, maak dat dan vooraf duidelijk. W3C beschrijft dit als goede praktijk: de waarschuwing helpt bezoekers begrijpen dat de terugknop hen niet naar de vorige pagina brengt en dat zij naar het eerdere tabblad moeten terugkeren.',
          'Zet de waarschuwing in of bij de link. Een formulering als “Bekijk de invulhulp (opent in nieuw tabblad)” is direct begrijpelijk. Gebruik je een herkenbaar pictogram, geef dan ook een tekstuele beschrijving die hulptechnologie kan doorgeven. Een pictogram zonder toegankelijke naam is niet voor iedereen een waarschuwing.',
        ],
      },
      {
        heading: 'Maak onderscheid tussen advies en een harde WCAG-eis',
        paragraphs: [
          'De W3C-technieken G200 en G201 zijn adviserend. Zij geven praktische manieren om nieuwe tabbladen te beperken en vooraf te melden, maar zijn op zichzelf geen verplichte technische invulling van één succescriterium. Schrijf in een interne checklist daarom niet dat iedere externe link volgens WCAG in hetzelfde tabblad moet openen.',
          'WCAG 2.2 beschrijft onder “Change on Request” dat veranderingen van context voorspelbaar en door de gebruiker aangestuurd moeten zijn. De bijbehorende uitleg noemt een nieuw venster of tabblad een verandering van de viewport. Juist daarom is een expliciete keuze en een voorafgaande waarschuwing zorgvuldiger dan overal automatisch hetzelfde patroon toepassen.',
        ],
      },
      {
        heading: 'Controleer de techniek én de zichtbare tekst',
        paragraphs: [
          'Controleer in de HTML welke links een target-attribuut gebruiken. `target="_blank"` vraagt de browser om een nieuwe browsecontext te openen. W3C-techniek H83 combineert dit met linktekst die het nieuwe venster vooraf benoemt. Zonder het target-attribuut kan de bezoeker zelf bepalen of een nieuw tabblad nodig is.',
          'Let daarnaast op links die via JavaScript een venster openen. Test niet alleen de broncode, maar activeer iedere verdachte link met muis en toetsenbord. Controleer vervolgens of de waarschuwing zichtbaar is, door een schermlezer kan worden aangekondigd en nog klopt wanneer de bestemming later verandert.',
        ],
      },
      {
        heading: 'Voorkom automatische pop-ups',
        paragraphs: [
          'Open geen nieuw venster zodra een pagina laadt, een veld focus krijgt of iemand alleen tekst invoert. De bezoeker heeft dan niet bewust om de contextwisseling gevraagd. Laat een apart venster alleen volgen op een herkenbare link of knop en beschrijf vóór activering wat er gebeurt.',
          'Een melding achteraf is te laat: de bezoeker moet de keuze kunnen begrijpen voordat het tabblad opent. Houd de formulering overal hetzelfde, zodat vergelijkbare links voorspelbaar gedrag en dezelfde waarschuwing hebben.',
        ],
      },
      {
        heading: 'Loop de website na met een korte beslisroute',
        paragraphs: [
          'Maak een lijst van links met `target="_blank"` en van scripts die een venster openen. Noteer per link de huidige pagina, bestemming, reden voor het nieuwe tabblad en aanwezige waarschuwing. Verwijder het afwijkende gedrag wanneer er geen concrete taakreden is.',
          'Test daarna de overgebleven links op mobiel en desktop. Op mobiel is minder ruimte om meerdere tabbladen te overzien; controleer daarom ook of de bezoeker de oorspronkelijke pagina gemakkelijk terugvindt. Herhaal deze controle wanneer formulieren, navigatie of externe hulpmiddelen veranderen.',
        ],
        bullets: [
          'Gewone links openen standaard in hetzelfde tabblad',
          'Ieder nieuw tabblad heeft een concrete reden binnen de taak',
          'De waarschuwing staat vóór activering in zichtbare en toegankelijke tekst',
          'Muis- en toetsenbordbediening geven hetzelfde voorspelbare resultaat',
          'De terugroute naar de oorspronkelijke taak is handmatig gecontroleerd',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Schrijf duidelijke link- en knopteksten', href: '/blog/hoe-schrijf-je-duidelijke-link-en-knopteksten' },
      { label: 'Test je website met alleen het toetsenbord', href: '/blog/hoe-test-je-een-website-met-alleen-je-toetsenbord' },
      { label: 'Controleer je website op gebroken links', href: '/blog/hoe-controleer-je-een-website-op-gebroken-links' },
    ],
  },
  {
    slug: 'hoe-controleer-je-een-website-op-gebroken-links',
    status: 'published',
    title: 'Hoe controleer je een website op gebroken links?',
    description: 'Spoor gebroken interne en externe links op, beoordeel foutcodes en redirects en herstel iedere link naar de juiste bestemming.',
    excerpt: 'Een link kan naar een verwijderde pagina, een verkeerd adres of een verouderde omleiding wijzen. Met deze vaste controle vind je zulke problemen en kies je per link een passende oplossing.',
    category: 'Websitebeheer',
    primaryKeyword: 'website controleren op gebroken links',
    secondaryKeywords: ['gebroken links vinden', 'dode links controleren', 'links op website testen'],
    searchIntent: 'Zelf gebroken interne en externe links op een zakelijke website opsporen en herstellen',
    publishedAt: '2026-12-11',
    updatedAt: '2026-12-11',
    author: 'Jannik',
    reviewer: 'Jannik',
    readingTime: '6 minuten',
    sources: [
      'https://www.w3.org/developers/tools/',
      'https://github.com/w3c/link-checker/blob/main/docs/checklink.html',
      'https://developers.google.com/search/docs/crawling-indexing/links-crawlable',
      'https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors',
      'https://www.rfc-editor.org/rfc/rfc9110.html',
    ],
    sections: [
      {
        heading: 'Begin met de pagina’s die bezoekers echt gebruiken',
        paragraphs: [
          'Controleer eerst de homepage, navigatie, footer en de pagina’s waarop iemand een dienst bekijkt, een voorbeeld opent of contact opneemt. Een volledige scan is nuttig, maar deze vaste route laat snel zien of een belangrijke vervolgstap is onderbroken.',
          'Neem gewone tekstlinks, knoppen die naar een andere URL gaan, logo’s, downloadlinks en links in kaarten mee. Open ook het mobiele menu. Daar kan een andere set links staan dan op desktop.',
        ],
        bullets: [
          'Interne links naar pagina’s, bestanden en onderdelen op je eigen domein',
          'Externe links naar bronnen, partners en sociale profielen',
          'Links met een fragment, zoals /diensten#werkwijze',
          'E-mail- en telefoonlinks die een toepassing moeten openen',
        ],
      },
      {
        heading: 'Laat een linkchecker de eerste inventarisatie maken',
        paragraphs: [
          'Gebruik een linkchecker die vanaf een openbare URL de links in de HTML verzamelt. De W3C Link Checker kan links en fragmenten controleren, waarschuwt voor HTTP-omleidingen en kan een deel van een website recursief nalopen. Bewaar het rapport met de controledatum, de pagina waarop de link staat en de gevonden bestemming.',
          'Behandel het rapport als een werklijst, niet als het eindoordeel. Een externe website kan geautomatiseerde verzoeken blokkeren, tijdelijk niet reageren of een login vereisen terwijl de link voor een gewone bezoeker wel werkt. Open verdachte externe links daarom ook zelf in een privévenster.',
        ],
      },
      {
        heading: 'Lees de statuscode voordat je iets aanpast',
        paragraphs: [
          'Een statuscode beschrijft het resultaat van een HTTP-verzoek. Een 2xx-code betekent dat het verzoek succesvol is verwerkt. Een 3xx-code vraagt om een vervolgstap naar een andere URL. Een 4xx-code wijst op een probleem aan de kant van het verzoek of de gevraagde bron; bij 5xx kon de server een geldig verzoek niet afhandelen.',
          'Een 404 betekent volgens de HTTP-standaard dat de server geen huidige weergave van de gevraagde bron heeft gevonden of niet wil bekendmaken dat die bestaat. Een 410 geeft specifieker aan dat de bron waarschijnlijk blijvend verdwenen is. Controleer bij een onverwachte fout eerst op een typefout, verkeerd hoofdlettergebruik, ontbrekend pad of onjuist fragment.',
        ],
      },
      {
        heading: 'Werk interne links direct bij naar de eindbestemming',
        paragraphs: [
          'Komt een interne link via één of meer redirects uiteindelijk op de juiste pagina uit, vervang de link dan door de huidige voorkeurs-URL. De bezoeker hoeft dan geen onnodige omweg te volgen en je houdt de verwijzingen op de site eenduidig.',
          'Is de oude pagina verplaatst, laat dan daarnaast een permanente redirect naar de inhoudelijk passende vervanger staan. HTTP 301 en 308 geven een permanente verhuizing aan. Gebruik geen redirect naar de homepage alleen omdat er geen echte vervanger is. Google adviseert bij verwijderde inhoud zonder vergelijkbare vervanging een 404- of 410-status in plaats van een omleiding naar een niet-relevante pagina.',
        ],
      },
      {
        heading: 'Kies per gebroken link een inhoudelijke oplossing',
        paragraphs: [
          'Vervang een fout adres door de juiste URL wanneer dezelfde bron nog bestaat. Is een externe bron verhuisd, zoek dan op de officiële website naar de nieuwe pagina en controleer of die dezelfde bewering ondersteunt. Verwijder de link wanneer hij niet meer nodig is of wanneer er geen betrouwbare vervanger bestaat; laat de omliggende zin daarna nog steeds logisch lezen.',
          'Maak een verdwenen interne pagina alleen opnieuw als de inhoud nog een eigen doel heeft. Een lege vervangingspagina of een algemene doorverwijzing helpt de bezoeker niet. Is er wel een gelijkwaardige nieuwe pagina, pas dan zowel de link als de permanente redirect aan.',
        ],
      },
      {
        heading: 'Controleer linktekst en technische opmaak mee',
        paragraphs: [
          'Google kan een gewone HTML-link doorgaans crawlen wanneer die als een a-element met een href is opgebouwd. Controleer daarom niet alleen of de bestemming werkt, maar ook of de link werkelijk als link is gemarkeerd en zonder uitsluitend een scripthandeling bereikbaar is.',
          'Lees de zichtbare linktekst los van de alinea. Teksten als “bekijk de werkwijze” of “download de prijslijst” maken duidelijker wat er volgt dan meerdere links met alleen “klik hier”. Verandert de bestemming, werk dan ook verouderde linktekst en omliggende uitleg bij.',
        ],
      },
      {
        heading: 'Herhaal de controle na wijzigingen',
        paragraphs: [
          'Voer na het herstel dezelfde scan opnieuw uit en loop de belangrijkste route handmatig na op mobiel en desktop. Open iedere primaire knop, gebruik het menu en controleer downloads en formulierlinks. Zo zie je ook problemen die een automatische checker niet als gewone URL herkent.',
          'Plan daarna een nieuwe controle na een verhuizing, wijziging van navigatie of grote inhoudsronde. Externe bestemmingen kunnen zonder aanpassing aan jouw website veranderen. Met een bewaard rapport zie je welke fout nieuw is en welke link al eerder bewust is beoordeeld.',
        ],
        bullets: [
          'Geen onverwachte 404-, 410- of 5xx-uitkomst op belangrijke links',
          'Interne links wijzen rechtstreeks naar de actuele voorkeurs-URL',
          'Permanente redirects hebben een inhoudelijk passende eindpagina',
          'Fragmentlinks komen uit bij een bestaand onderdeel van de pagina',
          'Linktekst beschrijft de bestemming of handeling',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Maak een duidelijke en correcte 404-pagina', href: '/blog/hoe-maak-je-een-goede-404-pagina' },
      { label: 'Kies een duidelijke, stabiele URL', href: '/blog/hoe-kies-je-een-goede-url-voor-een-webpagina' },
      { label: 'Schrijf duidelijke link- en knopteksten', href: '/blog/hoe-schrijf-je-duidelijke-link-en-knopteksten' },
    ],
  },
  {
    slug: 'hoe-controleer-je-of-een-webpagina-indexeerbaar-is',
    status: 'published',
    title: 'Hoe controleer je of een webpagina indexeerbaar is?',
    description: 'Controleer stap voor stap of Google een specifieke webpagina kan bereiken, verwerken en als voorkeursversie kan herkennen.',
    excerpt: 'Een pagina die online staat, is niet automatisch geschikt voor opname in Google. Met deze controle vind je blokkades in de statuscode, robots-instellingen, canonical, links en sitemap.',
    category: 'SEO',
    primaryKeyword: 'webpagina indexeerbaar controleren',
    secondaryKeywords: ['pagina indexeren Google', 'URL-inspectie gebruiken', 'noindex controleren'],
    searchIntent: 'Zelf controleren of een specifieke webpagina technisch door Google kan worden geïndexeerd',
    publishedAt: '2026-12-04',
    updatedAt: '2026-12-04',
    author: 'Jannik',
    reviewer: 'Jannik',
    readingTime: '6 minuten',
    sources: [
      'https://developers.google.com/search/docs/essentials/technical',
      'https://support.google.com/webmasters/answer/9012289',
      'https://developers.google.com/search/docs/crawling-indexing/block-indexing',
      'https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls',
      'https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap',
    ],
    sections: [
      {
        heading: 'Begin met één exacte, openbare URL',
        paragraphs: [
          'Controleer steeds de volledige URL die je in Google wilt laten verschijnen. Let op het protocol, het subdomein, het pad en een eventuele afsluitende schuine streep. Verschillende varianten kunnen naar dezelfde inhoud leiden, maar voor de controle moet duidelijk zijn welke versie de voorkeur heeft.',
          'Open de URL in een privévenster waarin je niet bent ingelogd. Een pagina achter een login of andere toegangsbeperking is niet openbaar bereikbaar voor Googlebot. Controleer meteen of de bedoelde inhoud zichtbaar is en of de URL niet ongemerkt naar een andere pagina doorstuurt.',
        ],
      },
      {
        heading: 'Controleer statuscode en zichtbare inhoud',
        paragraphs: [
          'Google noemt drie technische basisvoorwaarden: Googlebot mag niet zijn geblokkeerd, de pagina moet een HTTP-status 200 teruggeven en de pagina moet indexeerbare inhoud bevatten. Een foutpagina, serverfout of omleiding is dus niet dezelfde indexeerbare URL als een normaal werkende inhoudspagina.',
          'Gebruik de URL-inspectie in Google Search Console en kies voor een live test. Bekijk bij Paginabeschikbaarheid of de pagina kan worden opgehaald. Open daarna de geteste pagina om de gerenderde HTML en schermafbeelding te bekijken. Zo zie je of Google de hoofdtekst en belangrijke links werkelijk ontvangt, in plaats van alleen een lege of onvolledige basispagina.',
        ],
        bullets: [
          'De bedoelde URL geeft een succesvolle pagina terug. Wees alert op een redirect, 404 of serverfout.',
          'De hoofdtekst staat in de HTML die de inspectietool heeft opgehaald.',
          'De pagina is zonder account, wachtwoord of tijdelijke toegangslink bereikbaar.',
        ],
      },
      {
        heading: 'Haal crawlen en indexeren niet door elkaar',
        paragraphs: [
          'Een regel in robots.txt bepaalt in de eerste plaats welke URL’s een crawler mag bezoeken. Het is geen betrouwbare manier om een webpagina uit de zoekresultaten te houden. Google waarschuwt dat een geblokkeerde URL nog zonder inhoudsbeschrijving in de zoekresultaten kan verschijnen wanneer andere pagina’s ernaar verwijzen.',
          'De noindex-regel is bedoeld om opname in de index tegen te houden. Die regel kan in een metatag of HTTP-header staan. Google moet de pagina wel kunnen crawlen om noindex te zien. Blokkeer daarom niet tegelijk de crawl via robots.txt wanneer je verwacht dat Google een noindex-regel verwerkt.',
          'Wil je juist dat de pagina indexeerbaar is, controleer dan in de live URL-inspectie afzonderlijk of crawlen is toegestaan en of indexeren is toegestaan. Laat een ontwikkelaar of websitebeheerder een onverwachte robots- of noindex-instelling aanpassen.',
        ],
      },
      {
        heading: 'Controleer de canonical van de pagina',
        paragraphs: [
          'Een canonical geeft aan welke URL je als voorkeursversie van gelijke of sterk vergelijkbare inhoud ziet. Voor een zelfstandige pagina is een zelfverwijzende canonical meestal de duidelijkste keuze: de canonical wijst dan naar precies de openbare voorkeurs-URL die je controleert.',
          'Vergelijk in URL-inspectie de door jou opgegeven canonical met de door Google gekozen canonical. Wijst de canonical naar een andere pagina, dan vraag je in feite om die andere URL als voorkeursversie te behandelen. Houd er rekening mee dat de live test niet alle duplicaat- en canonicalsituaties beoordeelt; gebruik daarom ook de gegevens van de geïndexeerde versie zodra die beschikbaar zijn.',
        ],
      },
      {
        heading: 'Maak de pagina vindbaar via links en sitemap',
        paragraphs: [
          'Een technisch toegankelijke pagina moet nog worden ontdekt. Link vanaf een relevante, openbare pagina naar de nieuwe URL met een gewone HTML-link. Een losse URL die alleen in een bericht, advertentie of intern systeem voorkomt, kan voor een crawler veel lastiger te vinden zijn.',
          'Controleer daarnaast of de voorkeurs-URL in de XML-sitemap staat wanneer je website een sitemap gebruikt. Neem daarin alleen de canonical URL op en gebruik dezelfde schrijfwijze als in de interne links. Een sitemap helpt Google URL’s te ontdekken, maar indienen is een aanwijzing en geen garantie dat een pagina wordt gecrawld of geïndexeerd.',
        ],
      },
      {
        heading: 'Lees de live test en de indexstatus apart',
        paragraphs: [
          'De live test onderzoekt de huidige versie van de pagina. De standaardweergave van URL-inspectie beschrijft wat Google van een eerdere crawl of indexeringspoging kent. Na een aanpassing kunnen die twee uitkomsten tijdelijk verschillen. Noteer daarom ook de datum van de laatste crawl.',
          'Een positieve live test betekent dat Google de pagina waarschijnlijk kan crawlen en verwerken. Het is geen belofte dat de URL wordt opgenomen of zichtbaar wordt in de zoekresultaten. De live test controleert bijvoorbeeld niet alle duplicaat-, kwaliteits-, beveiligings- en handmatige situaties.',
          'Los eerst de concrete blokkade op en voer de live test opnieuw uit. Daarna kun je voor één belangrijke URL indexering aanvragen. Controleer later in URL-inspectie of Google de pagina heeft gecrawld, welke canonical is gekozen en of de indexstatus is gewijzigd.',
        ],
      },
      {
        heading: 'Gebruik een vaste eindcontrole',
        paragraphs: [
          'Leg per URL vast wat je hebt gecontroleerd en wanneer. Zo voorkom je dat je alleen op de melding bovenaan Search Console afgaat en een onderliggende canonical, noindex of foutstatus mist.',
        ],
        bullets: [
          'De exacte voorkeurs-URL is openbaar en geeft de bedoelde pagina terug.',
          'Googlebot mag de URL crawlen en de pagina geeft een succesvolle status terug.',
          'De gerenderde HTML bevat de belangrijkste zichtbare inhoud.',
          'Er staat geen onverwachte noindex-regel in de HTML of HTTP-headers.',
          'De opgegeven canonical wijst naar de bedoelde voorkeurs-URL.',
          'Minstens één relevante openbare pagina linkt naar de URL.',
          'De canonical URL staat, indien gebruikt, consequent in de sitemap.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Kies een duidelijke, stabiele URL', href: '/blog/hoe-kies-je-een-goede-url-voor-een-webpagina' },
      { label: 'Schrijf een duidelijke paginatitel en metabeschrijving', href: '/blog/hoe-schrijf-je-een-goede-paginatitel-en-metabeschrijving' },
      { label: 'Maak een technisch correcte 404-pagina', href: '/blog/hoe-maak-je-een-goede-404-pagina' },
    ],
  },
  {
    slug: 'hoe-test-je-de-snelheid-van-je-website',
    status: 'published',
    title: 'Hoe test je de snelheid van je website?',
    description: 'Test stap voor stap de laadsnelheid, responsiviteit en visuele stabiliteit van de belangrijkste pagina’s op je zakelijke website.',
    excerpt: 'Eén snelheidsscore vertelt niet hoe iedere bezoeker je website ervaart. Met deze praktische aanpak meet je belangrijke pagina’s, lees je de uitkomsten en controleer je verbeteringen.',
    category: 'Websitebeheer',
    primaryKeyword: 'website snelheid testen',
    secondaryKeywords: ['laadsnelheid website testen', 'PageSpeed Insights gebruiken', 'Core Web Vitals controleren'],
    searchIntent: 'Zelf de laadsnelheid en responsiviteit van een zakelijke website praktisch controleren',
    publishedAt: '2026-11-27',
    updatedAt: '2026-11-27',
    author: 'Jannik',
    reviewer: 'Jannik',
    readingTime: '6 minuten',
    sources: [
      'https://developers.google.com/speed/docs/insights/v5/about',
      'https://web.dev/articles/vitals',
      'https://developer.chrome.com/docs/lighthouse/performance/performance-scoring',
    ],
    sections: [
      {
        heading: 'Kies pagina’s en handelingen die ertoe doen',
        paragraphs: [
          'Test niet alleen de homepage. Kies een kleine, representatieve set: bijvoorbeeld de homepage, een dienstenpagina, een projectpagina en de pagina met je belangrijkste formulier. Een snel gemiddelde kan anders een trage pagina verbergen die voor aanvragen juist belangrijk is.',
          'Noteer per pagina wat een bezoeker moet kunnen doen. Denk aan de hoofdinhoud lezen, het menu openen, een formulier starten of een volgende pagina kiezen. Daarmee controleer je later niet alleen hoe snel de pagina verschijnt, maar ook of hij vlot reageert en tijdens het laden rustig blijft staan.',
        ],
      },
      {
        heading: 'Meet mobiel en desktop afzonderlijk',
        paragraphs: [
          'Voer iedere gekozen URL in bij PageSpeed Insights en bekijk zowel de mobiele als de desktopweergave. Die metingen gebruiken verschillende gesimuleerde omstandigheden. Een goede desktopuitkomst betekent daarom niet automatisch dat dezelfde pagina op een telefoon en mobiele verbinding ook prettig werkt.',
          'Bewaar de datum, URL, apparaatweergave en belangrijkste uitkomsten. Test steeds de openbare URL die bezoekers werkelijk gebruiken. Een lokale ontwikkelversie, afgeschermde voorbeeldomgeving of pagina zonder dezelfde scripts en afbeeldingen geeft geen vergelijkbare uitslag.',
        ],
        bullets: [
          'Test dezelfde URL op mobiel en desktop.',
          'Gebruik dezelfde set pagina’s bij een volgende meetronde.',
          'Noteer opvallende verschillen per pagina en apparaatweergave.',
        ],
      },
      {
        heading: 'Maak onderscheid tussen praktijkdata en een labtest',
        paragraphs: [
          'PageSpeed Insights kan twee soorten informatie tonen. Praktijkdata uit het Chrome User Experience Report beschrijft geaggregeerde ervaringen van echte Chrome-gebruikers over de voorgaande 28 dagen. Labdata komt uit één gesimuleerde Lighthouse-test en is vooral bruikbaar om technische oorzaken te onderzoeken.',
          'Voor een pagina met weinig verkeer kan onvoldoende praktijkdata beschikbaar zijn. Dat betekent niet dat de pagina snel of traag is; er zijn dan niet genoeg representatieve metingen om deze rapportage te tonen. Gebruik de labtest om problemen op te sporen en controleer waar mogelijk daarnaast praktijkdata voor de pagina of het hele domein.',
        ],
      },
      {
        heading: 'Lees de drie Core Web Vitals apart',
        paragraphs: [
          'De Core Web Vitals bekijken verschillende delen van de ervaring. Largest Contentful Paint meet wanneer het grootste zichtbare inhoudselement is weergegeven. Interaction to Next Paint meet hoe snel de pagina na een gebruikershandeling de volgende visuele reactie toont. Cumulative Layout Shift meet onverwachte verschuivingen van zichtbare inhoud.',
          'Google hanteert voor een goede ervaring als richtwaarden: LCP binnen 2,5 seconden, INP van maximaal 200 milliseconden en CLS van maximaal 0,1. Bij praktijkdata wordt naar het 75e percentiel gekeken. Behandel de drie waarden afzonderlijk: een snelle eerste weergave kan nog steeds samengaan met trage interacties of verspringende knoppen.',
        ],
      },
      {
        heading: 'Onderzoek oorzaken in plaats van alleen de score',
        paragraphs: [
          'Open onder de labmeting de kansen en diagnostische informatie. Kijk welk zichtbaar element als LCP is gemeten, welke scripts lang werk op de hoofddraad veroorzaken en welke onderdelen verschuiven. Koppel iedere aanbeveling aan de pagina die je hebt getest; niet iedere algemene suggestie is even belangrijk voor de handeling van je bezoeker.',
          'Jaag niet blind op één perfecte totaalscore. Lighthouse-scores kunnen tussen metingen verschillen door onder meer netwerkroute, beschikbare hardware en andere belasting. Voer daarom meerdere metingen uit en zoek naar een terugkerend probleem voordat je een grote wijziging laat uitvoeren.',
        ],
        bullets: [
          'Grote afbeelding of groot tekstblok dat laat zichtbaar wordt',
          'Knop, menu of formulier dat vertraagd reageert',
          'Afbeelding, banner of lettertype dat de indeling verschuift',
          'Script of externe dienst die veel verwerking vraagt',
        ],
      },
      {
        heading: 'Controleer de verbetering onder gelijke omstandigheden',
        paragraphs: [
          'Pas eerst één logisch samenhangende verbetering toe en test daarna dezelfde URL opnieuw met dezelfde apparaatweergave. Vergelijk niet een mobiele meting van de homepage met een desktopmeting van een dienstenpagina. Leg ook vast wat er is gewijzigd, zodat een betere of slechtere uitkomst te verklaren blijft.',
          'Loop de pagina daarnaast op een echte telefoon door. Open het menu, scroll, activeer een knop en start een formulier. Een labrapport helpt bij het vinden van oorzaken, maar vervangt geen controle van de volledige taak. Herhaal de vaste set metingen na wijzigingen aan afbeeldingen, lettertypen, scripts, formulieren of externe diensten.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Controleer je website ook op mobiel', href: '/blog/hoe-controleer-je-een-website-op-mobiel' },
      { label: 'Test je website met alleen het toetsenbord', href: '/blog/hoe-test-je-een-website-met-alleen-je-toetsenbord' },
    ],
  },
  {
    slug: 'hoe-controleer-je-kleurcontrast-op-je-website',
    status: 'published',
    title: 'Hoe controleer je kleurcontrast op je website?',
    description: 'Controleer stap voor stap het contrast van tekst, knoppen, invoervelden en andere belangrijke onderdelen van je zakelijke website.',
    excerpt: 'Een lichte tekst, subtiele knoprand of foutmelding in alleen rood kan moeilijk waarneembaar zijn. Met deze praktische ronde controleer je de belangrijkste kleurcombinaties.',
    category: 'Toegankelijkheid',
    primaryKeyword: 'kleurcontrast website controleren',
    secondaryKeywords: ['contrast website testen', 'kleurcontrast tekst meten', 'WCAG contrast controleren'],
    searchIntent: 'Zelf het kleurcontrast van tekst en interfaceonderdelen op een zakelijke website praktisch controleren',
    publishedAt: '2026-11-20',
    updatedAt: '2026-11-20',
    author: 'Jannik',
    reviewer: 'Jannik',
    readingTime: '6 minuten',
    sources: [
      'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html',
      'https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html',
      'https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html',
      'https://www.w3.org/WAI/test-evaluate/preliminary/',
    ],
    sections: [
      {
        heading: 'Maak eerst een lijst van echte kleurcombinaties',
        paragraphs: [
          'Open een paar representatieve pagina’s en noteer waar tekst of een belangrijk onderdeel tegen een achtergrond staat. Neem gewone alinea’s, kleine labels, links, knoppen, formuliervelden, foutmeldingen en navigatie mee. Controleer niet alleen de huisstijlkleuren los van elkaar: dezelfde tekstkleur kan op een witte achtergrond voldoende contrast hebben en op een gekleurde kaart niet.',
          'Bekijk ook toestanden die pas na een handeling verschijnen. Denk aan een link waar je met de muis overheen gaat, een veld met een fout, een geselecteerde optie en de focusmarkering tijdens toetsenbordbediening. Juist daar worden vaak lichtere of subtielere kleuren gebruikt.',
        ],
      },
      {
        heading: 'Meet tekst tegen de werkelijke achtergrond',
        paragraphs: [
          'Gebruik een contrastmeter of de toegankelijkheidsfuncties van je browser om de voorgrond- en achtergrondkleur te selecteren. WCAG 2.2 vraagt voor gewone tekst op niveau AA een contrastverhouding van minstens 4,5:1. Voor grote tekst geldt minstens 3:1. W3C rekent tekst als groot vanaf 18 point, of vanaf 14 point wanneer die vet is.',
          'Ga niet alleen op het verschil tussen twee kleurcodes af. De berekening is gebaseerd op relatieve luminantie, niet op de kleurnaam of verzadiging. Meet daarom iedere combinatie die echt op de pagina voorkomt, inclusief tekst boven een afbeelding, verloop of transparante laag.',
        ],
        bullets: [
          'Lopende tekst, onderschriften en kleine navigatielinks',
          'Tekst op primaire en secundaire knoppen',
          'Placeholdertekst, veldlabels en helptekst',
          'Meldingen, badges en tekst in kaarten of banners',
        ],
      },
      {
        heading: 'Controleer ook knoppen, velden en grafische informatie',
        paragraphs: [
          'Tekstcontrast is maar een deel van de controle. WCAG 2.2 stelt voor visuele informatie die nodig is om interfaceonderdelen en hun toestand te herkennen een verhouding van minstens 3:1 tegenover aangrenzende kleuren. Dat kan bijvoorbeeld gelden voor de rand van een invoerveld, een vinkje, een geselecteerde tab of een zichtbare focusmarkering.',
          'Dezelfde 3:1-eis geldt voor delen van een grafiek die nodig zijn om de inhoud te begrijpen. Een decoratieve lijn hoeft niet hetzelfde te worden behandeld als een lijn die een waarde of categorie onderscheidt. Beoordeel dus eerst welke visuele informatie werkelijk nodig is om het onderdeel of de boodschap te herkennen.',
        ],
      },
      {
        heading: 'Test of kleur niet de enige aanwijzing is',
        paragraphs: [
          'Voldoende contrast betekent nog niet dat kleurgebruik duidelijk is. WCAG verlangt ook dat kleur niet het enige visuele middel is om informatie, een actie of een toestand over te brengen. Een rood veld zonder tekstuele foutmelding kan bijvoorbeeld onduidelijk blijven voor iemand die dat kleurverschil niet waarneemt.',
          'Bekijk de pagina in grijstinten of stel jezelf per gekleurd signaal de vraag wat er overblijft wanneer de kleur wegvalt. Voeg waar nodig tekst, een herkenbaar pictogram, onderstreping, een duidelijke vorm of een andere zichtbare aanwijzing toe. Zorg dat die aanwijzing zelf ook begrijpelijk en waarneembaar is.',
        ],
      },
      {
        heading: 'Herstel de combinatie, niet alleen één losse kleur',
        paragraphs: [
          'Bij onvoldoende contrast kun je de voorgrond donkerder of lichter maken, de achtergrond aanpassen of een onrustige afbeelding achter tekst vervangen. Controleer na iedere wijziging opnieuw de exacte combinatie. Een aanpassing die op de ene achtergrond werkt, kan een andere variant juist verslechteren.',
          'Leg goedgekeurde combinaties vast voor terugkerende onderdelen zoals tekst, links, knoppen, velden en meldingen. Daarmee voorkom je dat dezelfde fout op iedere pagina apart terugkomt. Behoud daarbij een zichtbare hiërarchie: niet alle tekst hoeft dezelfde kleur te krijgen zolang iedere gebruikte combinatie aan de benodigde controle voldoet.',
        ],
      },
      {
        heading: 'Combineer hulpmiddelen met een handmatige ronde',
        paragraphs: [
          'Een automatische controle kan veel voorkomende tekstcombinaties vinden, maar mist bijvoorbeeld toestanden die nog niet zichtbaar zijn of tekst boven een wisselende afbeelding. Een pipetmeting is nauwkeuriger voor één gekozen combinatie, maar kost meer tijd. W3C beschrijft beide methoden en noemt een grijstintenweergave als nuttige, maar niet exacte aanvulling.',
          'Begin met een automatische scan en loop daarna de belangrijkste taken handmatig door. Open het menu, gebruik een formulier, veroorzaak een foutmelding en bedien de pagina met het toetsenbord. Noteer per probleem het onderdeel, de gemeten kleuren, de verhouding en de toestand waarin het voorkomt. Een snelle contrastcontrole is waardevol, maar vormt op zichzelf geen volledige toegankelijkheidsbeoordeling.',
        ],
        bullets: [
          'Meet gewone en grote tekst tegen de echte achtergrond.',
          'Controleer herkenbare randen, toestanden en betekenisvolle graphics.',
          'Bekijk hover-, focus-, geselecteerde en fouttoestanden.',
          'Controleer of informatie zonder kleur nog te begrijpen is.',
          'Herhaal de meting na iedere kleuraanpassing.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Test je website ook met alleen het toetsenbord', href: '/blog/hoe-test-je-een-website-met-alleen-je-toetsenbord' },
      { label: 'Controleer je website op mobiel', href: '/blog/hoe-controleer-je-een-website-op-mobiel' },
    ],
  },
  {
    slug: 'hoe-test-je-een-website-met-alleen-je-toetsenbord',
    status: 'published',
    title: 'Hoe test je een website met alleen je toetsenbord?',
    description: 'Controleer stap voor stap of links, knoppen, formulieren en menu’s op je zakelijke website zonder muis te bedienen zijn.',
    excerpt: 'Met een korte toetsenbordtest ontdek je of bezoekers kunnen navigeren, formulieren invullen en acties uitvoeren zonder muis. Deze checklist helpt je systematisch controleren.',
    category: 'Toegankelijkheid',
    primaryKeyword: 'website testen met toetsenbord',
    secondaryKeywords: ['toetsenbordnavigatie website testen', 'website zonder muis bedienen', 'toegankelijkheid website controleren'],
    searchIntent: 'Zelf de toetsenbordbediening van een zakelijke website praktisch controleren',
    publishedAt: '2026-11-13',
    updatedAt: '2026-11-13',
    author: 'Jannik',
    reviewer: 'Jannik',
    readingTime: '6 minuten',
    sources: [
      'https://www.w3.org/WAI/test-evaluate/easy-checks/',
      'https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html',
      'https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html',
      'https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html',
      'https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html',
    ],
    sections: [
      {
        heading: 'Begin zonder muis of touchpad',
        paragraphs: [
          'Open de pagina die je wilt controleren en leg je muis of touchpad even buiten bereik. Gebruik Tab om vooruit te gaan en Shift+Tab om terug te gaan. Zo merk je snel of je onbewust toch een aanwijzer nodig hebt.',
          'Start op meer dan alleen de homepage. Controleer in ieder geval een dienstenpagina, het menu, een formulier en een pagina met bijzondere onderdelen, zoals een uitklapbaar blok of een dialoogvenster.',
        ],
      },
      {
        heading: 'Volg ieder interactief onderdeel',
        paragraphs: [
          'Druk rustig op Tab en kijk welk onderdeel actief wordt. Links, knoppen en formuliervelden horen bereikbaar te zijn wanneer je ze nodig hebt. Een onderdeel dat je alleen met een muisklik of muisbeweging kunt gebruiken, verdient nader onderzoek.',
          'Controleer ook of je niet langs onzichtbare of niet-interactieve onderdelen tabt. Zulke onnodige tussenstappen maken de route lang en onduidelijk.',
        ],
        bullets: [
          'Kun je het hoofdmenu openen en iedere link bereiken?',
          'Kun je alle velden en de verzendknop van een formulier gebruiken?',
          'Zijn cookieknoppen, filters en uitklapbare onderdelen bereikbaar?',
          'Kom je na het laatste onderdeel logisch verder of terug?',
        ],
      },
      {
        heading: 'Controleer of de focus zichtbaar blijft',
        paragraphs: [
          'Bij iedere stap moet je kunnen zien waar je bent. Dat kan bijvoorbeeld met een rand, onderstreping of duidelijke kleurverandering. Verdwijnt de markering, dan weet een bezoeker die het scherm ziet niet welk onderdeel reageert op de volgende toets.',
          'Let ook op vaste balken en meldingen. Het onderdeel met focus mag niet volledig achter een vaste header, cookiebanner of ander overlappend element verdwijnen.',
        ],
      },
      {
        heading: 'Beoordeel de volgorde, niet alleen de bereikbaarheid',
        paragraphs: [
          'Een pagina kan technisch alle onderdelen bereiken en toch verwarrend werken. De focusvolgorde moet de betekenis en bediening van de pagina behouden. Op een eenvoudige pagina voelt dat meestal als een logische route door menu, hoofdinhoud, formulier en afsluitende links.',
          'Let op onverwachte sprongen. Wanneer de focus van bovenaan de pagina ineens naar een onderdeel onderaan gaat en daarna terugkeert, is de visuele opbouw moeilijk te volgen. De volgorde hoeft niet altijd exact gelijk te zijn aan de zichtbare indeling, maar moet wel begrijpelijk blijven.',
        ],
      },
      {
        heading: 'Voer iedere belangrijke actie uit',
        paragraphs: [
          'Bereikbaar zijn is niet genoeg: een onderdeel moet ook werken. Activeer links en knoppen met Enter. Test selectievakken en gewone knoppen waar passend met de spatiebalk. Gebruik bij keuzelijsten en samengestelde bedieningselementen ook de pijltjestoetsen volgens het gedrag dat het onderdeel aangeeft.',
          'Open menu’s en dialoogvensters en sluit ze weer. Controleer dat de focus niet vastloopt op een plek waar je niet meer uitkomt. Na het sluiten van een dialoog hoort de route bovendien begrijpelijk verder te gaan, meestal vanaf het onderdeel waarmee je hem opende.',
        ],
      },
      {
        heading: 'Noteer problemen als concrete handelingen',
        paragraphs: [
          'Schrijf bij ieder probleem op welke pagina je testte, welke toetsen je gebruikte, wat je verwachtte en wat er gebeurde. “De offerteknop in het mobiele menu krijgt na drie keer Tab geen zichtbare focus” is beter te onderzoeken dan “het menu is niet toegankelijk”.',
          'Een toetsenbordronde is een nuttige eerste controle, maar geen volledige toegankelijkheidsbeoordeling. Je controleert hiermee vooral bediening, focus en volgorde. Andere onderwerpen, zoals tekstalternatieven, labels, contrast en gebruik met hulpsoftware, vragen aanvullende controles.',
        ],
        bullets: [
          'Pagina en onderdeel',
          'Gebruikte toets of toetsencombinatie',
          'Verwacht gedrag',
          'Werkelijk gedrag',
          'Browser en schermformaat',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Controleer je website ook op mobiel', href: '/blog/hoe-controleer-je-een-website-op-mobiel' },
      { label: 'Schrijf duidelijke link- en knopteksten', href: '/blog/hoe-schrijf-je-duidelijke-link-en-knopteksten' },
    ],
  },
  {
    slug: 'hoe-controleer-je-een-website-op-mobiel',
    status: 'published',
    title: 'Hoe controleer je een website op mobiel?',
    description: 'Controleer je zakelijke website op een klein scherm met een vaste praktijktest voor inhoud, navigatie, formulieren, leesbaarheid en techniek.',
    excerpt: 'Een website die op desktop goed oogt, kan op mobiel alsnog onhandig zijn. Met een korte, vaste testronde vind je problemen die een snelle voorbeeldweergave makkelijk mist.',
    category: 'Websitebeheer',
    primaryKeyword: 'website controleren op mobiel',
    secondaryKeywords: ['mobiele website testen', 'website mobielvriendelijk controleren', 'responsive website testen'],
    searchIntent: 'Zelf de mobiele bruikbaarheid van een zakelijke website praktisch controleren',
    publishedAt: '2026-10-30',
    updatedAt: '2026-10-30',
    author: 'Jannik',
    reviewer: 'Jannik',
    readingTime: '6 minuten',
    sources: [
      'https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing',
      'https://www.w3.org/WAI/WCAG22/Understanding/reflow',
      'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum',
      'https://www.w3.org/WAI/test-evaluate/preliminary/',
    ],
    sections: [
      {
        heading: 'Test taken in plaats van alleen de vormgeving',
        paragraphs: [
          'Open je website op een smal scherm en voer uit waarvoor bezoekers komen. Zoek een dienst, open het menu, bekijk een project, vul een formulier in en ga terug naar de vorige pagina. Zo controleer je niet alleen of de pagina er netjes uitziet, maar ook of de belangrijkste route bruikbaar blijft.',
          'Noteer per taak waar je moet zoeken, inzoomen, verkeerd tikt of opnieuw moet beginnen. Een mooi eerste scherm zegt weinig wanneer de contactknop buiten beeld raakt of een formulier na een foutmelding onduidelijk wordt.',
        ],
      },
      {
        heading: 'Begin met een echt toestel en gebruik daarna je browser',
        paragraphs: [
          'Test minstens één keer op een telefoon die je daadwerkelijk met je vingers bedient. Daarmee merk je bijvoorbeeld of knoppen dicht op elkaar staan, het toetsenbord een invoerveld bedekt of een vast element te veel ruimte inneemt. Draai het toestel ook een keer en controleer of de pagina bruikbaar blijft.',
          'Gebruik daarna de apparaatweergave van je browser om extra schermbreedtes na te lopen. Zie die weergave als aanvulling: hij is handig om de lay-out snel smaller en breder te maken, maar bootst niet ieder verschil in bediening, browserbalken of mobiel toetsenbord na.',
        ],
      },
      {
        heading: 'Zoek horizontale overflow en afgebroken inhoud',
        paragraphs: [
          'Loop iedere belangrijke pagina van boven naar beneden door. Tekst, afbeeldingen, formulieren en navigatie horen binnen het scherm te blijven. W3C beschrijft bij het criterium Reflow dat gewone verticale content zonder informatieverlies of functionaliteitsverlies en zonder scrollen in twee richtingen moet kunnen worden weergegeven, met uitzonderingen voor onderdelen die echt een tweedimensionale lay-out nodig hebben.',
          'Let vooral op lange woorden, tabellen, cookieknoppen, codevoorbeelden en brede afbeeldingen. Een element dat enkele pixels buiten het scherm valt, kan de hele pagina zijwaarts laten bewegen. Verberg het probleem niet met een algemene overflow-instelling; herstel de breedte of laat het betreffende onderdeel bewust en herkenbaar scrollen wanneer dat inhoudelijk nodig is.',
        ],
      },
      {
        heading: 'Controleer lezen, tikken en navigeren',
        paragraphs: [
          'Lees een volledige alinea zonder in te zoomen en controleer of regels prettig binnen het scherm vallen. Open vervolgens alle menu’s en probeer belangrijke links en knoppen met één hand te bedienen. W3C stelt voor aanwijsdoelen een minimummaat of voldoende tussenruimte vast, met uitzonderingen voor onder meer links in lopende tekst. Praktisch betekent dit dat losse knoppen en iconen niet klein of opeengepakt moeten zijn.',
          'Controleer ook wat er na een tik gebeurt. Een geopend menu moet weer dicht kunnen, de terugknop moet logisch werken en een vaste contactknop mag geen tekst of formulieractie bedekken. Test zowel bovenaan als onderaan een lange pagina.',
        ],
      },
      {
        heading: 'Doorloop ieder formulier tot en met een fout',
        paragraphs: [
          'Vul een formulier eerst correct in en daarna bewust onvolledig. Controleer of het juiste toetsenbord verschijnt, labels zichtbaar blijven, foutmeldingen bij het betreffende veld staan en ingevoerde gegevens niet onnodig verdwijnen. Verstuur tijdens een productietest geen echte aanvraag wanneer dat een klantproces start; gebruik een veilige testomgeving of breek vóór de definitieve verzending af.',
          'Bekijk ook de bevestiging en de route terug naar de website. Een formulier is pas mobiel bruikbaar wanneer de hele taak duidelijk blijft, niet alleen wanneer de lege velden binnen het scherm passen.',
        ],
      },
      {
        heading: 'Herhaal de controle na inhoudelijke wijzigingen',
        paragraphs: [
          'Google gebruikt de mobiele versie van de inhoud voor indexering. Controleer daarom niet alleen de vorm, maar ook of mobiel dezelfde belangrijke tekst, afbeeldingen, paginatitels en beschrijvende alt-teksten beschikbaar zijn als op desktop. Verberg essentiële inhoud niet alleen om het scherm rustiger te maken.',
          'Maak van de test een korte checklist en herhaal hem na wijzigingen aan navigatie, formulieren, banners of lange teksten. W3C benadrukt dat snelle toegankelijkheidschecks slechts een eerste beoordeling zijn; een pagina kan die eenvoudige controles doorstaan en toch andere barrières bevatten.',
        ],
        bullets: [
          'Voer de belangrijkste bezoekerstaken uit op een echte telefoon.',
          'Test daarnaast meerdere smalle en brede weergaven in de browser.',
          'Controleer op horizontale overflow en afgebroken inhoud.',
          'Open menu’s en bedien losse knoppen en links met aanraking.',
          'Test formulieren zowel correct als met invoerfouten.',
          'Vergelijk belangrijke mobiele inhoud met de desktopversie.',
          'Herhaal de ronde na iedere wijziging die de pagina kan verschuiven.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Lees wanneer een afbeelding alt-tekst nodig heeft', href: '/blog/wanneer-heeft-een-afbeelding-alt-tekst-nodig' },
      { label: 'Lees hoe je foutmeldingen in een formulier duidelijk maakt', href: '/blog/hoe-maak-je-foutmeldingen-in-een-formulier-duidelijk' },
    ],
  },
  {
    slug: 'wanneer-heeft-een-website-broodkruimels-nodig',
    status: 'published',
    title: 'Wanneer gebruik je een kruimelpad?',
    description: 'Bepaal of broodkruimelnavigatie nuttig is voor je zakelijke website en bouw een korte, logische en toegankelijke route door de paginastructuur.',
    excerpt: 'Broodkruimels laten zien waar een pagina in je website hoort. Ze zijn vooral nuttig bij meerdere paginaniveaus; op een kleine, platte website voegen ze vaak weinig toe.',
    category: 'Websitebeheer',
    primaryKeyword: 'broodkruimels website',
    secondaryKeywords: ['broodkruimelnavigatie', 'breadcrumbs website', 'breadcrumb navigatie maken'],
    searchIntent: 'Bepalen wanneer en hoe je broodkruimelnavigatie op een zakelijke website gebruikt',
    publishedAt: '2026-10-23',
    updatedAt: '2026-10-23',
    author: 'Jannik',
    reviewer: 'Jannik',
    readingTime: '6 minuten',
    sources: [
      'https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/',
      'https://www.w3.org/WAI/tutorials/menus/multiple-ways/',
      'https://developers.google.com/search/docs/appearance/structured-data/breadcrumb',
    ],
    sections: [
      {
        heading: 'Gebruik broodkruimels bij een echte paginahiërarchie',
        paragraphs: [
          'Een broodkruimelpad is een reeks links naar de bovenliggende pagina’s van de huidige pagina. Het helpt een bezoeker herkennen waar die pagina binnen de website staat en maakt het mogelijk om stap voor stap naar een hoger niveau te gaan.',
          'Dat is vooral nuttig wanneer je website meer dan één of twee navigatieniveaus heeft. Denk aan “Diensten → Websitebeheer → Onderhoud aanvragen” of “Kennisbank → Formulieren → Foutmeldingen”. Heeft je website alleen Home, Diensten, Over en Contact, allemaal direct bereikbaar vanuit het hoofdmenu, dan is een extra broodkruimelpad meestal niet nodig.',
        ],
      },
      {
        heading: 'Toon de websitestructuur, niet de klikgeschiedenis',
        paragraphs: [
          'Laat het pad de vaste relatie tussen pagina’s zien. Iemand kan via Google, een nieuwsbrief of een directe link binnenkomen; de broodkruimels moeten dan nog steeds dezelfde logische route tonen. Ze zijn dus geen overzicht van de pagina’s die deze bezoeker hiervoor heeft geopend.',
          'Kies per niveau een echte bovenliggende overzichtspagina. Zet geen stap in het pad alleen omdat hetzelfde woord in de URL voorkomt. Google adviseert voor gestructureerde breadcrumbgegevens een gebruikelijke gebruikersroute naar de pagina te beschrijven in plaats van de URL-structuur simpelweg te kopiëren.',
        ],
      },
      {
        heading: 'Houd ieder niveau herkenbaar en klikbaar',
        paragraphs: [
          'Begin bij een herkenbaar hoofdniveau, voeg alleen noodzakelijke tussenstappen toe en eindig met de huidige pagina. De W3C-uitleg over broodkruimels beschrijft een hiërarchische lijst van links naar bovenliggende pagina’s. Het huidige paginaniveau staat als laatste in de reeks.',
          'Gebruik korte, beschrijvende namen die overeenkomen met wat iemand op de doelpagina aantreft. “Diensten” en “Websitebeheer” zijn bruikbaarder dan “Overzicht” en “Meer”. Laat een tussenstap niet klikbaar lijken wanneer er geen echte pagina achter zit; maak dan eerst de informatiearchitectuur duidelijker of laat dat niveau weg.',
        ],
      },
      {
        heading: 'Maak de navigatie ook technisch herkenbaar',
        paragraphs: [
          'Plaats de broodkruimels in een navigatiegebied met een duidelijk label, bijvoorbeeld “Broodkruimels”. W3C adviseert een navigation landmark met aria-label of aria-labelledby. Markeer een gelinkte huidige pagina met aria-current="page"; wanneer de huidige pagina geen link is, is die markering optioneel.',
          'Een geordende lijst past bij de vaste volgorde van de niveaus. Voeg visuele scheidingstekens, zoals een schuine streep of pijl, zo toe dat een schermlezer ze niet onnodig voorleest. Het W3C-voorbeeld gebruikt daarvoor CSS in plaats van betekenisloze tekens in de toegankelijke naam.',
        ],
      },
      {
        heading: 'Behandel zichtbare navigatie en structured data apart',
        paragraphs: [
          'De zichtbare broodkruimels zijn er voor bezoekers. Daarnaast kun je dezelfde hiërarchie beschrijven met BreadcrumbList-structured data. Google vereist daarvoor minimaal twee ListItem-elementen en gebruikt onder meer position en name; voor het laatste item mag item ontbreken.',
          'Structured data vervangt de zichtbare navigatie niet en garandeert geen bijzondere weergave in zoekresultaten. Zorg dat de gemarkeerde route past bij de route die bezoekers op de pagina zien. Controleer de code na een wijziging met de Rich Results Test en los kritieke fouten op voordat je publiceert.',
        ],
      },
      {
        heading: 'Controleer het pad op mobiel en desktop',
        paragraphs: [
          'Een lang pad kan op een klein scherm meerdere regels innemen. Laat de reeks netjes afbreken en voorkom horizontaal scrollen. Kort liever de labels in dan dat je essentiële niveaus alleen op mobiel verbergt, want de route moet daar dezelfde betekenis houden.',
          'Open tot slot een paar diepe pagina’s rechtstreeks, dus zonder eerst door het menu te klikken. Zo zie je of het pad ook voor een nieuwe bezoeker begrijpelijk is en of iedere bovenliggende link echt naar het bedoelde overzicht leidt.',
        ],
        bullets: [
          'De website heeft genoeg niveaus om broodkruimels nuttig te maken.',
          'Het pad toont de vaste websitestructuur en geen bezoekgeschiedenis.',
          'Iedere tussenstap verwijst naar een echte bovenliggende pagina.',
          'De broodkruimels staan in een gelabeld navigatiegebied.',
          'De huidige pagina is als laatste niveau herkenbaar.',
          'Structured data beschrijft dezelfde logische hiërarchie.',
          'Het pad blijft zonder horizontale overflow bruikbaar op mobiel.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Lees hoe je een goede URL voor een webpagina kiest', href: '/blog/hoe-kies-je-een-goede-url-voor-een-webpagina' },
      { label: 'Lees hoe je duidelijke link- en knopteksten schrijft', href: '/blog/hoe-schrijf-je-duidelijke-link-en-knopteksten' },
    ],
  },
  {
    slug: 'hoe-maak-je-een-goede-404-pagina',
    status: 'published',
    title: 'Hoe maak je een goede 404-pagina?',
    description: 'Maak een duidelijke 404-pagina die bezoekers uitlegt wat er misging, bruikbare vervolgstappen biedt en technisch de juiste HTTP-status teruggeeft.',
    excerpt: 'Een 404-pagina is geen gewone landingspagina. Hij helpt iemand die op een niet-bestaand adres belandt om snel weer een bruikbare route door je website te vinden.',
    category: 'Websitebeheer',
    primaryKeyword: 'goede 404-pagina maken',
    secondaryKeywords: ['404 pagina website', '404 foutpagina maken', 'pagina niet gevonden website'],
    searchIntent: 'Een duidelijke en technisch correcte 404-pagina voor een zakelijke website maken',
    publishedAt: '2026-10-16',
    updatedAt: '2026-10-16',
    author: 'Jannik',
    reviewer: 'Jannik',
    readingTime: '6 minuten',
    sources: [
      'https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors',
      'https://developers.google.com/search/docs/crawling-indexing/301-redirects',
      'https://www.rfc-editor.org/rfc/rfc9110.html#name-404-not-found',
    ],
    sections: [
      {
        heading: 'Leg eerst rustig uit wat er aan de hand is',
        paragraphs: [
          'Begin met een korte, gewone zin: de gevraagde pagina is niet gevonden. Een technische melding als “Error 404” mag erbij staan, maar is op zichzelf niet genoeg. De bezoeker moet direct begrijpen dat het probleem bij het adres of de verdwenen pagina ligt en niet bij een handeling die nog bezig is.',
          'Gebruik dezelfde naam, vormgeving en hoofdnavigatie als op de rest van je website. Google adviseert dat een aangepaste 404-pagina dezelfde uitstraling en navigatie houdt. Zo blijft de omgeving herkenbaar en kan iemand zonder omweg verder.',
        ],
      },
      {
        heading: 'Bied een kleine selectie nuttige vervolgstappen',
        paragraphs: [
          'Geef altijd een duidelijke link naar de homepage. Voeg daarnaast alleen routes toe die voor bijna iedere bezoeker nuttig zijn, zoals je belangrijkste diensten, projecten of contactpagina. Google noemt een link naar de homepage en populaire artikelen of pagina’s als bruikbare onderdelen van een aangepaste 404-pagina.',
          'Maak van de foutpagina geen tweede sitemap. Een lange lijst met alle pagina’s vraagt opnieuw zoekwerk. Kies liever drie of vier herkenbare opties met beschrijvende linkteksten, zoals “Bekijk onze diensten” of “Neem contact op”.',
        ],
        bullets: [
          'Terug naar de homepage.',
          'Naar het belangrijkste dienstenoverzicht.',
          'Naar voorbeelden of recent werk.',
          'Naar contact wanneer iemand hulp nodig heeft.',
        ],
      },
      {
        heading: 'Laat de server echt een 404-status teruggeven',
        paragraphs: [
          'De zichtbare tekst en de technische status hebben ieder een eigen taak. De pagina helpt de bezoeker; de HTTP-status vertelt browsers en zoekmachines dat het opgevraagde adres geen huidige pagina heeft. RFC 9110 definieert 404 als de status voor een bron waarvoor de server geen huidige representatie heeft gevonden of wil vrijgeven.',
          'Controleer daarom niet alleen hoe de pagina eruitziet. Een foutpagina die technisch status 200 “OK” teruggeeft, is een soft 404. Google adviseert voor een niet-bestaande pagina een echte 404- of, bij een bewust permanent verwijderde bron, eventueel 410-status. Zo wordt de foutpagina niet behandeld alsof het een gewone inhoudspagina is.',
        ],
      },
      {
        heading: 'Gebruik een redirect alleen bij een echte vervanger',
        paragraphs: [
          'Is een pagina naar een ander adres verhuisd en bestaat er een duidelijke vervanger? Stuur het oude adres dan permanent door naar die passende nieuwe pagina. Google beschrijft een server-side 301- of 308-redirect als een permanent signaal dat de pagina is verplaatst.',
          'Stuur niet ieder onbekend adres automatisch naar de homepage. De bezoeker verwacht daar mogelijk informatie die niet bestaat en krijgt geen uitleg over het mislukte adres. Gebruik een redirect voor een echte één-op-éénvervanger en een 404-pagina wanneer zo’n vervanger er niet is.',
        ],
      },
      {
        heading: 'Schrijf voor herstel, niet voor humor',
        paragraphs: [
          'Een vriendelijke zin of kleine illustratie kan passen bij je merk, zolang de uitleg en vervolgstappen voorop blijven staan. Vermijd een grap die alleen werkt als iemand de fout al begrijpt. De pagina moet ook bruikbaar zijn voor iemand die via een oude link, typefout of zoekresultaat binnenkomt.',
          'Zet geen misleidende knop op de pagina en doe niet alsof de gezochte inhoud alsnog wordt geladen. Benoem wat er gebeurde, geef een paar echte routes en laat de normale navigatie beschikbaar. Dat is genoeg om van een doodlopend adres een herstelpunt te maken.',
        ],
      },
      {
        heading: 'Test inhoud en techniek apart',
        paragraphs: [
          'Open na publicatie bewust een niet-bestaand adres op mobiel en desktop. Controleer of kop, uitleg, links en navigatie leesbaar zijn en of iedere voorgestelde route werkt. Bekijk daarna met de ontwikkelaarstools van je browser of een HTTP-controle of het antwoord werkelijk status 404 heeft.',
          'Test ook een oud adres waarvoor je wel een redirect hebt ingesteld. Dat adres moet uitkomen op de specifieke vervangende pagina, niet op de 404-pagina of de algemene homepage. Zo controleer je zowel de bezoekroute als de technische afhandeling.',
        ],
        bullets: [
          'De tekst zegt duidelijk dat de pagina niet is gevonden.',
          'De vormgeving en navigatie passen bij de rest van de website.',
          'De homepage en enkele nuttige vervolgstappen zijn bereikbaar.',
          'Een ontbrekend adres geeft echt HTTP-status 404 terug.',
          'Een verhuisde pagina verwijst permanent naar de passende vervanger.',
          'De pagina werkt zonder horizontale overflow op mobiel.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Lees hoe je een goede URL voor een webpagina kiest', href: '/blog/hoe-kies-je-een-goede-url-voor-een-webpagina' },
      { label: 'Lees hoe je duidelijke link- en knopteksten schrijft', href: '/blog/hoe-schrijf-je-duidelijke-link-en-knopteksten' },
    ],
  },
  {
    slug: 'hoe-kies-je-een-goede-url-voor-een-webpagina',
    status: 'published',
    title: 'Hoe kies je een goede URL voor een webpagina?',
    description: 'Kies een korte, beschrijvende en stabiele URL voor iedere zakelijke webpagina, met leesbare woorden, koppeltekens en één vaste voorkeursversie.',
    excerpt: 'Een goede URL maakt duidelijk welke pagina iemand opent en blijft bruikbaar wanneer je de inhoud bijwerkt. Met deze stappen kies je per pagina een leesbaar en stabiel adres.',
    category: 'SEO',
    primaryKeyword: 'goede URL voor webpagina',
    secondaryKeywords: ['URL structuur website', 'SEO-vriendelijke URL', 'URL naam kiezen'],
    searchIntent: 'Een duidelijke, stabiele URL voor een zakelijke webpagina kiezen',
    publishedAt: '2026-10-09',
    updatedAt: '2026-10-09',
    author: 'Jannik',
    reviewer: 'Jannik',
    readingTime: '6 minuten',
    sources: [
      'https://developers.google.com/search/docs/crawling-indexing/url-structure',
      'https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls',
      'https://developers.google.com/search/docs/crawling-indexing/links-crawlable',
    ],
    sections: [
      {
        heading: 'Begin met het onderwerp van de pagina',
        paragraphs: [
          'Bepaal eerst welke ene taak de pagina heeft. De URL hoeft niet de volledige paginatitel te herhalen, maar moet wel genoeg zeggen om het onderwerp te herkennen. Voor een pagina over onderhoud van een zakelijke website is “/website-onderhoud” bijvoorbeeld duidelijker dan “/dienst-3” of “/pagina?id=27”.',
          'Google adviseert een eenvoudige, logisch opgebouwde URL met leesbare woorden in de taal van je doelgroep. Kies daarom gewone Nederlandse woorden die passen bij de inhoud. Voeg geen losse zoekwoordvarianten toe die de URL langer maken zonder het onderwerp preciezer te beschrijven.',
        ],
      },
      {
        heading: 'Houd het pad kort en beschrijvend',
        paragraphs: [
          'Schrap woorden die niets toevoegen aan de herkenning van de pagina. “/diensten/website-onderhoud” geeft een duidelijke plaats en onderwerp aan. Een pad als “/onze-diensten/alles-over-professioneel-website-onderhoud-voor-bedrijven” is moeilijker te lezen en later lastiger consequent te gebruiken.',
          'Kort betekent niet dat iedere URL uit één woord moet bestaan. Laat de benodigde context staan wanneer twee pagina’s anders hetzelfde adres zouden krijgen. Gebruik bijvoorbeeld “/website-onderhoud” en “/webshop-onderhoud” als het echt om twee afzonderlijke diensten gaat.',
        ],
      },
      {
        heading: 'Scheid woorden met koppeltekens',
        paragraphs: [
          'Gebruik een koppelteken tussen woorden: “/online-afspraak-maken”. Google raadt koppeltekens aan in plaats van underscores en adviseert om woorden niet zonder scheiding aan elkaar te plakken. Zo blijven de afzonderlijke begrippen in het adres herkenbaar.',
          'Kies daarnaast één vaste schrijfwijze. URL-paden zijn hoofdlettergevoelig voor Google, waardoor “/Contact” en “/contact” als verschillende adressen kunnen worden behandeld. Kleine letters voorkomen onnodige varianten en zijn eenvoudig consequent toe te passen in menu’s, knoppen en andere interne links.',
        ],
      },
      {
        heading: 'Gebruik zo min mogelijk parameters',
        paragraphs: [
          'Een parameter staat meestal na een vraagteken, zoals “?sortering=nieuw”. Voor filters en technische functies kan dat nuttig zijn, maar een gewone informatie- of dienstenpagina heeft meestal een vast, leesbaar pad nodig. Google adviseert onnodige parameters weg te laten, vooral wanneer ze niets aan de inhoud veranderen.',
          'Voorkom dat trackingcodes, sessie-ID’s of verschillende sorteervolgordes blijvend als aparte paginaversies worden gebruikt. Veel URL’s met dezelfde of bijna dezelfde inhoud maken het beheer ingewikkelder en kunnen crawlers tijd laten besteden aan varianten die geen eigen pagina hoeven te zijn.',
        ],
      },
      {
        heading: 'Kies één voorkeurs-URL per pagina',
        paragraphs: [
          'Controleer of dezelfde inhoud via meerdere adressen bereikbaar is, bijvoorbeeld met en zonder een parameter of via twee oude paden. Wijs dan één versie aan als voorkeurs-URL. Link binnen je website steeds naar die versie en neem diezelfde URL op in de sitemap.',
          'Voor dubbele of sterk vergelijkbare pagina’s beschrijft Google redirects en een rel="canonical"-verwijzing als sterke signalen voor de voorkeursversie. De sitemap is een zwakker signaal. Gebruik deze middelen consequent en laat ze niet naar verschillende URL’s wijzen. Een canonical is bovendien geen oplossing voor twee pagina’s die eigenlijk ieder een eigen onderwerp moeten hebben.',
        ],
      },
      {
        heading: 'Wijzig een bestaande URL alleen met een reden',
        paragraphs: [
          'Een URL hoeft niet mee te veranderen bij iedere aanpassing aan de titel of tekst. Kies een adres dat het blijvende onderwerp beschrijft en laat jaartallen, tijdelijke campagnes en wisselende slogans weg als ze geen vast onderdeel van de pagina zijn.',
          'Moet een bestaand adres toch veranderen, zorg dan dat het oude adres permanent naar de passende nieuwe pagina verwijst. Werk ook je interne links en sitemap bij. Controleer na de wijziging of je website niet tegelijk naar het oude en het nieuwe adres blijft linken.',
        ],
      },
      {
        heading: 'Controleer de URL voordat je publiceert',
        paragraphs: [
          'Lees het volledige adres alsof je het voor het eerst in een e-mail, zoekresultaat of browser ziet. Het onderwerp moet herkenbaar zijn zonder dat je de pagina al hebt geopend. Controleer daarna de technische verwerking en de verwijzingen binnen je site.',
        ],
        bullets: [
          'De URL beschrijft één duidelijk paginaonderwerp.',
          'Het pad gebruikt gewone Nederlandse woorden.',
          'Overbodige woorden en parameters zijn weggelaten.',
          'Woorden zijn met koppeltekens gescheiden.',
          'Het pad gebruikt consequent kleine letters.',
          'Interne links verwijzen naar één voorkeursversie.',
          'De canonical en sitemap noemen dezelfde voorkeurs-URL.',
          'Een eventueel oud adres verwijst naar de passende nieuwe pagina.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Lees hoe je een paginatitel en metabeschrijving schrijft', href: '/blog/hoe-schrijf-je-een-goede-paginatitel-en-metabeschrijving' },
      { label: 'Lees hoe je duidelijke link- en knopteksten schrijft', href: '/blog/hoe-schrijf-je-duidelijke-link-en-knopteksten' },
    ],
  },
  {
    slug: 'hoe-maak-je-een-logische-koppenstructuur',
    status: 'published',
    title: 'Hoe gebruik je koppen op een webpagina?',
    description: 'Bouw een zakelijke webpagina op met een duidelijke H1, logische H2- en H3-koppen en semantische HTML die de inhoud begrijpelijk en navigeerbaar maakt.',
    excerpt: 'Een goede koppenstructuur laat in één oogopslag zien waar een pagina over gaat en hoe de onderdelen bij elkaar horen. Met deze aanpak zet je H1, H2 en H3 logisch in.',
    category: 'Toegankelijkheid',
    primaryKeyword: 'koppenstructuur website',
    secondaryKeywords: ['H1 H2 H3 website', 'koppen website gebruiken', 'heading structuur website'],
    searchIntent: 'Een logische en toegankelijke koppenstructuur voor een zakelijke webpagina maken',
    publishedAt: '2026-10-02',
    updatedAt: '2026-10-02',
    author: 'Jannik',
    reviewer: 'Jannik',
    readingTime: '6 minuten',
    sources: [
      'https://www.w3.org/WAI/tutorials/page-structure/headings/',
      'https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html',
      'https://www.w3.org/WAI/WCAG22/Techniques/general/G141.html',
      'https://www.w3.org/WAI/tips/writing/',
    ],
    sections: [
      {
        heading: 'Begin met de hoofdtaak van de pagina',
        paragraphs: [
          'Schrijf eerst in één zin op waarvoor de pagina bestaat. Die ene hoofdtaak bepaalt de hoofdkop. Een dienstenpagina kan bijvoorbeeld beginnen met “Arbeidsrechtelijk advies voor werkgevers”, terwijl een contactpagina genoeg kan hebben aan “Contact opnemen met Bedrijfsnaam”.',
          'Gebruik als praktische basis één H1 voor het hoofdonderwerp van de pagina. Dat is een heldere redactionele afspraak, geen algemene regel dat HTML of WCAG nooit meer dan één H1 toestaat. Het belangrijkste is dat de hoofdkop de pagina herkenbaar samenvat en dat de rest van de koppen daar logisch onder valt.',
        ],
      },
      {
        heading: 'Gebruik H2 voor de hoofdonderdelen',
        paragraphs: [
          'Verdeel de inhoud daarna in een klein aantal hoofdonderdelen. Ieder zelfstandig onderdeel krijgt een H2. Op een dienstenpagina kunnen dat bijvoorbeeld “Voor wie is de dienst?”, “Wat krijg je?” en “Hoe werkt de aanvraag?” zijn.',
          'W3C adviseert korte koppen die de bijbehorende sectie beschrijven. Schrijf daarom niet alleen “Meer informatie” of “Lees verder”, maar benoem wat iemand in het volgende stuk kan vinden. De koppen vormen zo samen een beknopte inhoudsopgave van de pagina.',
        ],
      },
      {
        heading: 'Voeg H3 alleen toe voor een onderdeel van een H2',
        paragraphs: [
          'Gebruik een H3 wanneer een H2-sectie echt uit meerdere herkenbare subonderdelen bestaat. Onder de H2 “Hoe werkt de aanvraag?” kunnen bijvoorbeeld de H3-koppen “Kennismaking”, “Voorstel” en “Start” staan. Komt er maar één kort tekstblok onder een H2, dan is een extra H3 meestal niet nodig.',
          'Laat de niveaus de inhoudelijke relatie volgen. W3C beschrijft een logische nesting waarbij een H1 wordt gevolgd door H2, en een onderdeel binnen een H2 door H3. Sla dus niet van H2 naar H4 omdat de H4 toevallig kleiner is opgemaakt; pas de vormgeving aan zonder de inhoudelijke hiërarchie te veranderen.',
        ],
      },
      {
        heading: 'Gebruik koppen niet als vormgevingstruc',
        paragraphs: [
          'Een grote, vetgedrukte regel is niet automatisch een kop. Markeer tekst die als sectiekop werkt met het passende HTML-headingelement. Anders is de visuele structuur niet vanzelf beschikbaar voor software die de pagina anders presenteert, zoals een schermlezer.',
          'Het omgekeerde geldt ook: maak geen gewone slogan, prijs of losse call-to-action tot H2 alleen om grotere letters te krijgen. Gebruik CSS voor het uiterlijk en headingelementen voor de structuur. Zo blijven opmaak en betekenis twee afzonderlijke keuzes.',
        ],
      },
      {
        heading: 'Schrijf koppen die ook los duidelijk zijn',
        paragraphs: [
          'Bezoekers lezen een pagina niet altijd van boven naar beneden. Een lijst met koppen moet daarom al genoeg context geven om een relevant onderdeel te herkennen. “Wat kost onderhoud?” is duidelijker dan “Kosten”, en “Welke documenten heb je nodig?” zegt meer dan “Voorbereiding”.',
          'Houd een kop wel beknopt. Zet uitleg, voorwaarden en uitzonderingen in de alinea eronder. Controleer bovendien of meerdere koppen op dezelfde pagina niet allemaal “Onze aanpak” of “Voordelen” heten, want dan is het onderscheid tussen de secties alsnog klein.',
        ],
      },
      {
        heading: 'Controleer de structuur zonder naar het ontwerp te kijken',
        paragraphs: [
          'Lees alleen de koppen in volgorde, bijvoorbeeld via de toegankelijkheidsweergave van je browser of een heading-overzicht. Je moet het onderwerp, de hoofdonderdelen en eventuele subonderdelen kunnen herkennen zonder de tussenliggende tekst te lezen.',
          'Bekijk daarna de pagina op mobiel en desktop. De betekenisvolle volgorde hoort gelijk te blijven, ook wanneer onderdelen visueel naast elkaar of onder elkaar worden gezet. Pas een kop aan als hij afbreekt op een onduidelijke plek, maar verander het niveau alleen wanneer de inhoudelijke relatie verandert.',
        ],
        bullets: [
          'De H1 vat het hoofdonderwerp van de pagina samen.',
          'Iedere H2 introduceert een zelfstandig hoofdonderdeel.',
          'Een H3 hoort inhoudelijk bij de H2 erboven.',
          'De niveaus worden niet gekozen op basis van lettergrootte.',
          'Tekst die eruitziet als een kop is ook als kop gemarkeerd.',
          'Iedere kop beschrijft concreet wat erop volgt.',
          'De lijst met koppen vormt een begrijpelijke paginaopbouw.',
          'De structuur blijft logisch op mobiel en desktop.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Lees wat je op een pagina voor je dienst zet', href: '/blog/welke-informatie-hoort-op-een-dienstenpagina' },
      { label: 'Lees hoe je een paginatitel en metabeschrijving schrijft', href: '/blog/hoe-schrijf-je-een-goede-paginatitel-en-metabeschrijving' },
    ],
  },
  {
    slug: 'hoe-schrijf-je-een-goede-paginatitel-en-metabeschrijving',
    status: 'published',
    title: 'Hoe schrijf je een paginatitel en meta description?',
    description: 'Schrijf per webpagina een duidelijke titel en metabeschrijving die het onderwerp, de doelgroep en de inhoud eerlijk samenvatten, met voorbeelden en een controlelijst.',
    excerpt: 'Een paginatitel en metabeschrijving helpen mensen een zoekresultaat te beoordelen. Schrijf ze per pagina, concreet en in lijn met wat de bezoeker werkelijk aantreft.',
    category: 'SEO',
    primaryKeyword: 'paginatitel en metabeschrijving schrijven',
    secondaryKeywords: ['goede SEO-titel schrijven', 'meta description schrijven', 'titel en description website'],
    searchIntent: 'Een duidelijke paginatitel en metabeschrijving voor een zakelijke webpagina schrijven',
    publishedAt: '2026-09-25',
    updatedAt: '2026-09-25',
    author: 'Jannik',
    reviewer: 'Jannik',
    readingTime: '6 minuten',
    sources: [
      'https://developers.google.com/search/docs/appearance/title-link',
      'https://developers.google.com/search/docs/appearance/snippet',
      'https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html',
    ],
    sections: [
      {
        heading: 'Ken de taak van beide teksten',
        paragraphs: [
          'De paginatitel staat in het title-element van de pagina. Browsers gebruiken die tekst onder meer voor het tabblad. Google kan hem als basis gebruiken voor de klikbare titel van een zoekresultaat. De metabeschrijving is een korte samenvatting in de paginacode en kan als beschrijvende tekst onder die titel verschijnen.',
          'Zie beide teksten als een voorstel, niet als een vaste advertentie. Google bepaalt title-links en snippets automatisch en gebruikt daarvoor meerdere bronnen. De uiteindelijke tekst kan dus afwijken van wat je invult. Zorg daarom dat ook de zichtbare kop en de gewone pagina-inhoud duidelijk zijn.',
        ],
      },
      {
        heading: 'Bepaal eerst de ene taak van de pagina',
        paragraphs: [
          'Vat vóór het schrijven in één zin samen waarvoor de pagina bestaat. Een dienstenpagina moet bijvoorbeeld één concrete dienst uitleggen, terwijl een contactpagina vooral moet vertellen hoe iemand contact opneemt. Die taak vormt de kern van de titel en de beschrijving.',
          'Probeer niet al je diensten en zoekwoorden in iedere titel te stoppen. Google adviseert beschrijvende, beknopte en onderscheidende titels per pagina. Met een eigen onderwerp per pagina voorkom je bovendien dat verschillende resultaten uit je site nauwelijks van elkaar te onderscheiden zijn.',
        ],
      },
      {
        heading: 'Schrijf de paginatitel specifiek en herkenbaar',
        paragraphs: [
          'Zet het onderscheidende onderwerp vooraan en voeg alleen context toe die iemand nodig heeft om de pagina te herkennen. “Arbeidsrechtelijk advies voor werkgevers | Bedrijfsnaam” zegt bijvoorbeeld meer dan “Diensten | Bedrijfsnaam”. Voor een contactpagina kan “Contact opnemen met Bedrijfsnaam” al voldoende zijn.',
          'Gebruik de bedrijfsnaam consequent en beknopt, meestal aan het begin of einde met een duidelijk scheidingsteken. Vermijd herhaalde varianten van hetzelfde zoekwoord. Zo blijft de titel leesbaar en hoeft de belangrijkste informatie niet tussen losse trefwoorden te worden gezocht.',
        ],
      },
      {
        heading: 'Laat titel, hoofdkop en inhoud hetzelfde verhaal vertellen',
        paragraphs: [
          'De title-tag en de zichtbare hoofdkop hoeven niet woordelijk gelijk te zijn, maar ze moeten wel dezelfde verwachting geven. Een titel over onderhoudskosten hoort niet uit te komen op een algemene verkooppagina zonder uitleg over die kosten.',
          'Google gebruikt naast het title-element ook de zichtbare hoofdtitel, koppen, prominente tekst en links bij het bepalen van een title-link. Een duidelijke, opvallende hoofdkop helpt daarom om het hoofdonderwerp van de pagina herkenbaar te houden. W3C adviseert daarnaast dat een paginatitel het onderwerp of doel van de pagina beschrijft, zodat bezoekers pagina’s kunnen herkennen en onderscheiden.',
        ],
      },
      {
        heading: 'Vat in de metabeschrijving samen wat iemand krijgt',
        paragraphs: [
          'Schrijf één of twee natuurlijke zinnen die de specifieke pagina samenvatten. Noem het onderwerp, voor wie de informatie bedoeld is en welke inhoud of vervolgstap op de pagina staat. Gebruik alleen eigenschappen, prijzen of voorwaarden die op de pagina zelf kloppen en actueel zijn.',
          'Vermijd een rij losse zoekwoorden en algemene teksten die op iedere pagina passen. Google adviseert unieke beschrijvingen die de betreffende pagina nauwkeurig beschrijven. Een bruikbare opzet is: “Lees hoe [onderwerp] werkt, welke keuzes je maakt en wat je nodig hebt om [concrete taak] uit te voeren.”',
        ],
      },
      {
        heading: 'Werk niet met een gegarandeerde tekenlimiet',
        paragraphs: [
          'Er is geen vaste lengte waarmee je volledige weergave kunt garanderen. Google geeft aan dat title-links en snippets waar nodig worden ingekort, doorgaans om binnen de beschikbare breedte van het apparaat te passen. Een snippet kan bovendien per zoekopdracht verschillen.',
          'Schrijf daarom eerst de belangrijkste informatie en schrap woorden die niets toevoegen. Controleer of de titel en beschrijving ook begrijpelijk blijven wanneer het laatste deel niet wordt getoond. Maak een tekst niet kunstmatig langer om een teller te vullen en stop hem niet vol met synoniemen.',
        ],
      },
      {
        heading: 'Controleer iedere pagina afzonderlijk',
        paragraphs: [
          'Loop de belangrijkste pagina’s één voor één na. Bekijk niet alleen het invoerveld in je beheersysteem, maar ook de uiteindelijke paginacode, het browsertabblad en de zichtbare hoofdkop. Na een wijziging kan het enige tijd duren voordat een zoekmachine de pagina opnieuw heeft verwerkt.',
        ],
        bullets: [
          'Iedere indexeerbare pagina heeft een eigen, beschrijvende paginatitel.',
          'Het onderscheidende onderwerp staat vroeg in de titel.',
          'De bedrijfsnaam is kort en consequent toegevoegd waar dat nuttig is.',
          'Titel, hoofdkop en pagina-inhoud geven dezelfde verwachting.',
          'De metabeschrijving vat deze specifieke pagina eerlijk samen.',
          'De tekst bevat geen onbewezen voordeel, verouderde prijs of loze belofte.',
          'Titel en beschrijving blijven duidelijk als het einde wordt afgekapt.',
          'De uiteindelijke HTML bevat de bedoelde title-tag en metabeschrijving.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Lees welke informatie op een dienstenpagina hoort', href: '/blog/welke-informatie-hoort-op-een-dienstenpagina' },
      { label: 'Lees hoe je duidelijke link- en knopteksten schrijft', href: '/blog/hoe-schrijf-je-duidelijke-link-en-knopteksten' },
    ],
  },
  {
    slug: 'hoe-maak-je-foutmeldingen-in-een-formulier-duidelijk',
    status: 'published',
    title: 'Hoe maak je foutmeldingen in een formulier duidelijk?',
    description: 'Schrijf en plaats formulierfouten zo dat bezoekers zien welk veld niet klopt, waarom de invoer is geweigerd en hoe zij het probleem kunnen herstellen.',
    excerpt: 'Een melding als “Er ging iets mis” helpt niemand verder. Een bruikbare foutmelding wijst het juiste veld aan, beschrijft het probleem en geeft een concrete oplossing.',
    category: 'Toegankelijkheid',
    primaryKeyword: 'duidelijke foutmeldingen formulier',
    secondaryKeywords: ['foutmelding formulier schrijven', 'formulierfouten tonen', 'toegankelijk formulier foutmelding'],
    searchIntent: 'Duidelijke en herstelbare foutmeldingen voor een webformulier maken',
    publishedAt: '2026-09-11',
    updatedAt: '2026-09-11',
    author: 'Jannik',
    reviewer: 'Jannik',
    readingTime: '6 minuten',
    sources: [
      'https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html',
      'https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html',
      'https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html',
      'https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html',
    ],
    sections: [
      {
        heading: 'Voorkom fouten met duidelijke labels en instructies',
        paragraphs: [
          'Een goede foutmelding begint vóór iemand op verzenden klikt. Geef ieder veld een zichtbaar, beschrijvend label en zet afwijkende invoerregels bij het veld. Denk aan een verplicht bestandsformaat, een maximale bestandsgrootte of de manier waarop een datum moet worden ingevuld.',
          'W3C schrijft voor dat labels of instructies beschikbaar moeten zijn wanneer een formulier invoer verwacht. Geef alleen uitleg die nodig is om de taak uit te voeren. Een lange algemene handleiding boven het formulier is minder bruikbaar dan een korte aanwijzing op de plek waar die geldt.',
        ],
      },
      {
        heading: 'Benoem het veld en het concrete probleem',
        paragraphs: [
          'Schrijf niet alleen “Ongeldige invoer” of “Er ging iets mis”. Noem welk veld aandacht nodig heeft en wat er niet klopt. “Vul je e-mailadres in” en “Het e-mailadres mist een @-teken” geven veel meer richting.',
          'Volgens W3C moet een automatisch gevonden invoerfout in tekst worden beschreven en moet duidelijk zijn bij welk onderdeel de fout hoort. Kleur, een rand of een pictogram kan extra opvallen, maar mag niet de enige aanwijzing zijn.',
        ],
        bullets: [
          'Te algemeen: “Dit veld is ongeldig.”',
          'Concreet: “Vul je telefoonnummer in met alleen cijfers.”',
          'Te algemeen: “Verzenden mislukt.”',
          'Concreet: “Kies eerst een onderwerp voordat je het formulier verstuurt.”',
        ],
      },
      {
        heading: 'Vertel hoe de bezoeker de fout kan herstellen',
        paragraphs: [
          'Een fout beschrijven is niet altijd genoeg. Als de juiste oplossing bekend is, zet die dan in dezelfde melding. Noem bijvoorbeeld het verwachte formaat, de toegestane waarden of de ontbrekende stap.',
          'W3C vraagt om een herstelsuggestie wanneer een invoerfout automatisch wordt gevonden en een passende oplossing bekend is, behalve wanneer zo’n suggestie de beveiliging of het doel van de inhoud zou schaden. Geef dus gerichte hulp zonder gevoelige controles of beveiligingsregels prijs te geven.',
        ],
      },
      {
        heading: 'Plaats de melding bij het veld en geef een overzicht',
        paragraphs: [
          'Zet een fouttekst direct bij het betreffende veld, zodat de relatie zichtbaar blijft. Bij een langer formulier kan een overzicht bovenaan daarnaast handig zijn. Laat ieder item in dat overzicht naar het foutieve veld verwijzen, zodat een bezoeker niet opnieuw het hele formulier hoeft te doorzoeken.',
          'W3C schrijft geen vaste visuele plaats voor: fouten mogen bij velden, vóór het formulier, in een melding of in een dialoog staan. Kies een opzet die het probleem in tekst beschrijft en de route naar het veld kort houdt.',
        ],
      },
      {
        heading: 'Bewaar correcte invoer na een mislukte poging',
        paragraphs: [
          'Wis geen correct ingevulde velden wanneer één onderdeel niet klopt. Laat de bezoeker alleen herstellen wat nodig is. Wees extra voorzichtig met wachtwoorden en andere gevoelige invoer: bepaal daarvoor bewust wat veilig kan worden bewaard of opnieuw moet worden gevraagd.',
          'Controleer ook wat er gebeurt bij een technische storing. Maak onderscheid tussen een invoerfout en een probleem aan de kant van de website. Bij een storing is “Probeer het later opnieuw” eerlijker dan een willekeurig veld als fout aanwijzen.',
        ],
      },
      {
        heading: 'Maak dynamische meldingen merkbaar zonder onverwachte sprong',
        paragraphs: [
          'Verschijnt een foutmelding zonder dat de pagina opnieuw laadt of de focus verandert, zorg dan dat hulptechnologie die wijziging kan herkennen. W3C beschrijft dat statusmeldingen via een passende rol of eigenschap beschikbaar moeten zijn, zodat ze zonder focusverplaatsing kunnen worden aangekondigd.',
          'Verplaats de toetsenbordfocus alleen doelgericht. Bij een volledig foutenoverzicht kan focus naar dat overzicht logisch zijn; bij controle tijdens het typen kan een aangekondigde melding voldoende zijn. Voorkom dat de cursor na iedere kleine fout onverwacht uit het veld springt.',
        ],
      },
      {
        heading: 'Test het hele herstelpad',
        paragraphs: [
          'Test niet alleen of het formulier verzendt. Probeer elk verplicht veld leeg te laten, gebruik ongeldige formaten en veroorzaak meerdere fouten tegelijk. Herhaal dit met toetsenbordbediening en controleer op mobiel of meldingen, velden en herstelacties samen in beeld blijven.',
        ],
        bullets: [
          'Ieder veld heeft een zichtbaar en duidelijk label.',
          'Invoerregels staan vóór de fout al bij het veld.',
          'Elke fout benoemt het veld en het concrete probleem.',
          'Een bekende oplossing staat in de melding.',
          'Kleur is niet de enige manier waarop een fout herkenbaar is.',
          'Correcte invoer blijft staan na een mislukte verzending.',
          'Dynamische meldingen zijn ook voor hulptechnologie merkbaar.',
          'De succesmelding bevestigt duidelijk dat het formulier is verzonden.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Lees welke velden een contactformulier nodig heeft', href: '/blog/welke-velden-heeft-een-contactformulier-nodig' },
      { label: 'Lees hoe je duidelijke link- en knopteksten schrijft', href: '/blog/hoe-schrijf-je-duidelijke-link-en-knopteksten' },
    ],
  },
  {
    slug: 'hoe-schrijf-je-duidelijke-link-en-knopteksten',
    status: 'published',
    title: 'Hoe schrijf je duidelijke link- en knopteksten?',
    description: 'Schrijf link- en knopteksten die vooraf duidelijk maken waar een bezoeker terechtkomt of welke actie er wordt uitgevoerd, met concrete voorbeelden en een controlelijst.',
    excerpt: 'Een goede link of knop vertelt vóór de klik wat er daarna gebeurt. Met een paar gerichte keuzes maak je iedere vervolgstap duidelijker en beter te controleren.',
    category: 'Website-inhoud',
    primaryKeyword: 'hoe schrijf je goede linkteksten',
    secondaryKeywords: ['duidelijke knoptekst', 'linktekst schrijven', 'call-to-action tekst'],
    searchIntent: 'Duidelijke link- en knopteksten voor een zakelijke website schrijven',
    publishedAt: '2026-09-04',
    updatedAt: '2026-09-04',
    author: 'Jannik',
    reviewer: 'Jannik',
    readingTime: '6 minuten',
    sources: [
      'https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html',
      'https://www.w3.org/WAI/tips/writing/',
      'https://www.w3.org/WAI/ARIA/apg/patterns/link/',
      'https://www.w3.org/WAI/ARIA/apg/patterns/button/',
      'https://developers.google.com/search/docs/crawling-indexing/links-crawlable',
    ],
    sections: [
      {
        heading: 'Begin met wat er na de klik gebeurt',
        paragraphs: [
          'Schrijf niet eerst een aantrekkelijke kreet en zoek daar later een bestemming bij. Bepaal eerst wat een bezoeker na de klik ziet of doet. Benoem daarna die uitkomst zo direct mogelijk in de zichtbare tekst.',
          '“Bekijk de websitepakketten” vertelt bijvoorbeeld welke informatie volgt. “Ontdek meer” laat dat open. W3C adviseert dat het doel van een link uit de linktekst zelf of uit de direct samenhangende context kan worden bepaald. Een zelfstandige, beschrijvende tekst is daarom een praktisch uitgangspunt.',
        ],
      },
      {
        heading: 'Gebruik een link voor een bestemming en een knop voor een actie',
        paragraphs: [
          'Een link verwijst naar een bron of plek, binnen of buiten de huidige pagina. Een knop start een actie of gebeurtenis, zoals een formulier verzenden, een dialoog openen of een menu sluiten. W3C maakt dit onderscheid expliciet in de patronen voor links en knoppen.',
          'De vormgeving mag bij elkaar passen, maar de technische functie moet kloppen. Gebruik dus een echte link met een bestemming voor “Bekijk ons werk” en een knop voor “Verstuur aanvraag”. Dat geeft browsers en hulptechnologie de juiste betekenis en het verwachte toetsenbordgedrag.',
        ],
        bullets: [
          'Naar een andere pagina of sectie: gebruik een link.',
          'Een formulier versturen of een onderdeel openen: gebruik een knop.',
          'Een bestand openen: gebruik een link en benoem zo nodig het bestandstype.',
          'Een menu openen of sluiten: gebruik een knop en laat de status technisch herkennen.',
        ],
      },
      {
        heading: 'Vervang algemene woorden door een concrete bestemming',
        paragraphs: [
          'Teksten als “klik hier”, “lees meer” en “bekijk” zijn op zichzelf niet duidelijk. Voeg het onderwerp of de bestemming toe: “Lees hoe de intake werkt”, “Bekijk het Starter-pakket” of “Download de projectbriefing als pdf”.',
          'Dit helpt ook wanneer iemand alleen de links op een pagina doorloopt. W3C beschrijft dat hulptechnologie een losse lijst met links kan aanbieden. Google adviseert bovendien beschrijvende, beknopte linktekst die relevant is voor de huidige pagina en de doelpagina.',
        ],
      },
      {
        heading: 'Laat een knop beginnen met een herkenbare handeling',
        paragraphs: [
          'Een knoptekst werkt meestal goed wanneer hij met een werkwoord begint en het directe gevolg benoemt. Denk aan “Plan een kennismaking”, “Stuur mijn vraag” of “Open het menu”. De bezoeker hoeft dan niet uit kleur, positie of omringende tekst af te leiden wat de knop doet.',
          'Stem de woorden af op het werkelijke moment in het proces. Een knop die alleen een formulier opent, belooft nog geen afspraak. Schrijf dan bijvoorbeeld “Open het aanvraagformulier” in plaats van “Afspraak bevestigd”.',
        ],
      },
      {
        heading: 'Houd dezelfde bestemming herkenbaar',
        paragraphs: [
          'Links die op dezelfde pagina dezelfde bestemming hebben, geef je bij voorkeur een herkenbare, consistente beschrijving. Links met verschillende bestemmingen moeten juist niet allemaal dezelfde algemene tekst krijgen. W3C noemt beide keuzes als goede praktijk.',
          'Je hoeft niet iedere herhaling woordelijk gelijk te maken. “Bekijk de websitepakketten” en “Vergelijk de pakketten” kunnen allebei duidelijk naar hetzelfde overzicht wijzen. Controleer vooral of de bezoeker dezelfde verwachting krijgt en of twee identieke teksten niet onverwacht naar verschillende pagina’s leiden.',
        ],
      },
      {
        heading: 'Schrijf voor de zichtbare tekst, niet alleen voor techniek',
        paragraphs: [
          'Verstop de echte betekenis niet uitsluitend in een title-attribuut of andere extra techniek. Zorg dat de zichtbare link- of knoptekst zelf bruikbaar is. Dat helpt bezoekers die de pagina lezen, scannen, voorlezen of met het toetsenbord bedienen.',
          'Is een pictogram de enige inhoud van een knop, dan heeft die knop een toegankelijke naam nodig. Staat er al zichtbare tekst naast het pictogram, voorkom dan dat dezelfde naam onnodig dubbel wordt voorgelezen. Het eerdere artikel over alt-tekst legt die keuze voor functionele afbeeldingen verder uit.',
        ],
      },
      {
        heading: 'Controleer de teksten los van het ontwerp',
        paragraphs: [
          'Maak een lijst van alle links en knoppen op de pagina en lees alleen die teksten. Kun je bij ieder item voorspellen waar je terechtkomt of welke actie begint? Pas algemene of misleidende woorden aan en test daarna de echte werking.',
        ],
        bullets: [
          'De tekst benoemt een bestemming of handeling.',
          'Een link heeft een echte, werkende bestemming.',
          'Een knop voert de beschreven actie uit.',
          'De formulering past bij de fase van de bezoeker.',
          'Dezelfde tekst leidt niet naar verschillende bestemmingen.',
          'De tekst blijft op mobiel leesbaar zonder betekenisvolle woorden weg te laten.',
          'Toetsenbord- en schermlezergebruik geven dezelfde verwachting als de zichtbare tekst.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Lees welke informatie op een dienstenpagina hoort', href: '/blog/welke-informatie-hoort-op-een-dienstenpagina' },
      { label: 'Lees wanneer een afbeelding alt-tekst nodig heeft', href: '/blog/wanneer-heeft-een-afbeelding-alt-tekst-nodig' },
    ],
  },
  {
    slug: 'wanneer-heeft-een-afbeelding-alt-tekst-nodig',
    status: 'published',
    title: 'Wanneer heeft een afbeelding alt-tekst nodig?',
    description: 'Bepaal per websiteafbeelding of de alt-tekst de inhoud, de actie of niets moet beschrijven, met voorbeelden voor foto\'s, iconen, logo\'s en grafieken.',
    excerpt: 'Goede alt-tekst beschrijft niet automatisch alles wat je ziet. De juiste keuze hangt af van wat de afbeelding op die plek toevoegt of doet.',
    category: 'Toegankelijkheid',
    primaryKeyword: 'wanneer heeft een afbeelding alt-tekst nodig',
    secondaryKeywords: ['alt-tekst schrijven', 'alt-tekst afbeelding', 'afbeeldingen toegankelijk maken'],
    searchIntent: 'Bepalen welke alt-tekst een websiteafbeelding nodig heeft',
    publishedAt: '2026-08-28',
    updatedAt: '2026-08-28',
    author: 'Jannik',
    reviewer: 'Jannik',
    readingTime: '6 minuten',
    sources: [
      'https://www.w3.org/WAI/tutorials/images/',
      'https://www.w3.org/WAI/tutorials/images/decision-tree/',
      'https://www.w3.org/WAI/tutorials/images/functional/',
      'https://www.w3.org/WAI/tutorials/images/complex/',
    ],
    sections: [
      {
        heading: 'Begin bij de taak van de afbeelding',
        paragraphs: [
          'Schrijf alt-tekst niet los van de pagina. Dezelfde foto kan op de ene plek belangrijke informatie geven en op een andere plek alleen sfeer toevoegen. Vraag daarom eerst wat een bezoeker mist wanneer de afbeelding niet zichtbaar is.',
          'W3C onderscheidt onder meer informatieve, decoratieve, functionele en complexe afbeeldingen. Die functie bepaalt of de alt-tekst de inhoud beschrijft, een actie benoemt of leeg blijft.',
        ],
      },
      {
        heading: 'Beschrijf bij een informatieve afbeelding wat ertoe doet',
        paragraphs: [
          'Een informatieve foto, illustratie of eenvoudig schema krijgt een korte beschrijving van de informatie die relevant is voor de pagina. Beschrijf dus niet ieder zichtbaar detail, maar wel wat de afbeelding aan de tekst toevoegt.',
          'Bij een projectfoto kan “Mobiele homepage met één blauwe aanvraagknop onder de introductie” nuttig zijn wanneer juist die opbouw wordt besproken. “Screenshot website” zegt dan te weinig. Formuleer de tekst zo dat hij de afbeelding op deze plek kan vervangen zonder de betekenis van de pagina te veranderen.',
        ],
      },
      {
        heading: 'Laat de alt-tekst leeg bij decoratie en herhaling',
        paragraphs: [
          'Een puur decoratieve afbeelding heeft geen inhoudelijke taak. Gebruik daarvoor een leeg alt-attribuut. Zo kan hulptechnologie de afbeelding overslaan zonder dat de afbeelding technisch ontbreekt.',
          'Hetzelfde geldt wanneer zichtbare tekst direct naast de afbeelding al precies dezelfde informatie geeft. Nogmaals dezelfde woorden laten voorlezen voegt dan niets toe. Laat het alt-attribuut wel aanwezig; leeg is een bewuste keuze en iets anders dan een ontbrekend attribuut.',
        ],
        bullets: [
          'Een achtergrondvorm die alleen kleur toevoegt.',
          'Een sfeerfoto zonder nieuwe informatie.',
          'Een pictogram naast tekst die dezelfde actie al volledig benoemt.',
          'Een afbeelding waarvan de inhoud direct ernaast als gewone tekst staat.',
        ],
      },
      {
        heading: 'Benoem bij een klikbare afbeelding de actie',
        paragraphs: [
          'Staat een afbeelding alleen in een link of knop, beschrijf dan het doel in plaats van het uiterlijk. “Zoeken” is duidelijker dan “vergrootglas” en “Naar de homepage” duidelijker dan “bedrijfslogo”.',
          'Staat naast het pictogram al een volledige knoptekst, dan kan het pictogram meestal een lege alt-tekst krijgen. De toegankelijke naam van de knop staat dan al in de gewone tekst en hoeft niet te worden herhaald.',
        ],
      },
      {
        heading: 'Zet tekst liever niet vast in een afbeelding',
        paragraphs: [
          'Gewone webtekst is beter aanpasbaar dan tekst die in een afbeelding is ingebakken. W3C adviseert afbeeldingen van tekst te vermijden, behalve in situaties zoals een logo. Moet de afbeelding toch woorden overbrengen die nergens anders staan, neem die woorden dan op in de alt-tekst.',
          'Controleer ook of een logo informatie toevoegt of een functie heeft. Een los logo kan de organisatienaam nodig hebben. Een logo dat als enige inhoud naar de homepage linkt, heeft een tekstalternatief nodig dat die bestemming duidelijk maakt.',
        ],
      },
      {
        heading: 'Geef een grafiek ook een volledige tekstuele uitleg',
        paragraphs: [
          'Een grafiek, infographic of uitgebreid diagram bevat vaak te veel informatie voor één korte alt-tekst. Geef de afbeelding een korte identificatie en zet de gegevens, conclusies of stappen ook als gewone tekst op de pagina.',
          'De tekstuele uitleg moet dezelfde inhoudelijke taak mogelijk maken. Alleen “grafiek van de resultaten” is niet genoeg wanneer de lezer juist waarden, verhoudingen of een proces uit de afbeelding nodig heeft.',
        ],
      },
      {
        heading: 'Controleer iedere afbeelding in haar context',
        paragraphs: [
          'Loop de pagina afbeelding voor afbeelding na. Kijk daarbij niet alleen of een alt-attribuut aanwezig is, maar vooral of de gekozen tekst past bij de taak van de afbeelding op die specifieke plek.',
        ],
        bullets: [
          'Voegt de afbeelding informatie toe? Beschrijf de relevante betekenis kort.',
          'Is de afbeelding decoratief of volledig redundant? Gebruik een leeg alt-attribuut.',
          'Is de afbeelding een link of knop? Benoem de actie of bestemming.',
          'Bevat de afbeelding tekst die nergens anders staat? Neem die woorden over.',
          'Is de afbeelding complex? Geef de volledige informatie ook als gewone tekst.',
          'Lees de pagina zonder afbeeldingen en controleer of de bedoeling behouden blijft.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Lees welke informatie op een dienstenpagina hoort', href: '/blog/welke-informatie-hoort-op-een-dienstenpagina' },
      { label: 'Lees welke velden een contactformulier nodig heeft', href: '/blog/welke-velden-heeft-een-contactformulier-nodig' },
    ],
  },
  {
    slug: 'welke-informatie-hoort-op-een-dienstenpagina',
    status: 'published',
    title: 'Wat zet je op een pagina voor je dienst?',
    description: 'Bouw een duidelijke dienstenpagina met een afgebakend aanbod, herkenbare situaties, een concrete werkwijze, controleerbaar bewijs en een passende vervolgstap.',
    excerpt: 'Een dienstenpagina helpt een bezoeker bepalen wat je precies doet, wanneer de dienst past en wat een logische volgende stap is. Deze opbouw houdt de uitleg concreet.',
    category: 'Website-inhoud',
    primaryKeyword: 'welke informatie hoort op een dienstenpagina',
    secondaryKeywords: ['dienstenpagina schrijven', 'inhoud dienstenpagina', 'opbouw dienstenpagina'],
    searchIntent: 'Bepalen welke informatie een zakelijke dienstenpagina nodig heeft',
    publishedAt: '2026-08-21',
    updatedAt: '2026-08-21',
    author: 'Jannik',
    reviewer: 'Jannik',
    readingTime: '6 minuten',
    sources: [
      'https://developers.google.com/search/docs/fundamentals/creating-helpful-content',
      'https://www.w3.org/WAI/tutorials/page-structure/headings/',
      'https://www.w3.org/WAI/tips/writing/',
    ],
    sections: [
      {
        heading: 'Begin met de situatie die je oplost',
        paragraphs: [
          'Open niet met een lange beschrijving van je bedrijf. Benoem eerst de dienst en de situatie waarin iemand die nodig kan hebben. Zo kan een bezoeker bepalen of de pagina over de eigen vraag gaat.',
          'Gebruik de woorden die klanten zelf gebruiken. “Hulp bij een arbeidsconflict” is bijvoorbeeld concreter dan “strategische ondersteuning voor mens en organisatie”. Leg vaktaal uit wanneer je die toch nodig hebt.',
        ],
      },
      {
        heading: 'Baken af wat wel en niet bij de dienst hoort',
        paragraphs: [
          'Beschrijf welke werkzaamheden binnen de dienst vallen en welk resultaat je oplevert, zonder een uitkomst te garanderen. Denk aan een advies, ontwerp, rapport, uitvoering of overdracht. Noem ook relevante grenzen, zodat een bezoeker geen andere dienstverlening verwacht dan je aanbiedt.',
          'Heb je meerdere diensten met een wezenlijk andere vraag of aanpak? Geef iedere dienst dan een eigen uitleg. Maak geen bijna gelijke pagina\'s waarin alleen een doelgroep of plaatsnaam verandert.',
        ],
        bullets: [
          'Welke concrete vraag pakt deze dienst aan?',
          'Welke werkzaamheden voer je uit?',
          'Wat ontvangt de klant aan het einde?',
          'Wat valt buiten deze dienst?',
        ],
      },
      {
        heading: 'Maak de werkwijze voorspelbaar',
        paragraphs: [
          'Zet de belangrijkste stappen in de volgorde waarin de klant ze ervaart. Benoem wat je eerst nodig hebt, wat jij daarna doet en wanneer de klant iets moet beoordelen of aanleveren.',
          'Schrijf alleen termijnen op die je kunt onderbouwen en leg voorwaarden direct uit. Een werkwijze van drie heldere stappen is nuttiger dan een precieze planning die niet voor iedere opdracht geldt.',
        ],
      },
      {
        heading: 'Beantwoord vragen die de keuze bepalen',
        paragraphs: [
          'Inventariseer welke informatie iemand nodig heeft voordat contact logisch voelt. Dat kan gaan over geschiktheid, voorbereiding, samenwerking, oplevering of nazorg. Geef het antwoord op de pagina in plaats van alleen de vraag in een lijst te herhalen.',
          'Google adviseert content te maken die een bedoeld publiek daadwerkelijk helpt en na het lezen genoeg informatie geeft om het doel te bereiken. Kies vragen daarom op basis van echte dienstverlening en niet alleen omdat een zoekterm vaak wordt gebruikt.',
        ],
      },
      {
        heading: 'Gebruik alleen bewijs dat controleerbaar is',
        paragraphs: [
          'Ondersteun je uitleg met echt werk, een relevante certificering, aantoonbare ervaring of een klantreactie waarvoor publicatietoestemming bestaat. Vermeld genoeg context om duidelijk te maken wat het bewijs laat zien.',
          'Heb je nog geen passend bewijs, laat het onderdeel dan weg. Een concrete uitleg van je proces is geloofwaardiger dan sterren, aantallen of resultaten zonder herleidbare bron.',
        ],
      },
      {
        heading: 'Geef iedere sectie een duidelijke kop',
        paragraphs: [
          'Verdeel langere uitleg in onderdelen met beschrijvende tussenkoppen. W3C legt uit dat koppen de inhoudsstructuur communiceren en door hulptechnologie kunnen worden gebruikt voor navigatie. Gebruik daarom echte kopniveaus in een logische volgorde, niet alleen vetgedrukte tekst.',
          'Maak ook link- en knopteksten betekenisvol. W3C adviseert dat de tekst het doel van de link beschrijft. “Vraag een kennismaking aan” vertelt meer dan “Klik hier”.',
        ],
      },
      {
        heading: 'Sluit af met een passende volgende stap',
        paragraphs: [
          'Kies een actie die past bij de hoeveelheid informatie die een bezoeker nu heeft. Bij een afgebakende dienst kan dat een aanvraag zijn. Bij maatwerk past een korte kennismaking of gerichte vraag vaak beter.',
          'Controleer de volledige pagina tenslotte op mobiel en desktop. Lees alleen de koppen om te zien of de hoofdlijn duidelijk blijft en test iedere link, knop en formulierstap zelf.',
        ],
        bullets: [
          'De titel benoemt de dienst of klantvraag.',
          'Omvang en grenzen van de dienst zijn concreet.',
          'De werkwijze staat in een logische volgorde.',
          'Claims en bewijs zijn herleidbaar.',
          'Koppen en links beschrijven hun doel.',
          'De vervolgstap past bij de dienst.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Lees hoeveel pagina\'s je zakelijke website nodig heeft', href: '/blog/hoeveel-paginas-heeft-een-zakelijke-website-nodig' },
      { label: 'Bekijk het websiteaanbod voor zzp', href: '/website-laten-maken-zzp' },
    ],
  },
  {
    slug: 'welke-velden-heeft-een-contactformulier-nodig',
    status: 'published',
    title: 'Welke velden heeft een contactformulier nodig?',
    description: 'Kies welke velden je contactformulier echt nodig heeft en maak duidelijk wat verplicht is, waarom je de informatie vraagt en wat er na verzenden gebeurt.',
    excerpt: 'Een bruikbaar contactformulier vraagt genoeg informatie om te kunnen reageren, maar niet meer dan daarvoor nodig is. Met deze aanpak kies je ieder veld bewust.',
    category: 'Formulieren',
    primaryKeyword: 'welke velden heeft een contactformulier nodig',
    secondaryKeywords: ['velden contactformulier', 'contactformulier maken', 'contactformulier website inhoud'],
    searchIntent: 'Bepalen welke velden een zakelijk contactformulier nodig heeft',
    publishedAt: '2026-08-14',
    updatedAt: '2026-08-14',
    author: 'Jannik',
    reviewer: 'Jannik',
    readingTime: '5 minuten',
    sources: [
      'https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:32016R0679',
      'https://www.w3.org/WAI/tutorials/forms/',
      'https://www.w3.org/WAI/tutorials/forms/labels/',
      'https://www.w3.org/WAI/tutorials/forms/validation/',
      'app/verwerkersovereenkomst/page.tsx',
    ],
    sections: [
      {
        heading: 'Begin bij wat je na de aanvraag moet doen',
        paragraphs: [
          'Schrijf eerst op welke informatie je nodig hebt om de vraag te begrijpen en via het gewenste kanaal te beantwoorden. Maak pas daarna het formulier. Zo krijgt ieder veld een duidelijke taak.',
          'Voor een algemene contactvraag zijn een naam, een e-mailadres en een open vraag vaak een bruikbare basis. Een telefoonnummer, bedrijfsnaam of voorkeursdatum voeg je alleen toe wanneer je die informatie in deze eerste stap werkelijk gebruikt.',
        ],
      },
      {
        heading: 'Vraag niet alvast alles voor een mogelijke opdracht',
        paragraphs: [
          'Artikel 5 van de Algemene verordening gegevensbescherming noemt gegevensminimalisatie als beginsel: persoonsgegevens moeten toereikend, relevant en beperkt zijn tot wat noodzakelijk is voor het doel van de verwerking.',
          'Een eerste contactformulier hoeft daarom niet automatisch alle gegevens voor een offerte, overeenkomst of factuur te verzamelen. Informatie die pas later nodig is, kun je ook later en in de juiste context vragen.',
        ],
        bullets: [
          'Vraag geen adres wanneer je alleen per e-mail reageert.',
          'Maak een telefoonnummer optioneel als bellen geen noodzakelijke vervolgstap is.',
          'Vraag geen bijzondere persoonsgegevens, BSN, medische gegevens of betaalgegevens via een standaardformulier.',
          'Leg kort uit waarvoor je de ingevulde gegevens gebruikt.',
        ],
      },
      {
        heading: 'Maak verplicht en optioneel zichtbaar',
        paragraphs: [
          'Een bezoeker moet voor het invullen kunnen zien welke velden verplicht zijn. Zet daarom bijvoorbeeld “verplicht” in het label of leg boven het formulier uit hoe verplichte velden zijn gemarkeerd.',
          'Gebruik bij ieder invoerveld een zichtbaar, beschrijvend label. W3C adviseert om labels technisch aan de juiste velden te koppelen, zodat ook hulptechnologie de relatie kan herkennen. Een placeholder is geen volwaardige vervanging voor zo\'n label.',
        ],
      },
      {
        heading: 'Geef ruimte voor de echte vraag',
        paragraphs: [
          'Keuzevelden kunnen helpen om aanvragen te ordenen, maar dwingen niet iedere vraag in vooraf bedachte categorieën. Voeg daarom een open tekstveld toe waarin iemand de situatie of vraag in eigen woorden kan beschrijven.',
          'Maak de instructie concreet. “Waar kunnen we mee helpen?” geeft meer richting dan “Bericht”. Vraag alleen om details die nodig zijn om een eerste inhoudelijke reactie te geven.',
        ],
      },
      {
        heading: 'Vertel wat er na verzenden gebeurt',
        paragraphs: [
          'Een duidelijke verzendknop beschrijft de actie, bijvoorbeeld “Stuur mijn vraag”. Laat na verzending zichtbaar weten of de aanvraag is ontvangen. Als iets ontbreekt of ongeldig is, benoem dan bij het betreffende veld wat de bezoeker moet aanpassen.',
          'W3C adviseert invoer te valideren en gebruikers begrijpelijke feedback te geven. Controleer de werking daarom niet alleen in de code, maar verstuur zelf een test op mobiel en desktop en controleer of de aanvraag op de afgesproken plek aankomt.',
        ],
      },
      {
        heading: 'Gebruik deze korte controlelijst',
        paragraphs: [
          'Loop het formulier veld voor veld na. Kun je niet uitleggen waarom je een gegeven nu nodig hebt, laat het dan weg of maak het optioneel.',
        ],
        bullets: [
          'Ieder veld ondersteunt de eerste reactie op de aanvraag.',
          'Verplichte en optionele velden zijn herkenbaar.',
          'Ieder veld heeft een zichtbaar en technisch gekoppeld label.',
          'De bezoeker weet waarvoor de gegevens worden gebruikt.',
          'Fouten en een geslaagde verzending worden duidelijk gemeld.',
          'De volledige route is getest op mobiel en desktop.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Lees hoe Landingsite.nl met gegevens omgaat', href: '/privacybeleid' },
      { label: 'Bekijk het websiteaanbod voor zzp', href: '/website-laten-maken-zzp' },
    ],
  },
  {
    slug: 'hoeveel-paginas-heeft-een-zakelijke-website-nodig',
    status: 'published',
    title: 'Hoeveel pagina\'s heeft een zakelijke website nodig?',
    description: 'Bepaal hoeveel pagina\'s je zakelijke website nodig heeft op basis van je aanbod, bezoekersvragen en gewenste contactroute.',
    excerpt: 'Een goede website heeft niet zoveel mogelijk pagina\'s nodig. De juiste omvang hangt af van je aanbod, het bewijs dat bezoekers zoeken en de route naar contact.',
    category: 'Website-opbouw',
    primaryKeyword: 'hoeveel pagina\'s heeft een zakelijke website nodig',
    secondaryKeywords: ['aantal pagina\'s website', 'landingspagina of website', 'opbouw zakelijke website'],
    searchIntent: 'Bepalen hoeveel pagina\'s een zakelijke website nodig heeft',
    publishedAt: '2026-08-07',
    updatedAt: '2026-08-07',
    author: 'Jannik',
    reviewer: 'Jannik',
    readingTime: '5 minuten',
    sources: ['config/commercial.ts', 'content/site.ts', 'data/portfolio.ts'],
    sections: [
      {
        heading: 'Begin bij het aantal beslissingen',
        paragraphs: [
          'Het aantal pagina\'s is geen kwaliteitsmaatstaf. Een bezoeker heeft vooral genoeg informatie nodig om te begrijpen wat je aanbiedt, of het bij de situatie past en hoe contact opnemen werkt.',
          'Breng daarom eerst de belangrijkste vragen en beslissingen in kaart. Informatie die bij dezelfde beslissing hoort, kan vaak op een pagina blijven. Onderwerpen met een eigen zoekvraag of een duidelijk andere doelgroep verdienen eerder een aparte pagina.',
        ],
      },
      {
        heading: 'Wanneer een landingspagina genoeg is',
        paragraphs: [
          'Een landingspagina past goed bij een duidelijk afgebakende dienst, campagne of actie. De bezoeker volgt dan een korte route van aanbod en uitleg naar bewijs, veelgestelde vragen en een aanvraag.',
          'Dat werkt vooral wanneer je doelgroep, aanbod en primaire actie hetzelfde blijven. Je voorkomt zo dat bezoekers tussen pagina\'s moeten zoeken voordat ze kunnen beslissen.',
        ],
        bullets: [
          'Je verkoopt een duidelijk afgebakende dienst of actie.',
          'De belangrijkste bezoekers hebben vergelijkbare vragen.',
          'Er is een primaire aanvraag- of contactroute.',
          'Je hebt geen uitgebreide kennisbank of afzonderlijke dienstenstructuur nodig.',
        ],
      },
      {
        heading: 'Wanneer meerdere pagina\'s duidelijker zijn',
        paragraphs: [
          'Meerdere pagina\'s worden nuttig wanneer diensten inhoudelijk verschillen, bezoekers andere informatie nodig hebben of onderwerpen ieder een eigen zoekintentie hebben. Een aparte diensten-, werkwijze- of contactpagina kan de inhoud dan beter ordenen.',
          'Maak alleen een pagina wanneer die zelfstandig waarde toevoegt. Een dunne pagina met bijna dezelfde tekst als een andere pagina helpt de bezoeker niet en maakt het beheer onnodig ingewikkeld.',
        ],
      },
      {
        heading: 'Een praktische basis voor een kleine bedrijfswebsite',
        paragraphs: [
          'Voor veel kleine dienstverleners is een compacte structuur voldoende. Denk aan een homepage, een of meer inhoudelijk verschillende dienstenpagina\'s, een pagina met werk of bewijs en een contactpagina.',
          'Dat is geen vaste regel. Een over-pagina is bijvoorbeeld alleen zinvol wanneer de persoon, ervaring of werkwijze belangrijk is voor de keuze van de klant. Combineer hem anders met de homepage.',
        ],
      },
      {
        heading: 'Kies de kleinste structuur die volledig is',
        paragraphs: [
          'Schrijf eerst op welke vragen een bezoeker moet kunnen beantwoorden. Groepeer die informatie vervolgens per onderwerp en controleer of iedere pagina een duidelijke taak heeft.',
          'Je kunt later altijd uitbreiden. Een overzichtelijke eerste versie met complete informatie is nuttiger dan een grote website met halfgevulde pagina\'s.',
        ],
        bullets: [
          'Wat bied je aan en voor wie?',
          'Welke informatie neemt twijfel weg?',
          'Welk bewijs mag je aantoonbaar gebruiken?',
          'Welke actie wil je per pagina uitlokken?',
          'Heeft ieder onderwerp echt een eigen pagina nodig?',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Bekijk wat is inbegrepen', href: '/#pakketten' },
      { label: 'Bekijk websites die al live staan', href: '/werk' },
    ],
  },
  {
    slug: 'wat-moet-er-bovenaan-je-website-staan',
    status: 'published',
    title: 'Wat moet er bovenaan je website staan?',
    description: 'Een praktische opbouw voor de bovenkant van een zakelijke website: aanbod, doelgroep, bewijs en een duidelijke volgende stap.',
    excerpt: 'De bovenkant van je website hoeft niet alles te vertellen. Hij moet vooral de juiste bezoeker snel laten begrijpen wat je aanbiedt en wat de volgende stap is.',
    category: 'Website-inhoud',
    primaryKeyword: 'wat moet er bovenaan een website staan',
    secondaryKeywords: ['inhoud bovenkant website', 'goede website hero', 'homepage tekst opbouw'],
    searchIntent: 'Begrijpen welke informatie bovenaan een zakelijke website hoort',
    publishedAt: '2026-08-11',
    updatedAt: '2026-08-11',
    author: 'Jannik',
    reviewer: 'Jannik',
    readingTime: '5 minuten',
    sources: ['content/site.ts', 'data/portfolio.ts', 'config/verified-claims.ts'],
    sections: [
      {
        heading: 'Begin met wat je daadwerkelijk aanbiedt',
        paragraphs: [
          'Een bezoeker moet niet eerst je bedrijfsverhaal lezen om te ontdekken wat je verkoopt. Zet je dienst, product of belangrijkste aanbod daarom in de hoofdkop of direct eronder.',
          'Een concrete zin werkt beter dan een brede belofte. Schrijf bijvoorbeeld dat je arbeidsrechtelijk advies geeft aan werkgevers, in plaats van alleen te zeggen dat je organisaties vooruithelpt.',
        ],
      },
      {
        heading: 'Maak duidelijk voor wie het bedoeld is',
        paragraphs: [
          'Noem de doelgroep wanneer je aanbod niet voor iedereen is. Dat helpt de juiste bezoeker zichzelf herkennen en voorkomt dat de tekst algemeen wordt.',
          'Je hoeft daarbij niet iedere mogelijke klant op te sommen. Kies de groep waarop je website en aanbod werkelijk zijn gericht.',
        ],
      },
      {
        heading: 'Kies één logische volgende stap',
        paragraphs: [
          'De belangrijkste knop bovenaan moet aansluiten op wat een bezoeker op dat moment kan beslissen. Voor een adviseur kan dat een kennismaking zijn. Voor een concrete dienst kan het een aanvraag of pakketkeuze zijn.',
          'Zet concurrerende acties niet allemaal even groot naast elkaar. Eén primaire actie geeft richting; een tweede, rustige link kan bezoekers helpen die eerst bewijs of voorbeelden willen zien.',
        ],
      },
      {
        heading: 'Plaats bewijs dicht bij de belofte',
        paragraphs: [
          'Een project, keurmerk, werkwijze of echte klantreview kan twijfel verminderen, maar alleen wanneer het bewijs controleerbaar en relevant is. Gebruik geen cijfers of sterren die je niet kunt onderbouwen.',
          'Heb je nog weinig reviews? Laat dan liever echt werk zien. Een live project zegt meer dan een algemene claim over kwaliteit.',
        ],
      },
      {
        heading: 'Controleer de mobiele versie als eerste',
        paragraphs: [
          'Op een klein scherm is weinig ruimte voor omwegen. Controleer daarom of kop, uitleg en primaire knop zonder onhandige afbrekingen zichtbaar blijven.',
        ],
        bullets: [
          'De kop benoemt het aanbod.',
          'De intro noemt de doelgroep en context.',
          'De primaire knop beschrijft een duidelijke actie.',
          'Bewijs is echt en leesbaar.',
          'De tekst blijft rustig op een mobiel scherm.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Bekijk live websitevoorbeelden', href: '/werk' },
      { label: 'Bekijk wat is inbegrepen', href: '/#pakketten' },
    ],
  },
]

function isPublicStatus(status: BlogPostStatus) {
  return status === 'approved' || status === 'published'
}

export function publishedBlogPosts(now = new Date()) {
  const today = now.toISOString().slice(0, 10)
  return blogPosts
    .filter((post) => isPublicStatus(post.status) && post.publishedAt <= today)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
}

export function publishedBlogPost(slug: string, now = new Date()) {
  return publishedBlogPosts(now).find((post) => post.slug === slug)
}

export function blogPostCanonical(post: BlogPost) {
  return `${baseUrl}/blog/${post.slug}`
}

export function formatBlogDate(value: string) {
  return new Intl.DateTimeFormat('nl-NL', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Amsterdam',
  }).format(new Date(`${value}T12:00:00+02:00`))
}
