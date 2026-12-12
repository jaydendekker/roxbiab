/**
 * ALLE GEGEVENS VAN DE SALON STAAN IN DIT BESTAND.
 *
 * Pas je hier iets aan (prijs, openingstijd, telefoonnummer), dan verandert het
 * overal op de website: in de teksten, de prijslijsten, de voettekst én in de
 * gegevens voor Google (JSON-LD).
 *
 * Laat je een veld leeg (''), dan staat er op de site een opvallende
 * [INVULLEN]-markering, zodat je ziet wat nog ontbreekt.
 *
 * Let op: naam, adres en telefoon moeten exact gelijk zijn aan je
 * Google Bedrijfsprofiel.
 */

export const salon = {
  naam: 'Roxbiab',
  ondertitel: 'BIAB studio',
  omschrijving:
    'Nagelstudio in Haarlem, gespecialiseerd in BIAB en gellak. Bekijk de prijzen en boek direct online.',

  /** Het webadres mét https://, zonder schuine streep aan het eind. Bijvoorbeeld 'https://www.roxbiab.nl' */
  website: 'https://www.roxbiab.nl',

  adres: {
    straat: 'Wateringweg 30',
    postcode: '2031 EJ',
    plaats: 'Haarlem',
    provincie: 'Noord-Holland',
    land: 'NL',
  },

  /** Coördinaten van Wateringweg 30 (bron: OpenStreetMap). Nodig voor de kaart en voor Google. */
  geo: { lat: 52.3975517, lon: 4.660192 },

  telefoon: {
    /** Zoals het nummer op de site staat. */
    weergave: '06 12 42 30 84',
    /** Internationaal, zonder spaties. Wordt gebruikt voor de belknop. */
    internationaal: '+31612423084',
  },
  /** WhatsApp-nummer: landcode + nummer, zonder + en zonder spaties. Leeg = geen WhatsApp-knop. */
  whatsapp: '31612423084',
  email: 'info@roxbiab.nl',

  instagram: 'https://www.instagram.com/roxbiab',
  boekingspagina: 'https://roxbiab.salonized.com',
  beoordelingen: 'https://roxbiab.salonized.com/reviews',

  kvk: '98679074',
  btw: 'NL005347046B08',

  /** Naam van de eigenaresse, voor de Over-pagina en de privacyverklaring. */
  eigenaresse: '', // [INVULLEN]

  /** Openingstijden. Gesloten = open en dicht allebei ''. */
  openingstijden: [
    { dag: 'Maandag', open: '10:00', dicht: '18:00' },
    { dag: 'Dinsdag', open: '10:00', dicht: '18:00' },
    { dag: 'Woensdag', open: '08:00', dicht: '16:00' },
    { dag: 'Donderdag', open: '08:00', dicht: '16:00' },
    { dag: 'Vrijdag', open: '', dicht: '' },
    { dag: 'Zaterdag', open: '', dicht: '' },
    { dag: 'Zondag', open: '', dicht: '' },
  ],

  /** Annuleren en garantie, overgenomen uit je voorwaarden op Salonized. */
  voorwaarden: {
    kosteloosAnnulerenTotUur: 24,
    teLaatAnnulerenProcent: 50,
    nietGekomenProcent: 100,
    teLaatMinuten: 15,
    garantieBiabWeken: 1,
  },

  /** Parkeren bij de salon. Leeg = [INVULLEN]-markering op de contactpagina. */
  parkeren: 'Je kunt gratis parkeren voor de deur.',
  /** Waar is de ingang, waar bel je aan? Leeg = [INVULLEN]-markering. */
  ingang:
    'Naast de deur hangt een groot bord van Nime Beauty. Daar bel je aan. Dan kom ik naar beneden en doe ik de deur open.',
  /** Hoe kan een klant betalen (pin, contant, tikkie)? Leeg = [INVULLEN]-markering. */
  betalen:
    'Betalen gaat via een Tikkie. Je scant een QR-code en komt dan bij de betaallink.',
  /** Met welke merken werk je? Leeg = [INVULLEN]-markering. */
  producten:
    'Ik werk met The GelBottle Inc., het merk dat de originele BIAB (Builder In A Bottle) heeft ontwikkeld. Ik kies bewust voor dit merk vanwege de kwaliteit, de fijne producten en de mooie kleuren.',
  /** Hoe zorg je voor hygiëne (gereedschap, vijlen, werkplek)? Leeg = [INVULLEN]-markering. */
  hygiene:
    'Na elke behandeling reinig ik mijn manicurebitjes in de ultrasone reiniger van Promed. De trillingen in het water maken vuil en productresten los, ook op moeilijk bereikbare plekjes. Ik werk met handschoenen en maak tussen elke behandeling de tafel en de lampen schoon.',
  /** Bij welk bedrijf staat de website (hosting)? Nodig voor de privacyverklaring. */
  hosting: 'Netlify', // pas dit aan als de site ergens anders komt te staan
  /** Hoe lang bewaar je klantgegevens? Deze zin staat in de privacyverklaring. */
  bewaartermijn:
    'Je klantgegevens blijven in het klantenbestand staan, totdat je vraagt om ze te verwijderen.',

  /** Lopen en fietsen vanaf station Haarlem (berekend met OpenStreetMap). */
  route: {
    lopenKm: '2,5',
    lopenMinuten: 30,
    fietsenMinuten: 12,
  },
};

/**
 * BEHANDELINGEN EN PRIJZEN
 *
 * Elke groep krijgt een eigen pagina: /behandelingen/<slug>/
 * De lange tekst van die pagina staat in src/content/behandelingen/<slug>.md
 *
 * prijs   = bedrag in euro's (50 of 37.5)
 * minuten = duur van de behandeling
 * uitleg  = wat er bij de behandeling hoort. Overgenomen uit je eigen
 *           omschrijvingen in Salonized. Pas je die daar aan, pas ze dan ook hier aan.
 * vanaf   = true als de prijs kan verschillen. Er staat dan "vanaf" voor de prijs.
 */
export type Behandeling = { naam: string; prijs: number; minuten: number; uitleg: string; vanaf?: boolean };

export const behandelingen: {
  slug: string;
  naam: string;
  kort: string;
  foto: string;
  fotoAlt: string;
  items: Behandeling[];
  /** Foto die getoond wordt zolang "foto" nog niet in src/assets/fotos staat, met zijn eigen alt-tekst. */
  fotoReserve?: string;
  fotoReserveAlt?: string;
  /** Hoe lang blijft het zitten? Eén tekst per alinea. Weglaten = geen kopje op de pagina. */
  houdbaarheid?: string[];
  /** Nazorg: een inleiding, de tips en een afsluiting. Weglaten = geen kopje op de pagina. */
  nazorg?: { inleiding: string; tips: string[]; afsluiting: string };
}[] = [
  {
    slug: 'biab-nagels',
    naam: 'BIAB',
    kort: 'Bij een BIAB-behandeling haal ik het oude product eraf, voer ik een manicure uit en plaats ik een nieuwe laag BIAB.',
    foto: 'biab-roze-kort.jpg',
    fotoAlt: 'Korte, zachtroze nagels met hoogglans, gezet bij Roxbiab in Haarlem',
    houdbaarheid: [
      'BIAB blijft gemiddeld 3 tot 4 weken mooi zitten. Dat hangt af van hoe snel je nagels groeien en hoe je met je nagels omgaat.',
      'Voor sterke, gezonde nagels adviseer ik om elke 3 à 4 weken een nieuwe afspraak te plannen. Wacht liever niet langer. Door de groei verschuift het zwaartepunt van je nagel. Daardoor neemt de kans op breken, lifting en beschadiging toe.',
    ],
    nazorg: {
      inleiding: 'Zo blijft je BIAB zo lang mogelijk mooi en blijven je natuurlijke nagels gezond:',
      tips: [
        'Gebruik elke dag nagelriemolie. Zo blijven je nagels en nagelriemen gehydrateerd.',
        'Gebruik je nagels niet als gereedschap, bijvoorbeeld om blikjes te openen of iets los te krabben.',
        'Pulk niet aan je BIAB en haal hem er niet zelf af.',
        'Draag handschoenen bij lang contact met water, schoonmaakmiddelen of andere chemicaliën.',
        'Houd je nagels schoon en droog.',
        'Kom elke 3 à 4 weken terug voor een nieuwe behandeling. Zo blijven je nagels mooi en in balans.',
      ],
      afsluiting:
        'Laat er iets los of raakt je nagel beschadigd? Neem dan contact met me op. Probeer het niet zelf te repareren.',
    },
    items: [
      {
        naam: 'BIAB',
        prijs: 50,
        minuten: 65,
        uitleg:
          'Ik haal je oude BIAB eraf, doe een manicure (nagelriemen behandelen) en zet nieuwe BIAB. Heb je nog geen BIAB? Kies dan ook deze behandeling.',
      },
      {
        naam: 'BIAB + Gellak',
        prijs: 55,
        minuten: 75,
        uitleg:
          'Ik verwijder het oude product, doe een manicure (nagelriemen behandelen) en zet een dun laagje BIAB met daaroverheen een gelkleur. Heb je nog geen product op je nagels? Kies dan ook deze behandeling.',
      },
      {
        naam: 'BIAB + French',
        prijs: 65,
        minuten: 90,
        uitleg:
          'Ik haal je oude BIAB eraf, zet nieuwe en doe een manicure. Als afwerking krijg je een french naar keuze. Heb je nog geen BIAB? Boek dan ook deze behandeling.',
      },
      {
        naam: 'BIAB + Nailart',
        prijs: 65,
        minuten: 90,
        uitleg:
          'Ik haal je oude BIAB eraf en zet nieuwe. Daarna maken we de nailart die je kiest. Stuur me voor je afspraak gerust een foto van wat je wilt. Dan kijk ik of het lukt.',
      },
      {
        naam: 'BIAB compleet verwijderen incl. verzorging',
        prijs: 15,
        minuten: 30,
        uitleg:
          'Ik verwijder je BIAB helemaal en doe een manicure om je nagels netjes te maken. Daarna verzorg ik ze met olie en nagelverharder.',
      },
    ],
  },
  {
    slug: 'gellak',
    naam: 'Gellak',
    kort: 'Bij een gellakbehandeling voer ik een manicure uit en plaats ik gellak op je nagels.',
    foto: 'gellak.jpg',
    fotoAlt: 'Nagels met gellak, gezet bij Roxbiab in Haarlem',
    fotoReserve: 'nailart-groen-madeliefjes.jpg',
    fotoReserveAlt: 'Ovale nagels in pastelgroen met witte madeliefjes, gezet bij Roxbiab in Haarlem',
    items: [
      {
        naam: 'Gellak aanbrengen',
        prijs: 30,
        minuten: 45,
        uitleg:
          'Ik zet gellak op je nagels en doe een manicure (nagelriemen behandelen). Kies deze behandeling als er géén product op je nagels zit.',
      },
      {
        naam: 'Gellak + verwijderen oude product',
        prijs: 40,
        minuten: 60,
        uitleg:
          'Ik verwijder je oude gellak, doe een manicure (nagelriemen behandelen) en zet nieuwe gellak op je nagels.',
      },
      {
        naam: 'Gellak compleet verwijderen incl. verzorging',
        prijs: 15,
        minuten: 30,
        uitleg:
          'Ik verwijder je gellak helemaal, doe een manicure (nagelriemen behandelen) en verzorg je nagels met olie en nagelverharder.',
      },
    ],
  },
  {
    slug: 'manicure',
    naam: 'Manicure',
    kort: 'Je nagels in vorm en je nagelriemen verzorgd. Voor nagels zonder product.',
    foto: 'manicure.jpg',
    fotoAlt: 'Verzorgde natuurlijke nagels na een manicure bij Roxbiab in Haarlem',
    fotoReserve: 'biab-roze-vierkant.jpg',
    fotoReserveAlt: 'Hand met verzorgde, egaal roze nagels, gezet bij Roxbiab in Haarlem',
    items: [
      {
        naam: 'Manicure',
        prijs: 30,
        minuten: 30,
        uitleg:
          'Kies deze behandeling als je geen product op je nagels hebt. Ik vijl je nagels in vorm en doe een manicure. Als je wilt, lak ik er een nagelverharder op. Tot slot krijg je een olie om je nagels goed te verzorgen.',
      },
    ],
  },
];

/** Deze drie staan bovenaan op de homepage. Gebruik exact de naam uit de lijst hierboven. */
export const uitgelicht = ['BIAB', 'BIAB + Gellak', 'Gellak aanbrengen'];

/**
 * VASTE FOTO'S
 * De bestanden staan in src/assets/fotos/. Bestaat een bestand nog niet, dan
 * toont de site de reservefoto (een foto die er al is). Zet je de echte foto
 * met de juiste naam in de map, dan neemt die het vanzelf over. Zie FOTOS.md.
 */
export const fotos = {
  hero: { bestand: 'biab-melkroze-kort.jpg', alt: 'Hand met korte, melkroze BIAB-nagels, gezet bij Roxbiab in Haarlem' },
  salon: {
    bestand: 'salon.jpg',
    alt: 'De behandelplek van nagelstudio Roxbiab in Haarlem',
    reserve: 'nailart-lichtblauw-bloemen.jpg',
    reserveAlt: 'Twee handen met korte, lichtblauwe nagels met gele bloemetjes',
  },
  portret: {
    bestand: 'portret.jpg',
    alt: 'De eigenaresse van Roxbiab aan het werk',
    reserve: 'french-zwart-stippen.jpg',
    reserveAlt: 'Een hand met een zwarte handschoen houdt een hand vast met amandelvormige nagels met zwarte french tip',
  },
  ingang: {
    bestand: 'ingang.jpg',
    alt: 'De ingang van Roxbiab aan de Wateringweg 30 in Haarlem',
    reserve: 'nailart-bruin-schildpad.jpg',
    reserveAlt: 'Amandelvormige nagels in donkerbruin met schildpadmotief',
  },
};

/**
 * GALERIJ
 * Zet een nieuwe foto in src/assets/fotos/ en voeg hier een regel toe.
 * groep = één van de id's uit galerijGroepen.
 */
export const galerijGroepen = [
  { id: 'biab', naam: 'BIAB naturel' },
  { id: 'french', naam: 'French' },
  { id: 'nailart', naam: 'Nailart' },
];

export const galerij = [
  { bestand: 'biab-melkroze-kort.jpg', groep: 'biab', alt: 'Korte, melkroze nagels met hoogglans' },
  { bestand: 'french-wit-hartjes.jpg', groep: 'french', alt: 'Korte nagels met witte french tip en witte hartjes' },
  { bestand: 'biab-roze-kort.jpg', groep: 'biab', alt: 'Korte, ronde nagels in zachtroze' },
  { bestand: 'nailart-bruin-schildpad.jpg', groep: 'nailart', alt: 'Amandelvormige nagels in donkerbruin met schildpadmotief' },
  { bestand: 'biab-nude-amandel.jpg', groep: 'biab', alt: 'Amandelvormige nagels in nude roze' },
  { bestand: 'french-zwart-stippen.jpg', groep: 'french', alt: 'Amandelvormige nagels met zwarte french tip en stippen' },
  { bestand: 'biab-roze-vierkant.jpg', groep: 'biab', alt: 'Vierkante nagels in egaal roze' },
  { bestand: 'nailart-groen-madeliefjes.jpg', groep: 'nailart', alt: 'Ovale nagels in pastelgroen met witte madeliefjes' },
  { bestand: 'nailart-lichtblauw-bloemen.jpg', groep: 'nailart', alt: 'Korte nagels in lichtblauw met gele bloemetjes' },
];
