import { salon } from '../data/salon';

/** 50 -> "€ 50"   37.5 -> "€ 37,50" */
export function prijs(bedrag: number): string {
  return '€ ' + (Number.isInteger(bedrag) ? String(bedrag) : bedrag.toFixed(2).replace('.', ','));
}

/** 65 -> "65 min" */
export function duur(minuten: number): string {
  return `${minuten} min`;
}

/** "10:00" + "18:00" -> "10:00 – 18:00", leeg -> "Gesloten" */
export function tijden(open: string, dicht: string): string {
  return open && dicht ? `${open} – ${dicht}` : 'Gesloten';
}

export const adresRegel = `${salon.adres.straat}, ${salon.adres.postcode} ${salon.adres.plaats}`;
export const belLink = `tel:${salon.telefoon.internationaal}`;
export const mailLink = `mailto:${salon.email}`;
export const whatsappLink = salon.whatsapp ? `https://wa.me/${salon.whatsapp}` : '';
export const routeLink =
  'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(adresRegel);
export const routeLopenLink =
  'https://www.google.com/maps/dir/?api=1&origin=' +
  encodeURIComponent('Station Haarlem') +
  '&destination=' +
  encodeURIComponent(adresRegel) +
  '&travelmode=walking';
export const AFSPRAAK = '/afspraak-maken/';
