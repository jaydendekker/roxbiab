import type { ImageMetadata } from 'astro';

// Alle foto's uit src/assets/fotos worden automatisch gevonden.
const alle = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/fotos/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

const opNaam = new Map<string, ImageMetadata>();
for (const [pad, module] of Object.entries(alle)) {
  opNaam.set(pad.split('/').pop()!.toLowerCase(), module.default);
}

/** Geeft de foto terug, of undefined als het bestand (nog) niet bestaat. */
export function vindFoto(bestand: string): ImageMetadata | undefined {
  return opNaam.get(bestand.toLowerCase());
}
