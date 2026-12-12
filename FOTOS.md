# Foto's

Alle foto's staan in **`src/assets/fotos/`**. Zet een bestand met de juiste naam in die map en de site gebruikt het vanzelf. De site maakt er zelf kleine, snelle versies van (AVIF en WebP, in meerdere maten).

Ontbreekt een foto nog? Dan toont de site op die plek een **reservefoto**: een foto die er al is. Zet je de echte foto met de juiste bestandsnaam in de map, dan neemt die het vanzelf over. Je hoeft verder niets aan te passen.

## Vaste plekken

| Plek | Bestandsnaam | Onderwerp | Richting | Minimaal | Status |
|---|---|---|---|---|---|
| Home, bovenaan | `biab-melkroze-kort.jpg` | Hand met nagels, rustig en licht | Staand (4:5) | 1200 × 1500 px | Aanwezig |
| Pagina BIAB, bovenaan | `biab-roze-kort.jpg` | BIAB-nagels van dichtbij | Staand (4:5) | 1200 × 1500 px | Aanwezig |
| Pagina Gellak, bovenaan | `gellak.jpg` | Nagels met gellak in een kleur | Staand (4:5) | 1200 × 1500 px | **Ontbreekt**, nu `nailart-groen-madeliefjes.jpg` |
| Pagina Manicure, bovenaan | `manicure.jpg` | Verzorgde nagels zonder product | Staand (4:5) | 1200 × 1500 px | **Ontbreekt**, nu `biab-roze-vierkant.jpg` |
| Pagina Over, bovenaan | `portret.jpg` | Jijzelf, aan het werk of in de studio | Staand (4:5) | 1200 × 1500 px | **Ontbreekt**, nu `french-zwart-stippen.jpg` |
| Pagina Over, onderaan | `salon.jpg` | De behandelplek of de studio van binnen | Liggend (3:2) | 1600 × 1067 px | **Ontbreekt**, nu `nailart-lichtblauw-bloemen.jpg` |
| Pagina Contact, naast de kaart | `ingang.jpg` | De ingang of de gevel, zodat klanten je vinden | Liggend (4:3) | 1200 × 900 px | **Ontbreekt**, nu `nailart-bruin-schildpad.jpg` |

Wil je op een plek een andere foto? Zet de nieuwe foto in de map met **dezelfde bestandsnaam**, of pas de naam aan in `src/data/salon.ts` (onder `fotos` en bij `foto:` per behandeling). De reservefoto's staan daar ook, onder `reserve` en `fotoReserve`.

## Galerij

Elke foto in de galerij is staand (4:5) en minimaal **1000 × 1250 px**. De eerste zes staan ook op de homepage.

| Bestandsnaam | Groep | Status |
|---|---|---|
| `biab-melkroze-kort.jpg` | BIAB naturel | Aanwezig |
| `french-wit-hartjes.jpg` | French | Aanwezig |
| `biab-roze-kort.jpg` | BIAB naturel | Aanwezig |
| `nailart-bruin-schildpad.jpg` | Nailart | Aanwezig |
| `biab-nude-amandel.jpg` | BIAB naturel | Aanwezig |
| `french-zwart-stippen.jpg` | French | Aanwezig |
| `biab-roze-vierkant.jpg` | BIAB naturel | Aanwezig |
| `nailart-groen-madeliefjes.jpg` | Nailart | Aanwezig |
| `nailart-lichtblauw-bloemen.jpg` | Nailart | Aanwezig |

**Controleer de groepen.** Ik heb ze ingedeeld op wat er op de foto te zien is. Of een set BIAB of gellak is, weet alleen jij.

### Een foto toevoegen aan de galerij

1. Geef het bestand een duidelijke naam met kleine letters en streepjes, bijvoorbeeld `biab-rood-amandel.jpg`.
2. Zet het in `src/assets/fotos/`.
3. Open `src/data/salon.ts` en voeg onder `galerij` een regel toe:

   ```ts
   { bestand: 'biab-rood-amandel.jpg', groep: 'biab', alt: 'Amandelvormige nagels in dieprood' },
   ```

   - `groep` is `biab`, `french` of `nailart`. Een nieuwe groep (bijvoorbeeld `gellak`) voeg je toe onder `galerijGroepen`; het filter past zich vanzelf aan.
   - `alt` beschrijft kort wat je ziet: vorm, kleur, ontwerp. Dit is voor mensen die de foto niet kunnen zien en voor Google.

## Logo en deelafbeelding

| Bestand | Waar | Opmerking |
|---|---|---|
| `src/assets/logo.png` | Kop en voettekst | Gemaakt uit het aangeleverde logo van 500 × 500 px. Heb je het logo als **SVG of grote PNG met transparante achtergrond**? Vervang dan dit bestand. |
| `public/og.jpg` | Voorbeeld bij delen via WhatsApp en sociale media | 1200 × 630 px, gemaakt uit het logo. Opnieuw maken: `npm run merkbeelden`. |
| `public/favicon.svg` | Het icoontje in het browsertabblad | Een "R" op blush. |

## Tips voor goede foto's

- **Houd de nagels in het midden.** De site snijdt elke foto bij tot de juiste verhouding. Randen kunnen wegvallen.
- **Daglicht, geen flits.** Bij een raam worden kleuren het mooist.
- **Rustige achtergrond.** Een effen doek of handdoek in wit, zand of grijs past bij de site.
- **Geen filters, tekst of stickers** op de foto.
- **Liever te groot dan te klein.** Een foto rechtstreeks uit je telefoon is prima; de site verkleint hem zelf.
- **Toestemming.** Staat er een herkenbaar gezicht, een tatoeage of een opvallende ring op? Vraag de klant of de foto op de site mag.
