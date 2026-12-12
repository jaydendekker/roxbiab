// Controleert de gebouwde site in dist/.  Gebruik:  npm run controle
//   - title (max. 60 tekens) en meta description (max. 155 tekens), allebei uniek
//   - precies één H1 per pagina, canonical aanwezig
//   - minimaal 300 woorden op elke behandelpagina
//   - alle interne links en afbeeldingen bestaan
//   - JSON-LD is geldige JSON en bevat de verplichte velden
//   - afbeeldingen hebben alt, width en height
//   - welke [INVULLEN]-markeringen staan er nog?
import { readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';

const DIST = 'dist';
const fouten = [];
const meldingen = [];

async function htmlBestanden(map) {
  const uit = [];
  for (const naam of await readdir(map)) {
    const pad = join(map, naam);
    if ((await stat(pad)).isDirectory()) uit.push(...(await htmlBestanden(pad)));
    else if (naam.endsWith('.html')) uit.push(pad);
  }
  return uit;
}
const bestaat = async (pad) => stat(pad).then(() => true, () => false);
const tekst = (html) =>
  html
    .replace(/<(script|style|noscript)[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const titels = new Map();
const omschrijvingen = new Map();
const invullen = new Map();
const rijen = [];

// Pagina's uit test-paginas/ (alleen op het testadres) tellen niet mee.
const TESTPAGINAS = ['lettertypes'];
for (const bestand of (await htmlBestanden(DIST)).sort()) {
  if (TESTPAGINAS.some((map) => bestand.startsWith(join(DIST, map)))) continue;
  const html = await readFile(bestand, 'utf8');
  const url = '/' + bestand.slice(DIST.length + 1).replace(/index\.html$/, '');
  const fout = (m) => fouten.push(`${url}: ${m}`);

  const titel = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  const omschrijving = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  const main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? '';
  const woorden = tekst(main).split(' ').filter(Boolean).length;

  if (!titel) fout('geen <title>');
  if (titel.length > 60) fout(`title is ${titel.length} tekens (max. 60)`);
  if (!omschrijving) fout('geen meta description');
  if (omschrijving.length > 155) fout(`description is ${omschrijving.length} tekens (max. 155)`);
  if (h1 !== 1) fout(`${h1} H1-koppen (moet 1 zijn)`);
  if (!/<html lang="nl"/.test(html)) fout('lang="nl" ontbreekt');
  if (!/<link rel="canonical" href="https?:\/\/[^"]+"/.test(html)) fout('canonical ontbreekt');
  if (!/property="og:image"/.test(html)) fout('Open Graph-afbeelding ontbreekt');
  if (titels.has(titel)) fout(`zelfde title als ${titels.get(titel)}`);
  if (omschrijvingen.has(omschrijving)) fout(`zelfde description als ${omschrijvingen.get(omschrijving)}`);
  titels.set(titel, url);
  omschrijvingen.set(omschrijving, url);
  if (/^\/behandelingen\/[^/]+\/$/.test(url) && woorden < 300) fout(`maar ${woorden} woorden (min. 300)`);

  // Interne links en bestanden
  for (const [, href] of html.matchAll(/(?:href|src)="(\/[^"#?]*)[^"]*"/g)) {
    const doel = join(DIST, decodeURIComponent(href));
    const ok = href.endsWith('/') ? await bestaat(join(doel, 'index.html')) : await bestaat(doel);
    if (!ok) fout(`link naar ${href} bestaat niet`);
    else if (!href.endsWith('/') && !/\.[a-z0-9]+$/i.test(href)) fout(`link ${href} mist de schuine streep aan het eind`);
  }
  for (const [, srcset] of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const deel of srcset.split(',')) {
      const src = deel.trim().split(' ')[0];
      if (src.startsWith('/') && !(await bestaat(join(DIST, src)))) fout(`afbeelding ${src} bestaat niet`);
    }
  }
  // Afbeeldingen
  for (const [img] of html.matchAll(/<img[^>]*>/g)) {
    if (!/\salt="/.test(img)) fout('afbeelding zonder alt');
    if (!/\swidth="/.test(img) || !/\sheight="/.test(img)) fout('afbeelding zonder width/height');
  }
  // JSON-LD
  const types = [];
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(json);
      types.push(data['@type']);
      if (data['@type'] === 'NailSalon') {
        for (const veld of ['name', 'address', 'geo', 'telephone', 'openingHoursSpecification', 'priceRange', 'image', 'sameAs', 'hasOfferCatalog', 'potentialAction']) {
          if (data[veld] == null || (Array.isArray(data[veld]) && data[veld].length === 0)) fout(`JSON-LD NailSalon mist "${veld}"`);
        }
        if (JSON.stringify(data).match(/aggregateRating|"review"/i)) fout('JSON-LD bevat review- of sterrenmarkup');
      }
    } catch (e) {
      fout('JSON-LD is geen geldige JSON: ' + e.message);
    }
  }
  if (!types.includes('NailSalon')) fout('JSON-LD NailSalon ontbreekt');
  if (url !== '/' && url !== '/404.html' && !types.includes('BreadcrumbList')) fout('JSON-LD BreadcrumbList ontbreekt');

  for (const [, wat] of main.matchAll(/\[INVULLEN: ([^\]]+)\]/g)) {
    invullen.set(wat, [...(invullen.get(wat) ?? []), url]);
  }
  rijen.push({ pagina: url, title: titel.length, description: omschrijving.length, h1, woorden, 'json-ld': types.join(', ') });
}

const voet = (await readFile(join(DIST, 'index.html'), 'utf8')).match(/<footer[\s\S]*<\/footer>/)?.[0] ?? '';
for (const [, wat] of voet.matchAll(/\[INVULLEN: ([^\]]+)\]/g)) invullen.set(wat, ['voettekst (elke pagina)']);

if (/domeinnaam-invullen\.example/.test(await readFile(join(DIST, 'sitemap.xml'), 'utf8'))) {
  meldingen.push('Het webadres is nog niet ingevuld ("website" in src/data/salon.ts).');
}

console.table(rijen);
if (invullen.size) {
  console.log('\nNog in te vullen:');
  for (const [wat, waar] of invullen) console.log(`  - ${wat}  (${[...new Set(waar)].join(', ')})`);
}
for (const m of meldingen) console.log('\nLET OP: ' + m);
if (fouten.length) {
  console.log(`\n${fouten.length} fout(en):`);
  for (const f of fouten) console.log('  x ' + f);
  process.exit(1);
}
console.log('\nGeen fouten gevonden.');
