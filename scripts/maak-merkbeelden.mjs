// Maakt van het aangeleverde logo (aangeleverd/1.jpg, bruin op roze vlak):
//   - src/assets/logo.png  : het beeldmerk "ROX" met transparante achtergrond (kop en voet)
//   - public/og.jpg        : deelafbeelding 1200 x 630 voor WhatsApp en sociale media
// Opnieuw draaien:  node scripts/maak-merkbeelden.mjs
// Heb je het logo als SVG of grote PNG? Vervang dan src/assets/logo.png direct.
import sharp from 'sharp';

const BRON = 'aangeleverd/1.jpg';
const BRUIN = [106, 66, 52]; // kleur van het logo
const VLAK = [243, 223, 216]; // achtergrond van het logo
const BEELDMERK = { left: 169, top: 184, width: 162, height: 116 }; // alleen "ROX"
const VOLLEDIG = { left: 161, top: 176, width: 178, height: 157 }; // "ROX" + "BIAB STUDIO"
const SCHAAL = 4;

const lum = ([r, g, b]) => 0.299 * r + 0.587 * g + 0.114 * b;

/** Knipt een stuk uit het logo, vergroot het en maakt de achtergrond doorzichtig. */
async function knip(uitsnede) {
  const { data, info } = await sharp(BRON)
    .extract(uitsnede)
    .resize({ width: uitsnede.width * SCHAAL, kernel: 'lanczos3' })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const licht = lum(VLAK);
  const donker = lum(BRUIN);
  const uit = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, j = 0; i < data.length; i += info.channels, j += 4) {
    const ruw = (licht - lum([data[i], data[i + 1], data[i + 2]])) / (licht - donker);
    const a = Math.max(0, Math.min(1, (ruw - 0.12) / 0.8)); // 0.12 haalt de JPEG-waas weg
    uit[j] = BRUIN[0];
    uit[j + 1] = BRUIN[1];
    uit[j + 2] = BRUIN[2];
    uit[j + 3] = Math.round(a * 255);
  }
  return sharp(uit, { raw: { width: info.width, height: info.height, channels: 4 } }).png({
    compressionLevel: 9,
  });
}

await (await knip(BEELDMERK)).toFile('src/assets/logo.png');

const groot = await (await knip(VOLLEDIG)).resize({ height: 340 }).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: { r: 243, g: 223, b: 216 } } })
  .composite([{ input: groot, gravity: 'centre' }])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile('public/og.jpg');

console.log('Klaar: src/assets/logo.png en public/og.jpg');
