# Handleiding website Roxbiab

De website van Roxbiab, nagelstudio in Haarlem. Gebouwd met [Astro](https://astro.build) en Tailwind CSS. De site is volledig statisch: na het bouwen bestaat hij uit gewone HTML-bestanden die op elke hosting werken.

- [Wat staat waar?](#wat-staat-waar)
- [De site op je eigen computer bekijken](#de-site-op-je-eigen-computer-bekijken)
- [Gegevens, prijzen en openingstijden wijzigen](#gegevens-prijzen-en-openingstijden-wijzigen)
- [Teksten wijzigen](#teksten-wijzigen)
- [Foto's wijzigen](#fotos-wijzigen)
- [De boekwidget en de beoordelingen](#de-boekwidget-en-de-beoordelingen)
- [Controleren](#controleren)
- [Publiceren](#publiceren)
- [Na het publiceren](#na-het-publiceren)
- [Nog te doen](#nog-te-doen)

## Wat staat waar?

| Wat | Waar |
|---|---|
| **Alle gegevens, behandelingen en prijzen** | `src/data/salon.ts` |
| Veelgestelde vragen | `src/data/vragen.ts` |
| Lange teksten van de behandelpagina's | `src/content/behandelingen/*.md` |
| Teksten van de andere pagina's | `src/pages/*.astro` |
| Foto's | `src/assets/fotos/` (zie [FOTOS.md](FOTOS.md)) |
| Kleuren en lettertypen | `src/styles/global.css` (bovenaan). Koppen staan in Fraunces, leestekst in Inter; de bestanden staan in `src/assets/fonts/`. |
| Kop, voet en losse onderdelen | `src/components/` |

## De site op je eigen computer bekijken

Je hebt [Node.js](https://nodejs.org) versie 22 of hoger nodig. Open daarna een terminal in deze map.

Eén keer, om alles te installeren:

```bash
npm install
```

De site starten:

```bash
npm run dev
```

Open daarna **http://127.0.0.1:4321** in je browser. Elke wijziging die je opslaat, zie je meteen.

> Gebruik `127.0.0.1` en niet `localhost`. Op het adres `localhost` laadt de boekwidget van Salonized niet. Dat ligt aan Salonized, niet aan de site.

## Gegevens, prijzen en openingstijden wijzigen

Alles staat in **`src/data/salon.ts`**. Een wijziging daar werkt overal door: in de teksten, de prijslijsten, de voettekst en de gegevens voor Google.

**Een prijs aanpassen**

```ts
{ naam: 'BIAB', prijs: 50, minuten: 65 },
```

Verander `50` in de nieuwe prijs. Een prijs met centen schrijf je met een punt: `37.5`.

**Een behandeling toevoegen**: zet een nieuwe regel in de lijst `items` van de juiste groep.

**Een hele groep toevoegen** (bijvoorbeeld Pedicure): kopieer een groep in `behandelingen`, geef hem een eigen `slug` en maak een tekstbestand met dezelfde naam in `src/content/behandelingen/`, bijvoorbeeld `pedicure.md`. De pagina `/behandelingen/pedicure/` ontstaat vanzelf.

**Openingstijden**: pas `open` en `dicht` aan. Gesloten is twee keer `''`.

**Houdbaarheid en nazorg** staan per groep in `salon.ts`, onder `houdbaarheid` en `nazorg`. Ze verschijnen op de behandelpagina en bij de veelgestelde vragen. Laat je ze weg, dan staat het kopje er niet.

**Ontbrekende gegevens**: laat je een veld leeg (`''`), dan staat er op de site een gele markering **[INVULLEN: …]**. Zodra je het veld invult, verdwijnt die.

> Naam, adres en telefoonnummer moeten **exact gelijk** zijn aan je Google Bedrijfsprofiel. Pas je het ene aan, pas dan ook het andere aan.

Prijzen, tijden en de uitleg per behandeling staan ook in Salonized. De website haalt ze daar niet automatisch op. **Wijzig je iets in Salonized, wijzig het dan ook in `salon.ts`.**

Bij elke behandeling hoort een `uitleg`: wat er bij de behandeling hoort. Kan de prijs van een behandeling verschillen? Zet dan `vanaf: true` bij die behandeling. Er komt dan "vanaf" voor de prijs te staan.

## Teksten wijzigen

- **Behandelpagina's** (BIAB, Gellak, Manicure): `src/content/behandelingen/`. Dit is Markdown: `## Kopje`, een lege regel tussen alinea's, `-` voor een opsomming. Bovenaan elk bestand staan de titel en omschrijving voor Google (`titel` maximaal 60 tekens, `omschrijving` maximaal 155).
- **Veelgestelde vragen**: `src/data/vragen.ts`.
- **Home, Over, Contact, Privacy, Afspraak maken**: de bestanden in `src/pages/`. Pas alleen de gewone tekst aan en laat de code eromheen staan.
- **Het verhaal op de Over-pagina**: staat in `src/pages/over.astro` onder "Het verhaal". Elke alinea staat tussen `<p>` en `</p>`.

Houd op elke behandelpagina minimaal 300 woorden aan. `npm run controle` telt ze voor je.

## Foto's wijzigen

Zie **[FOTOS.md](FOTOS.md)**. Kort: zet het bestand met de juiste naam in `src/assets/fotos/`.

## De boekwidget en de beoordelingen

- **Boeken** staat op `/afspraak-maken/` (`src/pages/afspraak-maken.astro`). De code is die van Salonized. Alleen `data-color` is aangepast, van `#f9dcd9` naar `#5b382c`. Met het lichte roze stond er witte tekst op roze knoppen en was de widget niet leesbaar.
- **Reviews** staan op de homepage (een deel van de lijst, met een knop voor meer) en op een eigen pagina, `/reviews/`, met een link in het menu. Het onderdeel is `src/components/Reviews.astro`. Het script van Salonized wordt pas geladen als de bezoeker in de buurt van de reviews komt.
- De sterren in de beoordelingen zijn lichtroze. Die kleur komt uit Salonized zelf. Je past hem aan in Salonized, bij de instellingen van je boekingspagina.

## Controleren

```bash
npm run build
npm run controle
```

`npm run build` bouwt de site in de map `dist/`. `npm run controle` kijkt daarna of alles klopt: titels, omschrijvingen, één H1 per pagina, het aantal woorden op de behandelpagina's, alle links en afbeeldingen, en de gegevens voor Google. Je krijgt ook een lijst van alles wat nog **[INVULLEN]** is.

De gebouwde site bekijken:

```bash
npm run preview
```

## Publiceren

### Stap 1: vul het webadres in

Zet je domeinnaam in `src/data/salon.ts`:

```ts
website: 'https://www.jouwdomein.nl',
```

Zonder dit staan er verkeerde adressen in de sitemap en in de gegevens voor Google. Kies één vaste vorm (met of zonder `www`) en laat de andere daarnaar doorverwijzen.

### Stap 2: bouw de site

```bash
npm run build
npm run controle
```

De complete website staat nu in de map **`dist/`**.

### Stap 3: zet hem online

Je domeinnaam staat bij TransIP. Er zijn twee manieren.

**A. Je hebt ook webhosting bij TransIP**

1. Log in bij TransIP en zoek de SFTP-gegevens van je webhostingpakket.
2. Open een SFTP-programma, bijvoorbeeld FileZilla of Cyberduck.
3. Upload **de inhoud van `dist/`** (niet de map zelf) naar de map `www`.
4. Zet in TransIP het gratis SSL-certificaat aan, zodat de site via `https://` werkt.

Het bestand `.htaccess` gaat mee. Dat regelt de pagina "niet gevonden", de doorverwijzing naar https en het bewaren van foto's in de browser. Zie je het bestand niet? Zet in je SFTP-programma "verborgen bestanden tonen" aan.

Bij elke wijziging: opnieuw `npm run build` en de inhoud van `dist/` opnieuw uploaden.

**B. Je hebt alleen de domeinnaam bij TransIP**

Gebruik dan een gratis host voor statische sites, zoals Cloudflare Pages of Netlify.

1. Maak een account en maak een nieuw project.
2. Upload de map `dist/`, of koppel de code via GitHub. Bij koppelen via GitHub zijn de instellingen:
   - Build-opdracht: `npm run build`
   - Uitvoermap: `dist`
   - Node-versie: `24` (omgevingsvariabele `NODE_VERSION`)
3. Voeg in het project je domeinnaam toe. De host laat zien welke DNS-regels je nodig hebt.
4. Zet die DNS-regels in TransIP, bij je domein onder DNS. Het kan een paar uur duren voordat ze werken.

Met een koppeling via GitHub wordt de site bij elke wijziging vanzelf opnieuw gebouwd en gepubliceerd.

Vul daarna de naam van de host in bij `hosting` in `salon.ts`. Die staat in de privacyverklaring.

### Een testversie op een tijdelijk adres

Wil je de site eerst laten zien op een testadres? Bouw dan met:

```bash
npm run build:test
```

Dat is dezelfde site, maar afgesloten voor Google: elke pagina krijgt `noindex` en `robots.txt` weigert alle zoekmachines. Zet de inhoud van `dist/` daarna op het testadres. Gebruik voor de echte site altijd weer `npm run build`.

## Na het publiceren

1. **Google Bedrijfsprofiel**: zet het webadres bij "Website" en `https://www.jouwdomein.nl/afspraak-maken/` bij de afsprakenlink. Controleer dat naam, adres en telefoon exact gelijk zijn aan de site.
2. **Google Search Console** ([search.google.com/search-console](https://search.google.com/search-console)): voeg je domein toe, bevestig het met de DNS-regel die Google geeft (in TransIP) en dien de sitemap in: `https://www.jouwdomein.nl/sitemap.xml`.
3. **Test de gegevens voor Google**: [search.google.com/test/rich-results](https://search.google.com/test/rich-results) met het adres van je homepage.
4. **Meet de snelheid**: [pagespeed.web.dev](https://pagespeed.web.dev) met het adres van je homepage en van `/behandelingen/biab-nagels/`.
5. **Instagram**: zet het webadres in je bio.
6. **Salonized**: zet het webadres bij je bedrijfsgegevens.

## Nog te doen

De actuele lijst krijg je met `npm run controle`. Bij oplevering stond dit nog open:

**Gegevens (in `src/data/salon.ts`)**

- [ ] `website`: het webadres
- [ ] `eigenaresse`: je naam (niet verplicht)
- [ ] `hosting`: staat nu op Netlify, waar de testversie staat. Pas dit aan als de site ergens anders komt.
- [ ] Controleer het telefoonnummer en of WhatsApp op hetzelfde nummer zit
- [ ] Controleer of de naam gelijk is aan je Google Bedrijfsprofiel

**Teksten**

- [ ] In het verhaal op de Over-pagina staat "bijna vijf jaar geleden". Pas dat af en toe aan, of zet er een jaartal neer.
- [ ] Hoe lang gellak blijft zitten en de nazorg na gellak staan nog niet op de site. Voeg ze toe bij de groep Gellak in `salon.ts`, met `houdbaarheid` en `nazorg`, net als bij BIAB.
- [ ] Lees de privacyverklaring na. Daar staat dat klantgegevens in het klantenbestand blijven tot iemand vraagt ze te verwijderen.

**Foto's** (zie [FOTOS.md](FOTOS.md))

- [ ] `gellak.jpg`, `manicure.jpg`, `portret.jpg`, `salon.jpg`, `ingang.jpg`
- [ ] Controleer de groepen in de galerij
- [ ] Het logo als SVG of grote PNG

**Na publicatie**

- [ ] Google Bedrijfsprofiel, Search Console en de snelheidsmeting (zie hierboven)
