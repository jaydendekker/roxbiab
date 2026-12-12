/**
 * VEELGESTELDE VRAGEN
 *
 * Elke vraag heeft een id (voor de link, bijvoorbeeld /veelgestelde-vragen/#annuleren),
 * de vraag zelf en het antwoord in één of meer alinea's.
 *
 * De antwoorden komen uit je eigen omschrijvingen en voorwaarden in Salonized.
 * Getallen zoals "24 uur" komen uit src/data/salon.ts.
 * Waar nog geen antwoord van jou is, staat een [INVULLEN]-markering.
 */
import { salon, behandelingen } from './salon';

const v = salon.voorwaarden;
const biab = behandelingen.find((g) => g.slug === 'biab-nagels');

/** Zoekt de prijs van een behandeling op, bijvoorbeeld "€ 65" of "vanaf € 45". */
function prijsVan(naam: string): string {
  const item = behandelingen.flatMap((g) => g.items).find((i) => i.naam === naam);
  if (!item) return '';
  const bedrag = '€ ' + (Number.isInteger(item.prijs) ? item.prijs : item.prijs.toFixed(2).replace('.', ','));
  return item.vanaf ? `vanaf ${bedrag}` : bedrag;
}

export type Vraag = {
  id: string;
  vraag: string;
  antwoord: string[];
  /** Een opsomming onder het antwoord. */
  lijst?: string[];
  /** Een laatste alinea, onder de opsomming. */
  slot?: string;
  /** Ontbreekt er nog een gegeven? Dan staat hier wat er ingevuld moet worden. */
  invullen?: string;
};

/** Een antwoord dat uit salon.ts komt. Is het veld leeg, dan komt er een [INVULLEN]-markering. */
const uitSalon = (waarde: string, wat: string) =>
  waarde ? { antwoord: [waarde] } : { antwoord: [] as string[], invullen: wat };

export const vraagGroepen: { naam: string; vragen: Vraag[] }[] = [
  {
    naam: 'Over BIAB en gellak',
    vragen: [
      {
        id: 'wat-is-biab',
        vraag: 'Wat is BIAB?',
        antwoord: [
          'BIAB staat voor Builder In A Bottle. Het is een versteviging van je natuurlijke nagel: een flexibel product dat je nagel ondersteunt en sterk houdt.',
          'Bij een BIAB-behandeling haal ik het oude product eraf, voer ik een manicure uit en plaats ik een nieuwe laag BIAB.',
        ],
      },
      {
        id: 'biab-of-gellak',
        vraag: 'Wat is het verschil tussen BIAB en gellak?',
        antwoord: [
          'Gellak geeft je nagels kleur. BIAB is een versteviging van je natuurlijke nagel.',
          'Wil je allebei? Bij BIAB + Gellak komt er een dun laagje BIAB op je nagel, met daaroverheen een gelkleur.',
        ],
      },
      {
        id: 'oud-product',
        vraag: 'Ik heb nog oud product op mijn nagels. Welke behandeling kies ik?',
        antwoord: [
          'Bij BIAB hoort het verwijderen van je oude BIAB al bij de behandeling. Je hoeft niets apart te boeken.',
          'Bij gellak kies je Gellak + verwijderen oude product. Gellak aanbrengen is alleen voor nagels waar geen product op zit.',
          'Wil je helemaal stoppen? Kies dan BIAB of Gellak compleet verwijderen incl. verzorging. Je nagels worden daarna verzorgd met olie en nagelverharder.',
        ],
      },
      {
        id: 'manicure-erbij',
        vraag: 'Moet ik een manicure apart boeken?',
        antwoord: [
          'Nee. Bij BIAB en gellak hoort een manicure, waarbij je nagelriemen worden behandeld. De losse manicure is voor nagels zonder product.',
        ],
      },
      {
        id: 'nailart',
        vraag: 'Wat kost nailart?',
        antwoord: [
          `Nailart kan bij BIAB. BIAB + Nailart kost ${prijsVan('BIAB + Nailart')}. BIAB + French kost ${prijsVan('BIAB + French')}.`,
          'Stuur voor je afspraak gerust een foto van de nailart die je wilt. Dan hoor je of het lukt.',
        ],
      },
      {
        id: 'hoe-lang-biab',
        vraag: 'Hoe lang blijft BIAB zitten?',
        antwoord: biab?.houdbaarheid ?? [],
      },
    ],
  },
  {
    naam: 'Nazorg',
    vragen: [
      {
        id: 'nazorg',
        vraag: 'Hoe verzorg ik mijn nagels na BIAB?',
        antwoord: biab?.nazorg ? [biab.nazorg.inleiding] : [],
        lijst: biab?.nazorg?.tips,
        slot: biab?.nazorg?.afsluiting,
      },
      {
        id: 'garantie',
        vraag: 'Er laat iets los. Wat nu?',
        antwoord: [
          `Op BIAB geldt ${v.garantieBiabWeken} week garantie als het product loslaat door het product zelf. Stuur direct een bericht. Dan kijk ik met je mee en herstel ik het als dat nodig is.`,
          'Wacht niet tot je volgende afspraak. Dan kan ik niet meer beoordelen wanneer of waardoor het is ontstaan. Herstel of een vergoeding is dan niet meer mogelijk.',
        ],
      },
    ],
  },
  {
    naam: 'Afspraak en annuleren',
    vragen: [
      {
        id: 'afspraak-maken',
        vraag: 'Hoe maak ik een afspraak?',
        antwoord: [
          'Je boekt online, op elk moment van de dag. Je kiest een behandeling en een tijd. Lukt het niet? Stuur dan een bericht of bel.',
        ],
      },
      {
        id: 'annuleren',
        vraag: 'Kan ik mijn afspraak annuleren of verzetten?',
        antwoord: [
          `Ja. Tot ${v.kosteloosAnnulerenTotUur} uur voor je afspraak kan dat kosteloos. Zeg je later af? Dan kan ${v.teLaatAnnulerenProcent}% van de behandeling in rekening worden gebracht.`,
          `Kom je niet opdagen zonder bericht? Dan wordt ${v.nietGekomenProcent}% van de behandeling in rekening gebracht.`,
          'De reden: elke afspraak is speciaal voor jou gereserveerd. Een plek die op het laatste moment vrijkomt, is vaak niet meer te vullen. Dank voor je begrip.',
        ],
      },
      {
        id: 'te-laat',
        vraag: 'Wat als ik te laat ben?',
        antwoord: [
          `Laat het even weten. Ben je ongeveer ${v.teLaatMinuten} minuten te laat, dan blijft er minder tijd over voor je behandeling. We kijken samen wat er nog kan. Is er te weinig tijd, dan kan de afspraak worden verplaatst of geannuleerd.`,
        ],
      },
      {
        id: 'afspraak-verplaatst',
        vraag: 'Kan de studio mijn afspraak verplaatsen?',
        antwoord: [
          'Dat gebeurt alleen bij iets onverwachts, zoals ziekte. Je hoort het dan zo snel mogelijk en we verplaatsen de afspraak kosteloos naar een nieuw moment.',
        ],
      },
      {
        id: 'betalen',
        vraag: 'Hoe kan ik betalen?',
        ...uitSalon(salon.betalen, 'hoe kan een klant betalen (pin, contant, betaalverzoek)?'),
      },
      {
        id: 'parkeren',
        vraag: 'Waar kan ik parkeren en waar bel ik aan?',
        antwoord: [salon.parkeren, salon.ingang].filter(Boolean),
      },
    ],
  },
];
